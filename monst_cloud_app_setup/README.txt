# モンスト厳選管理（クラウド版・初期セット）

## 構成
- `index.html`：スマホ対応Webアプリ本体
- `manifest.webmanifest` / `sw.js`：ホーム画面追加・最低限のPWA対応
- `supabase_setup.sql`：クラウドDBとアクセス制御の設定

## セットアップの流れ

### 1. Supabaseプロジェクトを作成
1. https://supabase.com/ でアカウントを作成・ログイン
2. New projectからプロジェクトを作成
3. Project Settings → API から `Project URL` と `anon public` key を控える

### 2. データベースを作成
1. SupabaseのSQL Editorを開く
2. `supabase_setup.sql` の内容を貼り付けてRun
3. Authentication → URL Configurationで、後で公開するWebアプリのURLをSite URL / Redirect URLsに登録する

### 3. メール認証を設定
Authentication → Providers → Emailを有効にする。
初期運用はメールのワンタイムリンク認証。Supabase標準メールは送信数等の制限があるため、継続利用時はSMTP設定を推奨。

### 4. アプリに接続情報を設定
`index.html` の先頭付近にある次の箇所を編集する。

```js
const CONFIG={
  SUPABASE_URL:'ここにProject URL',
  SUPABASE_ANON_KEY:'ここにanon public key'
};
```

`Project URL` と `anon public key` を入力する。`service_role` keyは絶対にブラウザへ入れない。

### 5. Web公開
`index.html`、`manifest.webmanifest`、`sw.js` を同じフォルダ構成のまま、HTTPS対応の静的ホスティング（例：Netlify Drop）へ公開する。
公開後のURLをSupabaseのAuthentication → URL ConfigurationのSite URL / Redirect URLsにも登録する。

### 6. スマホのホーム画面に追加
- iPhone：Safariで公開URLを開く → 共有 → ホーム画面に追加
- Android：Chromeで公開URLを開く → メニュー → ホーム画面に追加 / アプリをインストール

## データと互換性について
- クラウド上ではログインユーザーごとに1レコードを保持し、4アカウント分の配列をJSONBで保存します。
- 既存HTML版のLocalStorageキー `monst_kin_selection_manager_v1` と同じデータ形状（`version`, `traits`, `accounts`）を維持しています。
- 既存HTML版のLocalStorageデータを移行する場合は、旧アプリでJSONバックアップを出力し、新しいアプリにログイン後「復元」から読み込んでください。
- 復元は現在のクラウドデータを上書きします。必ず事前にバックアップしてください。
- クラウド保存は同一ログインでスマホ・PCから共有されます。
- 複数端末で同時に同じデータを編集した場合の競合解決機能は未実装です。最後に保存した内容が優先される可能性があります。

## セキュリティ
- RLSによりログイン中のユーザーは自分のuser_idの行だけ読み書きできます。
- ブラウザに置いてよいのはProject URLとanon public keyのみです。
- service_role key、DBパスワードは絶対に公開しないでください。
