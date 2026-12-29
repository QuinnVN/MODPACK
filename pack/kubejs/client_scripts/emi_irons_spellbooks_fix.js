// EMI's JemiPlugin runs after native EMI plugins (including Extra Mod Integrations)
// and overwrites default stack comparisons using JEI's deprecated getSubtypeInfo(),
// which delegates to getLegacyStringSubtypeInfo(). Iron's Spells 'n Spellbooks returns
// the constant "null" from its legacy subtype interpreters, collapsing every scroll,
// furled map, and potion fluid variant into one comparison key so left-clicking any
// spell scroll opens page 1 of all scroll recipes.
(() => {
  if (!Platform.isLoaded('emi') || !Platform.isLoaded('irons_spellbooks')) {
    return
  }

  const BuiltInRegistries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
  const ResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation')
  const Comparison = Java.loadClass('dev.emi.emi.api.stack.Comparison')
  const EmiComparisonDefaults = Java.loadClass('dev.emi.emi.registry.EmiComparisonDefaults')
  const EmiRegistryImpl = Java.loadClass('dev.emi.emi.registry.EmiRegistryImpl')
  const VanillaEmiRecipeCategories = Java.loadClass('dev.emi.emi.api.recipe.VanillaEmiRecipeCategories')

  const itemIds = [
    'irons_spellbooks:scroll',
    'irons_spellbooks:furled_map',
    'irons_spellbooks:furled_map_ancient',
  ]
  const fluidIds = [
    'irons_spellbooks:potion',
  ]

  RecipeViewerEvents.addEntries('item', () => {
    const registry = new EmiRegistryImpl()
    const scrollOpt = BuiltInRegistries.ITEM.getOptional(
      ResourceLocation.parse('irons_spellbooks:scroll')
    )
    const scrollItem = scrollOpt.isPresent() ? scrollOpt.get() : null

    // Deferred recipe callbacks run after JemiPlugin.register() and before EmiRecipes.bake().
    registry.addDeferredRecipes(_addRecipe => {
      const compareComponents = Comparison.compareComponents()
      itemIds.forEach(id => {
        const opt = BuiltInRegistries.ITEM.getOptional(ResourceLocation.parse(id))
        if (opt.isPresent()) {
          EmiComparisonDefaults.comparisons.put(opt.get(), compareComponents)
        }
      })
      fluidIds.forEach(id => {
        const opt = BuiltInRegistries.FLUID.getOptional(ResourceLocation.parse(id))
        if (opt.isPresent()) {
          EmiComparisonDefaults.comparisons.put(opt.get(), compareComponents)
        }
      })
    })

    // JemiPlugin.addInfoRecipes() runs while scroll comparison is broken and merges JEI
    // scroll descriptions into anonymous (id == null) EmiInfoRecipes. Drop those broken
    // duplicates so EXMI's per-spell info recipes (irons_spellbooks:/spell_info/...) remain clean.
    if (scrollItem != null && Platform.isLoaded('extra_mod_integrations_irons_spellbooks')) {
      registry.removeRecipes(recipe => {
        if (recipe.getId() != null || !VanillaEmiRecipeCategories.INFO.equals(recipe.getCategory())) {
          return false
        }
        const outputs = recipe.getOutputs()
        for (let i = 0; i < outputs.size(); i++) {
          if (scrollItem.equals(outputs.get(i).getKey())) {
            return true
          }
        }
        return false
      })
    }
  })
})()
