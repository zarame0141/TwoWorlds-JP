# Two Worlds 日本語化パッチ

[紹介ページで日本語化ZIPを作成](https://zarame0141.github.io/TwoWorlds-JP/)

GOG Windows 英語版 1.7 向けの非公式新訳版です。機械翻訳を含みます。誤訳・未訳・文字のはみ出しが残る可能性があります。動画内の英文と音声は対象外です。

![日本語メニュー](clean.png)

## 導入

1. ゲームを終了し、上のページで WDFiles 内の Language.wd、Language16.wd、Content02_Lan.wd を選択します。ブラウザー内で照合・変換し、ZIPを生成します。原作ファイルは送信されません。
2. 旧パッチを解除し、同名ファイルを退避します。ZIP 内の Language と Fonts を TwoWorlds.exe と同じ場所にコピーしてください。生成物は個人用です。
3. 文字が欠ける場合はゲームを終了し、エクスプローラーの shell:SavedGames から Two Worlds Saves 内の FontsCache だけを別名に変更し、再起動してください。
4. 解除時はコピーした10ファイルだけを取り除き、退避したファイルを戻してください。

## 構成

- patch.json は新訳の差分と照合用ハッシュです。元の制御データは利用者のゲームから復元します。
- build.mjs が言語ファイルを作成し、SHA-256 を照合して ZIP にまとめます。
- Antaloor JP Text は BIZ UDPGothic と Noto Sans を使用した改変フォントです。[SIL Open Font License 1.1](OFL.txt)
- ゲームとスクリーンショットの権利は各権利者に帰属します。

## 改訂版 0.2

Qwen3.5 9B で再翻訳し、原文との自動照合に加え、納品・報酬の向き、数量、目的地、装備・スキルの説明などを手作業で校正しました。全編のプレイ検証は済んでいません。

ロード中のヒントは文字化けを避けるため英語で表示されます。[ヒント35件の日本語訳](https://zarame0141.github.io/TwoWorlds-JP/#tips)を掲載しています。

![実機で確認したクエスト日誌](quest.png)
