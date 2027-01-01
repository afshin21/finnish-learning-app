import { useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { Btn, colors, fonts, styles } from '../components/ui';
import type { Lang } from '../content/types';
import { track } from '../lib/analytics';
import {
  googleEnabled,
  phoneEnabled,
  sendEmailCode,
  sendPhoneCode,
  signInWithGoogle,
  verifyEmailCode,
  verifyPhoneCode,
} from '../lib/auth';

const S = {
  title: { fa: 'یک حساب بساز تا پیشرفتت ذخیره شود و روی گوشی و کامپیوتر همراهت باشد.', en: 'Create an account to save your progress on every device.' },
  google: { fa: 'ادامه با گوگل', en: 'Continue with Google' },
  email: { fa: 'ادامه با ایمیل', en: 'Continue with email' },
  phone: { fa: 'ادامه با شماره موبایل', en: 'Continue with phone number' },
  later: { fa: 'بعداً', en: 'Later' },
  emailLabel: { fa: 'ایمیلت را بنویس. یک کد ۶ رقمی برایت می‌فرستیم.', en: "Enter your email. We'll send you a 6-digit code." },
  phoneLabel: { fa: 'شماره موبایلت را با کد کشور بنویس (مثلاً ‎+358 40 123 4567). یک کد پیامکی برایت می‌فرستیم.', en: "Enter your number with the country code (e.g. +358 40 123 4567). We'll text you a code." },
  send: { fa: 'ارسال کد', en: 'Send code' },
  codeLabel: { fa: 'کدی را که برایت فرستادیم وارد کن:', en: 'Enter the code we sent you:' },
  verify: { fa: 'تأیید', en: 'Verify' },
  other: { fa: 'روش دیگر', en: 'Another way' },
  resend: { fa: 'کد را دوباره بفرست', en: 'Resend code' },
  failed: { fa: 'نشد. دوباره امتحان کن.', en: "That didn't work. Please try again." },
  badCode: { fa: 'کد درست نیست یا منقضی شده.', en: 'The code is wrong or has expired.' },
  privacy: { fa: 'ایمیل یا شماره‌ات فقط برای ورود استفاده می‌شود.', en: 'Your email or number is only used to sign you in.' },
} as const;

type Mode = 'pick' | 'email' | 'phone';

export function Account({ lang, onDone, onLater }: { lang: Lang; onDone: () => void; onLater: () => void }) {
  const [mode, setMode] = useState<Mode>('pick');
  const [id, setId] = useState('');
  const [sent, setSent] = useState(false);
  const [code, setCode] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string>();

  const send = async () => {
    setBusy(true);
    setError(undefined);
    const r = mode === 'email' ? await sendEmailCode(id) : await sendPhoneCode(id);
    setBusy(false);
    if (r.error) {
      track('auth_code_failed', { method: mode, error: r.error });
      setError(S.failed[lang]);
    } else {
      track('auth_code_sent', { method: mode });
      setSent(true);
    }
  };

  const verify = async () => {
    setBusy(true);
    setError(undefined);
    const r = mode === 'email' ? await verifyEmailCode(id, code) : await verifyPhoneCode(id, code);
    setBusy(false);
    if (r.error) return setError(S.badCode[lang]);
    track('auth_signed_in', { method: mode });
    onDone();
  };

  const google = async () => {
    track('auth_google_started');
    const r = await signInWithGoogle();
    if (r.error) setError(S.failed[lang]);
  };

  const validId = mode === 'email' ? /\S+@\S+\.\S+/.test(id) : /^\+?[\d\s-]{8,}$/.test(id);

  return (
    <View style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={a.body}>
        <View style={{ alignItems: 'center', gap: 12, marginBottom: 8 }}>
          <Text style={{ fontSize: 72 }}>🦭</Text>
          <View style={a.bubble}>
            <Text style={[styles.body, { fontSize: 18, lineHeight: 30 }]}>{S.title[lang]}</Text>
          </View>
        </View>

        {mode === 'pick' && (
          <>
            {googleEnabled && <Choice icon="G" label={S.google[lang]} onPress={google} />}
            <Choice icon="✉️" label={S.email[lang]} onPress={() => setMode('email')} />
            {phoneEnabled && <Choice icon="📱" label={S.phone[lang]} onPress={() => setMode('phone')} />}
          </>
        )}

        {mode !== 'pick' && !sent && (
          <>
            <Text style={styles.body}>{mode === 'email' ? S.emailLabel[lang] : S.phoneLabel[lang]}</Text>
            <TextInput
              value={id}
              onChangeText={setId}
              autoFocus
              autoCapitalize="none"
              autoComplete={mode === 'email' ? 'email' : 'tel'}
              keyboardType={mode === 'email' ? 'email-address' : 'phone-pad'}
              placeholder={mode === 'email' ? 'name@example.com' : '+358 40 123 4567'}
              style={a.input}
            />
            <Btn label={S.send[lang]} onPress={send} disabled={!validId || busy} />
          </>
        )}

        {mode !== 'pick' && sent && (
          <>
            <Text style={styles.body}>{S.codeLabel[lang]}</Text>
            <Text style={[styles.muted, { writingDirection: 'ltr' }]}>{id}</Text>
            <TextInput
              value={code}
              onChangeText={(v) => setCode(v.replace(/\D/g, '').slice(0, 8))}
              autoFocus
              keyboardType="number-pad"
              autoComplete="one-time-code"
              placeholder="123456"
              style={[a.input, { letterSpacing: 6, fontSize: 24, textAlign: 'center' }]}
            />
            <Btn label={S.verify[lang]} onPress={verify} disabled={code.length < 6 || busy} />
            <Btn label={S.resend[lang]} kind="ghost" onPress={send} disabled={busy} />
          </>
        )}

        {error && <Text style={[styles.body, { color: colors.bad }]}>{error}</Text>}
        {mode !== 'pick' && (
          <Btn label={S.other[lang]} kind="ghost" onPress={() => { setMode('pick'); setSent(false); setCode(''); setError(undefined); }} />
        )}
        <Text style={[styles.muted, { textAlign: 'center', fontSize: 12 }]}>{S.privacy[lang]}</Text>
      </ScrollView>
      <View style={a.footer}>
        <Btn label={S.later[lang]} kind="ghost" onPress={() => { track('auth_later'); onLater(); }} />
      </View>
    </View>
  );
}

function Choice({ icon, label, onPress }: { icon: string; label: string; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [a.choice, pressed && { opacity: 0.8 }]} accessibilityRole="button">
      <Text style={{ fontSize: 22, fontFamily: fonts.bold, color: colors.primary, width: 28, textAlign: 'center' }}>{icon}</Text>
      <Text style={a.choiceText}>{label}</Text>
    </Pressable>
  );
}

const a = {
  body: { padding: 18, gap: 12, flexGrow: 1, justifyContent: 'center', width: '100%', maxWidth: 520, alignSelf: 'center' },
  bubble: { backgroundColor: colors.card, borderWidth: 1.5, borderColor: colors.primary, borderRadius: 18, paddingVertical: 12, paddingHorizontal: 16, alignSelf: 'stretch' },
  choice: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: colors.card, borderWidth: 1.5, borderColor: colors.border, borderRadius: 16, paddingVertical: 16, paddingHorizontal: 16 },
  choiceText: { flex: 1, fontFamily: fonts.bold, fontSize: 16, color: colors.text },
  input: { borderWidth: 1.5, borderColor: colors.border, borderRadius: 12, padding: 14, fontSize: 17, fontFamily: fonts.regular, backgroundColor: colors.card, writingDirection: 'ltr', textAlign: 'left' },
  footer: { padding: 18, width: '100%', maxWidth: 520, alignSelf: 'center' },
} as const;
