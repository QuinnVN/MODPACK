# MODPACK

Modpack Minecraft xoay quanh **Create** và **Create Aeronautics**. Minecraft **1.21.1** · NeoForge **21.1.266**.

## Cài đặt

- **Client** — Import file `MODPACK-Client-<version>.mrpack` vào Prism Launcher. Bỏ chọn hết mod tùy chọn để chơi Lite, hoặc chọn thêm mod và shader theo ý muốn. Chọn Iris nếu dùng shader.
- **Server** — Dùng trình cài `.mrpack` có chế độ server với file `MODPACK-Server-<version>-r<N>.mrpack`. Nếu ghi chú phát hành có bản vá server, dùng bản mới nhất tương thích với Client.

[GitHub Releases](https://github.com/QuinnVN/MODPACK/releases) · [Danh sách Lite](profiles/lite/allow.txt) · [Danh sách Server](profiles/server/allow.txt)

## Freecam

Full và Lite có Freecam (phím mặc định `F4`) cùng Freecam Control; Server có Freecam Control. [Cấu hình client](pack/config/freecam.json5) chặn xuyên block, tắt tăng sáng và tương tác từ camera. [Luật server](pack/config/freecamcontrol-server.toml) chặn xuyên block và giới hạn camera trong 64 block, áp dụng cả OP; Spectator luôn được miễn.

Camera vẫn có thể vào hang qua lối mở. Freecam Control không tích hợp claim của Open Parties and Claims và không ngăn được client đã chỉnh sửa. Khi cập nhật server, kiểm tra `world/serverconfig/freecamcontrol-server.toml` nếu có: cấu hình riêng của world sẽ ghi đè file trong `config/`. Cần kiểm tra va chạm và giới hạn khoảng cách trong game trước khi phát hành.

## Build

Cần Python 3 trên `PATH` và Packwiz trên `PATH` hoặc trong `.tools/bin/`. Chạy từ thư mục gốc của repo. Gói build nằm trong `dist/`.

| Build | PowerShell | Bash |
| --- | --- | --- |
| Client và Server | `./build.ps1` | `bash ./build.sh` |
| Chỉ bản vá Server `r2` | `./build.ps1 -ServerRevision 2` | `bash ./build.sh --server-revision 2` |

[Quy trình phát hành](docs/release.md) · [Ghi chú về modpack](CONTEXT.md)

[Xaero's Minimap](https://modrinth.com/mod/xaeros-minimap) và [Xaero's World Map](https://modrinth.com/mod/xaeros-world-map) được phát triển bởi xaero96.
