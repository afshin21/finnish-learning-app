import { useState, type ReactNode } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  type StyleProp,
  type TextStyle,
  type ViewStyle,
} from 'react-native';
import type { Lang } from '../content/types';
import { sendFeedback } from '../lib/analytics';
import { t } from '../lib/i18n';
import { speakFi } from '../lib/speech';

/** Vazirmatn (SIL Open Font License): Persian UI font that also covers Finnish letters (ä, ö). */
export const fonts = { regular: 'Vazirmatn_400Regular', bold: 'Vazirmatn_700Bold' };

export const colors = {
  bg: '#F6F8FB',
  card: '#FFFFFF',
  text: '#16202E',
  muted: '#5B6778',
  border: '#DCE3EC',
  primary: '#0B5FFF',
  primarySoft: '#E5EEFF',
  good: '#138A4B',
  goodSoft: '#E3F6EC',
  bad: '#C8372D',
  badSoft: '#FDECEA',
};

/** Finnish text is always left-to-right, even inside the Persian (RTL) layout. */
export function Fi({ children, style }: { children: ReactNode; style?: StyleProp<TextStyle> }) {
  return <Text style={[styles.fi, style]}>{children}</Text>;
}

export function Btn({
  label,
  onPress,
  kind = 'primary',
  disabled,
  style,
}: {
  label: string;
  onPress: () => void;
  kind?: 'primary' | 'secondary' | 'ghost';
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.btn,
        kind === 'primary' && { backgroundColor: colors.primary },
        kind === 'secondary' && { backgroundColor: colors.primarySoft },
        kind === 'ghost' && { backgroundColor: 'transparent' },
        disabled && { opacity: 0.4 },
        pressed && { opacity: 0.8 },
        style,
      ]}
    >
      <Text style={[styles.btnText, kind !== 'primary' && { color: colors.primary }]}>{label}</Text>
    </Pressable>
  );
}

export function SpeakBtn({ text, size = 22 }: { text: string; size?: number }) {
  return (
    <Pressable
      accessibilityLabel="play"
      onPress={() => speakFi(text)}
      hitSlop={8}
      style={styles.speak}
    >
      <Text style={{ fontSize: size }}>🔊</Text>
    </Pressable>
  );
}

export function Card({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

export function Header({
  title,
  onBack,
  lang,
  screen,
}: {
  title: string;
  onBack?: () => void;
  lang: Lang;
  screen: string;
}) {
  return (
    <View style={styles.header}>
      {onBack ? (
        <Pressable onPress={onBack} hitSlop={10}>
          <Text style={styles.headerLink}>{lang === 'fa' ? '→' : '←'} {t(lang, 'back')}</Text>
        </Pressable>
      ) : (
        <View />
      )}
      <Text style={styles.headerTitle} numberOfLines={1}>
        {title}
      </Text>
      <FeedbackButton lang={lang} screen={screen} />
    </View>
  );
}

export function Page({ children }: { children: ReactNode }) {
  return (
    <ScrollView contentContainerStyle={styles.page} keyboardShouldPersistTaps="handled">
      {children}
    </ScrollView>
  );
}

export function FeedbackButton({ lang, screen }: { lang: Lang; screen: string }) {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');
  const [rating, setRating] = useState<number | undefined>();
  const [sent, setSent] = useState(false);

  const close = () => {
    setOpen(false);
    setText('');
    setRating(undefined);
    setSent(false);
  };

  return (
    <>
      <Pressable onPress={() => setOpen(true)} hitSlop={10}>
        <Text style={styles.headerLink}>💬 {t(lang, 'feedback')}</Text>
      </Pressable>
      <Modal visible={open} transparent animationType="fade" onRequestClose={close}>
        <View style={styles.modalBg}>
          <View style={[styles.modal, { direction: lang === 'fa' ? 'rtl' : 'ltr' }]}>
            {sent ? (
              <>
                <Text style={styles.h2}>{t(lang, 'thanks')}</Text>
                <Btn label={t(lang, 'done')} onPress={close} />
              </>
            ) : (
              <>
                <Text style={styles.h2}>{t(lang, 'feedbackTitle')}</Text>
                <View style={styles.row}>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Pressable key={n} onPress={() => setRating(n)} hitSlop={6}>
                      <Text style={{ fontSize: 28, opacity: rating && n <= rating ? 1 : 0.3 }}>⭐</Text>
                    </Pressable>
                  ))}
                </View>
                <TextInput
                  value={text}
                  onChangeText={setText}
                  placeholder={t(lang, 'feedbackPlaceholder')}
                  multiline
                  style={[styles.input, { textAlign: lang === 'fa' ? 'right' : 'left' }]}
                />
                <View style={styles.row}>
                  <Btn label={t(lang, 'cancel')} kind="ghost" onPress={close} />
                  <Btn
                    label={t(lang, 'send')}
                    disabled={!text.trim() && !rating}
                    onPress={async () => {
                      await sendFeedback({ screen, text: text.trim(), rating, lang });
                      setSent(true);
                    }}
                  />
                </View>
              </>
            )}
          </View>
        </View>
      </Modal>
    </>
  );
}

