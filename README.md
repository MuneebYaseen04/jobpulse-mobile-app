# JobPulse Mobile (Android)

React Native + Expo mobile app for browsing public JobPulse job listings from the existing Supabase project.

## Features

- No login or registration
- Latest jobs feed, newest first
- Job and Internship filters
- Job details and optional uploaded image
- Copy description to clipboard
- Pull-to-refresh, loading, empty and error states
- Android APK build with EAS

## 1. Requirements

- Node.js LTS
- VS Code
- Expo Go installed on an Android phone
- Existing JobPulse Supabase project

## 2. Install packages

Open a terminal in this folder and run:

```bash
npm install
npx expo install --fix
```

If Expo reports dependency mismatches, `npx expo install --fix` aligns Expo modules to the installed SDK.

## 3. Configure Supabase

Create a `.env` file in the project root by copying `.env.example`.

Set:

```env
EXPO_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_YOUR_KEY
```

Get both values from Supabase Dashboard > Connect (or Project Settings > API Keys). Use the publishable key, NOT the secret/service-role key. These values are public in a mobile app; database security must come from RLS policies.

The app reads the existing `public.jobs` table fields: `id`, `title`, `description`, `type`, `media_url`, and `created_at`.

## 4. Supabase permissions

The mobile app does not sign in. The `jobs` table must allow the `anon` role to SELECT published job rows. The web implementation's policy named `Public can view jobs` does this:

```sql
create policy "Public can view jobs"
on public.jobs
for select
to anon, authenticated
using (true);
```

RLS must be enabled on `public.jobs`. Do not add public insert, update, or delete policies. The mobile app is read-only. Never place a Supabase secret/service-role key in this app.

## 5. Run on a physical Android phone

1. Install **Expo Go** from Google Play on your Android phone.
2. Connect your phone and computer to the same Wi-Fi network.
3. In this project folder, run:

```bash
npx expo start
```

4. A QR code appears in the terminal/browser.
5. Open Expo Go on the phone and scan the QR code.
6. JobPulse should open. If it cannot connect, stop the server and try:

```bash
npx expo start --tunnel
```

Keep the terminal running while testing. When you change code, Expo refreshes the app.

## 6. Test the app

- Add a test job in the admin portal or Supabase SQL Editor.
- Confirm it appears in the Home feed.
- Tap Jobs and Internships filters.
- Open a job and copy its description.
- Pull down on the feed to refresh.
- Test a job with an uploaded image.

Example test record (only if you do not already have a test job):

```sql
insert into public.jobs (title, description, type)
values ('Mobile App Developer', 'This is a sample JobPulse listing.', 'Job');
```

## 7. Create an installable Android APK

Expo Go is for development/testing. To create a standalone APK:

```bash
npm install -g eas-cli
eas login
eas build:configure
eas build --platform android --profile preview
```

The `preview` profile in `eas.json` is configured with `android.buildType: apk`. Follow the build URL shown in the terminal. When the build finishes, open the build page and download the APK to your phone, then install it. Android may ask you to allow installation from that browser/file manager.

For a Play Store release, use a production build and follow the current Google Play requirements; an APK preview build is mainly for direct testing/distribution.

## Troubleshooting

- **Missing Supabase URL/key:** confirm `.env` is in the project root and variable names start with `EXPO_PUBLIC_`; restart Expo after editing `.env`.
- **No jobs appear:** check that a row exists in `public.jobs`, the type is exactly `Job` or `Internship`, and the `anon` SELECT policy is active.
- **Network request failed:** confirm internet access, correct Supabase URL, and same Wi-Fi for Expo Go; try `npx expo start --tunnel`.
- **Expo Go says incompatible:** update Expo Go, run `npx expo install --fix`, then restart Expo. If Google Play has not yet received the newest Expo Go, install a matching Android Expo Go version from https://expo.dev/go.
- **Image not visible:** check `media_url` is a valid public URL from the `job-media` bucket.
