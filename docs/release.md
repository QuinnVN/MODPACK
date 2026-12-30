# Phát hành trên GitHub

## Bản chính

Cập nhật `version` trong `pack/pack.toml`, commit thay đổi rồi tạo và push tag `v<version>` như ví dụ dưới đây. [Packwiz manifest](../pack/pack.toml)

```bash
git tag v0.4.0
git push origin v0.4.0
```

Workflow tạo bản nháp có file Client, Server `r1` và khung ghi chú phát hành chuẩn. Thử kết nối vào server từ cả Client Lite và Full, hoàn thiện ghi chú bản nháp theo chuẩn bên dưới rồi bấm **Publish release**. Chọn **Set as latest release** cho bản chính ổn định. Phiên bản có hậu tố như `-snapshot` được đánh dấu prerelease. [Workflow phát hành](../.github/workflows/release.yml)

## Bản vá server

Giữ `version` trùng với bản chính đã đăng. Commit bản vá rồi tạo và push tag `server-v<version>-r<N>`, bắt đầu từ `r2`.

```bash
git tag server-v0.4.0-r2
git push origin server-v0.4.0-r2
```

Bản nháp chỉ có file Server và ghi rõ phiên bản Client tương thích. Thử kết nối từ cả Lite và Full của bản Client đã phát hành, hoàn thiện ghi chú bản nháp rồi đăng (để trống **Set as latest release**). Workflow sẽ tự cập nhật dòng **Bản vá server mới nhất** trong ghi chú bản chính.

Nếu thay đổi loader hoặc mod dùng chung khiến người chơi phải cập nhật Client, phát hành bản chính mới.

## Chuẩn ghi chú phát hành

Workflow tự tạo khung ghi chú sẵn trên GitHub Draft. Trước khi bấm **Publish release**, điền nội dung theo cấu trúc và quy tắc dưới đây để mọi bản phát hành nhất quán, gọn gàng và dễ đọc với người chơi.

### Bản chính (`MODPACK <version>`)

```markdown
- **Chơi game** — Tải `MODPACK-Client-<version>.mrpack`, import vào Prism rồi chọn mod và shader tùy chọn. Bỏ chọn mod tùy chọn để chơi Lite.
- **Dựng máy chủ** — Tải `MODPACK-Server-<version>-r1.mrpack`.
- **Cập nhật** — Cần cập nhật cả Client và Server lên <version> (<lý do ngắn>).
<!-- latest-server-release -->

## Thay đổi

- **<Chủ đề>** — <Tác động thực tế trong game, dễ hiểu với người chơi.>

## Lưu ý

- <Lưu ý quan trọng cho người chơi hoặc world đang chạy. Xóa mục này nếu không có.>

<details>
<summary>Chi tiết kỹ thuật</summary>

- <ID kỹ thuật, tên file config/datapack/script hoặc ghi chú cho quản trị máy chủ. Xóa khối này nếu không có.>

</details>

---

Minecraft <mc> · NeoForge <neoforge> · [So sánh thay đổi](https://github.com/QuinnVN/MODPACK/compare/<prev_tag>...v<version>)

[Xaero's Minimap](https://modrinth.com/mod/xaeros-minimap) và [Xaero's World Map](https://modrinth.com/mod/xaeros-world-map) được phát triển bởi xaero96.
```

### Bản vá server (`MODPACK Server <version>-r<N>`)

```markdown
- **Dựng hoặc cập nhật máy chủ** — Tải `MODPACK-Server-<version>-r<N>.mrpack`.
- **Client tương thích** — [MODPACK <version>](https://github.com/QuinnVN/MODPACK/releases/tag/v<version>), cả Lite lẫn Full. Người chơi dùng tiếp bản đã cài.

## Thay đổi

- **<Chủ đề>** — <Tác động thực tế trên máy chủ hoặc trong game.>

## Lưu ý

- <Lưu ý cho quản trị máy chủ hoặc world đang chạy. Xóa mục này nếu không có.>

<details>
<summary>Chi tiết kỹ thuật</summary>

- <File config/script, thông số kỹ thuật hoặc mod phía server. Xóa khối này nếu không có.>

</details>

---

Minecraft <mc> · NeoForge <neoforge> · [So sánh thay đổi](https://github.com/QuinnVN/MODPACK/compare/<prev_tag>...server-v<version>-r<N>)

[Xaero's Minimap](https://modrinth.com/mod/xaeros-minimap) và [Xaero's World Map](https://modrinth.com/mod/xaeros-world-map) được phát triển bởi xaero96.
```

### Quy tắc viết nội dung

- **Hướng tới người chơi** — Mục `## Thay đổi` tóm tắt ngắn gọn theo tác động thực tế trong game, dùng định dạng `- **Chủ đề** — Mô tả.` (dùng dấu gạch ngang dài `—` thống nhất). Tránh liệt kê hàng loạt ID nội bộ (`modid:structure`) hoặc đường dẫn repo (`pack/kubejs/data/`) ở phần chính.
- **Chi tiết kỹ thuật nằm trong `<details>`** — Nếu cần lưu lại danh sách structure ID, khóa config, script KubeJS, datapack hay thông số cho quản trị máy chủ, đặt trong khối thu gọn `<details><summary>Chi tiết kỹ thuật</summary>`. Xóa khối này nếu không cần.
- **Mục `## Lưu ý` là tùy chọn** — Chỉ giữ khi có việc người chơi hoặc chủ server cần biết (ví dụ: áp dụng cho world đã pregen, file `world/serverconfig/` ghi đè config, thay đổi đồ/enchant có sẵn). Không dùng nhiều biến thể tiêu đề khác nhau (`Lưu ý cho world đang chạy`, v.v.) và không thêm mục `## Kiểm tra` vào ghi chú công khai.
- **Dòng `Cập nhật` rõ ràng** — Với bản chính, ghi rõ cần cập nhật cả Client và Server hay chỉ cần cập nhật Client (kèm phiên bản server tương thích).
- **Giữ nguyên marker và chân trang** — Không xóa dòng `<!-- latest-server-release -->` trên bản chính để workflow tự chèn/cập nhật liên kết bản vá server mới nhất. Luôn giữ dòng phiên bản `Minecraft · NeoForge · [So sánh thay đổi]` và dòng ghi nhận tác giả Xaero's.