const REPORT_REASONS = ['reportWrongAnswer', 'reportTwoRight', 'reportTranslation', 'reportAudio', 'reportOther'] as const;

/** Small "report a problem" link for one exercise. Sends the exercise details with the report. */
export function ReportButton({ lang, screen, context }: { lang: Lang; screen: string; context: Record<string, unknown> }) {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState<(typeof REPORT_REASONS)[number] | null>(null);
  const [text, setText] = useState('');
  const [sent, setSent] = useState(false);

  const close = () => {
    setOpen(false);
    setReason(null);
    setText('');
    setSent(false);
  };

  return (
    <>
      <Pressable onPress={() => setOpen(true)} hitSlop={10} accessibilityLabel={t(lang, 'report')}>
        <Text style={[styles.muted, { fontSize: 13 }]}>🚩 {t(lang, 'report')}</Text>
      </Pressable>
      <Modal visible={open} transparent animationType="fade" onRequestClose={close}>
        <View style={styles.modalBg}>
          <View style={[styles.modal, { direction: lang === 'fa' ? 'rtl' : 'ltr' }]}>
            {sent ? (
              <>
                <Text style={styles.h2}>{t(lang, 'reportThanks')}</Text>
                <Btn label={t(lang, 'done')} onPress={close} />
              </>
            ) : (
              <>
                <Text style={styles.h2}>{t(lang, 'reportTitle')}</Text>
                <View style={{ gap: 8 }}>
                  {REPORT_REASONS.map((r) => (
                    <Pressable
                      key={r}
                      onPress={() => setReason(r)}
                      style={[
                        styles.card,
                        { paddingVertical: 10 },
                        reason === r && { borderColor: colors.primary, backgroundColor: colors.primarySoft },
                      ]}
                    >
                      <Text style={styles.body}>{t(lang, r)}</Text>
                    </Pressable>
                  ))}
                </View>
                <TextInput
                  value={text}
                  onChangeText={setText}
                  placeholder={t(lang, 'reportPlaceholder')}
                  multiline
                  style={[styles.input, { textAlign: lang === 'fa' ? 'right' : 'left' }]}
                />
                <View style={styles.row}>
                  <Btn label={t(lang, 'cancel')} kind="ghost" onPress={close} />
                  <Btn
                    label={t(lang, 'send')}
                    disabled={!reason && !text.trim()}
                    onPress={async () => {
                      await sendFeedback({
                        kind: 'report',
                        screen,
                        text: [reason ? t('en', reason) : '', text.trim()].filter(Boolean).join(' | '),
                        lang,
                        context,
                      });
                      setSent(true);
                    }}
                  />
                </View>
              </>
            )}
          </View>
        </View>
      </Modal>
    </>
  );
}

export const styles = StyleSheet.create({
  page: { padding: 16, paddingBottom: 48, gap: 14, width: '100%', maxWidth: 640, alignSelf: 'center' },
  fi: { writingDirection: 'ltr', color: colors.text, fontFamily: fonts.regular },
  h1: { fontSize: 26, fontWeight: '700', fontFamily: fonts.bold, color: colors.text },
  h2: { fontSize: 19, fontWeight: '700', fontFamily: fonts.bold, color: colors.text },
  body: { fontFamily: fonts.regular, fontSize: 16, lineHeight: 26, color: colors.text, textAlign: 'auto' },
  muted: { fontFamily: fonts.regular, fontSize: 14, color: colors.muted },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10, flexWrap: 'wrap' },
  btn: { paddingVertical: 14, paddingHorizontal: 20, borderRadius: 12, alignItems: 'center' },
  btnText: { color: '#fff', fontSize: 16, fontWeight: '700', fontFamily: fonts.bold },
  speak: { padding: 4 },
  card: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 16,
    gap: 10,
    borderWidth: 1,
    borderColor: colors.border,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    backgroundColor: colors.card,
    gap: 8,
  },
  headerTitle: { fontSize: 17, fontWeight: '700', fontFamily: fonts.bold, color: colors.text, flexShrink: 1 },
  headerLink: { fontFamily: fonts.regular, fontSize: 15, color: colors.primary },
  modalBg: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'center', padding: 20 },
  modal: { backgroundColor: colors.card, borderRadius: 16, padding: 20, gap: 14, maxWidth: 520, width: '100%', alignSelf: 'center' },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 12,
    minHeight: 110,
    fontSize: 16,
    fontFamily: fonts.regular,
    textAlignVertical: 'top',
  },
});
