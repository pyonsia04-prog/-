# ミーム殿堂図鑑 — 無料公開・自動更新用

## このフォルダー

- `index.html`: 259件のミーム図鑑と34件の年表を含むサイト本体。Firebase Realtime Databaseのランキング投票とGoogleフォームのリクエストフォームを利用します。
- `firebase-rules.json`: HOF-001とEX-02〜EX-259の投票を許可するFirebaseルール。
- `.github/workflows/deploy-pages.yml`: `main`へのpushごとにGitHub Pagesへ自動公開するワークフロー。

## 無料公開の構成

公開先はGitHub Pages（GitHub Freeの公開リポジトリ）です。公開リポジトリの内容とサイトは誰でも閲覧できます。`main`へ変更をpushするとGitHub Actionsが自動デプロイします。FirebaseはSpark（無料）プランを使い続けてください。無料枠と条件は変わることがあるため、[Firebase料金ページ](https://firebase.google.com/pricing)で確認してください。

## 最初に一度だけ行う設定

1. GitHubで公開リポジトリを作り、このフォルダーの中身をリポジトリの最上位に置きます（`.github`フォルダーも含めます）。
2. GitHubの **Settings → Pages → Build and deployment** で、公開元を **GitHub Actions** にします。
3. 初回はリポジトリの **Settings → Pages → Build and deployment** でSourceを **GitHub Actions** に選んで保存します。`main`へのpushごとにActionsが自動公開し、URLはSettings → Pagesに表示されます。通常は `https://<ユーザー名>.github.io/<リポジトリ名>/` です。
4. [Firebase Console](https://console.firebase.google.com/)で対象プロジェクト `meme-hall-of-fame-pyonsia04` を開きます。Realtime Databaseはシンガポール（asia-southeast1）で作成済みです。**Authentication → Sign-in method** で **Anonymous** を有効にします（新しい投票用プロジェクトでは設定済みです）。
5. **Realtime Database → Rules** に `firebase-rules.json` の内容を貼り付けて公開します。ルールはログイン済み利用者に対して各ミームへの自分の匿名IDでの一度だけの投票を許可します。
6. **Authentication → Settings → Authorized domains** にGitHub Pagesのホスト名（例 `your-name.github.io`）を追加します。`https://`やリポジトリ名のパスは含めません。
7. FirebaseプロジェクトのプランがSparkであることを確認します。課金アカウントをリンクせずに運用してください。

HTMLにはFirebase Webアプリの公開用設定が含まれます。これはサーバー秘密鍵ではありません。Firebaseセキュリティルールを必ず設定し、Admin SDK鍵などの秘密情報は公開リポジトリへ入れないでください。

## 更新方法

図鑑を編集してGitHubの`main`へpushするたびに自動で公開内容が更新されます。手動でサイトをアップロードし直す必要はありません。ローカルではこのフォルダーをGitリポジトリとして管理し、変更をcommitしてGitHubへpushします。

## 公開後の確認

- 図鑑・年表・検索・ジャンル絞り込みが表示される。
- 匿名認証後、ランキング票数が読み込まれ投票できる。
- Firebaseエラー時はAnonymous認証、Authorized domains、Realtime Databaseルールを確認する。
- 同じ匿名ブラウザーIDでは同じミームに一度だけ投票できます。別ブラウザーや端末では別IDになるため、厳密な不正投票防止ではありません。
- リクエストフォームの回答はGoogleフォーム側で確認します。
- 画像や動画を追加する場合は、権利と出典を確認してください。

## 公式ドキュメント

- [GitHub PagesをGitHub Actionsで公開する](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows)
- [Firebase匿名認証](https://firebase.google.com/docs/auth/web/anonymous-auth)
- [Realtime Databaseセキュリティルール](https://firebase.google.com/docs/database/security)

