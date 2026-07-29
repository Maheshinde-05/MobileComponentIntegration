import React, { useState, createContext, useContext, useEffect } from "react";
import {
  TamaguiProvider,
  XStack,
  YStack,
  Text,
  Button,
  Input,
  Switch,
  Separator,
  View,
  styled,
} from "tamagui";
import config from "../../tamagui.config";
import {
  Layers, Type, Palette, Maximize2,
  Sun, Moon, Check, ChevronRight,
  Bell, Search, Star, Heart, Share2,
  Plus, X, ArrowRight, Zap,
} from "lucide-react";


// ─── Color option types ───────────────────────────────────────────────────────
type ColorOption = {
  label: string;
  hex: string;
  gradient?: string;
  dark?: string;
  textDark?: boolean; // true if this bg needs dark text
};

// ─── Accent options ───────────────────────────────────────────────────────────
const ACCENT_OPTIONS: ColorOption[] = [
  // Muted / earthy
  { label: "Amber",       hex: "#c97c3a" },
  { label: "Forest",      hex: "#4a7c6f" },
  { label: "Slate Blue",  hex: "#4a6c9c" },
  { label: "Plum",        hex: "#7c5cbf" },
  { label: "Sage",        hex: "#6b8f71" },
  { label: "Terracotta",  hex: "#b85c38" },
  { label: "Dusty Mauve", hex: "#9c6b7c" },
  { label: "Clay",        hex: "#8c6b5a" },
  // Bright / vivid
  { label: "Electric",    hex: "#2563eb" },
  { label: "Cyan",        hex: "#06b6d4" },
  { label: "Lime",        hex: "#65a30d" },
  { label: "Emerald",     hex: "#059669" },
  { label: "Violet",      hex: "#7c3aed" },
  { label: "Fuchsia",     hex: "#c026d3" },
  { label: "Hot Pink",    hex: "#e11d74" },
  { label: "Coral",       hex: "#f43f22" },
  { label: "Sunflower",   hex: "#f59e0b" },
  { label: "Sky",         hex: "#0ea5e9" },
  { label: "Mint",        hex: "#14b8a6" },
  { label: "Neon Green",  hex: "#16a34a" },
  { label: "Chartreuse",  hex: "#a3e635" },
  { label: "Orange",      hex: "#ea580c" },
  { label: "Deep Rose",   hex: "#e11d48" },
  { label: "Ultramarine", hex: "#3730a3" },
  { label: "Acid Yellow", hex: "#ca8a04" },
  { label: "Neon Blue",   hex: "#1d4ed8" },
  { label: "Magenta",     hex: "#a21caf" },
  { label: "Turquoise",   hex: "#0891b2" },
  // Gradients
  { label: "Sunset",      hex: "#f97316", gradient: "linear-gradient(135deg,#f97316,#ec4899)" },
  { label: "Aurora",      hex: "#06b6d4", gradient: "linear-gradient(135deg,#06b6d4,#8b5cf6)" },
  { label: "Candy",       hex: "#e11d74", gradient: "linear-gradient(135deg,#e11d74,#f59e0b)" },
  { label: "Ocean",       hex: "#0ea5e9", gradient: "linear-gradient(135deg,#0ea5e9,#10b981)" },
  { label: "Galaxy",      hex: "#7c3aed", gradient: "linear-gradient(135deg,#7c3aed,#ec4899,#f97316)" },
  { label: "Neon Night",  hex: "#2563eb", gradient: "linear-gradient(135deg,#2563eb,#7c3aed,#c026d3)" },
  { label: "Peach",       hex: "#fb923c", gradient: "linear-gradient(135deg,#fb923c,#f472b6)" },
  { label: "Forest Mist", hex: "#059669", gradient: "linear-gradient(135deg,#059669,#0ea5e9)" },
  { label: "Fire",        hex: "#dc2626", gradient: "linear-gradient(135deg,#dc2626,#f97316,#fbbf24)" },
  { label: "Holograph",   hex: "#06b6d4", gradient: "linear-gradient(135deg,#06b6d4,#8b5cf6,#ec4899,#f97316)" },
  { label: "Mint Breeze", hex: "#14b8a6", gradient: "linear-gradient(135deg,#14b8a6,#a3e635)" },
  { label: "Dusk",        hex: "#7c3aed", gradient: "linear-gradient(135deg,#4f46e5,#e11d74)" },
];

const ACCENT_GROUPS = [
  { label: "Muted & Earthy",  ids: ["Amber","Forest","Slate Blue","Plum","Sage","Terracotta","Dusty Mauve","Clay"] },
  { label: "Bright & Vivid",  ids: ["Electric","Cyan","Lime","Emerald","Violet","Fuchsia","Hot Pink","Coral","Sunflower","Sky","Mint","Neon Green","Chartreuse","Orange","Deep Rose","Ultramarine","Acid Yellow","Neon Blue","Magenta","Turquoise"] },
  { label: "Gradients",       ids: ["Sunset","Aurora","Candy","Ocean","Galaxy","Neon Night","Peach","Forest Mist","Fire","Holograph","Mint Breeze","Dusk"] },
];

// ─── Background options ───────────────────────────────────────────────────────
const BG_OPTIONS: ColorOption[] = [
  // Lights
  { label: "Warm White",   hex: "#f7f5f2", textDark: true },
  { label: "Pure White",   hex: "#ffffff", textDark: true },
  { label: "Cool Gray",    hex: "#f5f5f5", textDark: true },
  { label: "Warm Cream",   hex: "#fdf8f0", textDark: true },
  { label: "Paper",        hex: "#fefce8", textDark: true },
  { label: "Rose White",   hex: "#fff5f5", textDark: true },
  { label: "Mint White",   hex: "#f0fdf4", textDark: true },
  { label: "Sky White",    hex: "#f0f9ff", textDark: true },
  { label: "Lavender Fog", hex: "#f5f3ff", textDark: true },
  { label: "Peach Blush",  hex: "#fff7ed", textDark: true },
  // Darks
  { label: "Near Black",   hex: "#1a1816" },
  { label: "Charcoal",     hex: "#1e1e1e" },
  { label: "Slate Dark",   hex: "#0f172a" },
  { label: "Navy",         hex: "#0a0f1e" },
  { label: "Forest Dark",  hex: "#0d1f1b" },
  { label: "Deep Plum",    hex: "#1a0f2e" },
  { label: "Espresso",     hex: "#1c1208" },
  { label: "Graphite",     hex: "#18181b" },
  // Colorful
  { label: "Soft Sage",    hex: "#e8f0e9", textDark: true },
  { label: "Blush",        hex: "#fce4ec", textDark: true },
  { label: "Powder Blue",  hex: "#e3f2fd", textDark: true },
  { label: "Lilac",        hex: "#f3e5f5", textDark: true },
  { label: "Butter",       hex: "#fffde7", textDark: true },
  { label: "Warm Stone",   hex: "#e8e0d5", textDark: true },
];

const BG_GROUPS = [
  { label: "Light",     ids: ["Warm White","Pure White","Cool Gray","Warm Cream","Paper","Rose White","Mint White","Sky White","Lavender Fog","Peach Blush"] },
  { label: "Dark",      ids: ["Near Black","Charcoal","Slate Dark","Navy","Forest Dark","Deep Plum","Espresso","Graphite"] },
  { label: "Colorful",  ids: ["Soft Sage","Blush","Powder Blue","Lilac","Butter","Warm Stone"] },
];

// ─── Secondary (surface) options ──────────────────────────────────────────────
const SECONDARY_OPTIONS: ColorOption[] = [
  { label: "Warm Sand",    hex: "#ede9e3", textDark: true },
  { label: "Stone",        hex: "#e8e3dc", textDark: true },
  { label: "Light Gray",   hex: "#f0f0f0", textDark: true },
  { label: "Pebble",       hex: "#ddd8d0", textDark: true },
  { label: "Linen",        hex: "#f5f0ea", textDark: true },
  { label: "Oat",          hex: "#eae6df", textDark: true },
  { label: "Chalk",        hex: "#f2f2f2", textDark: true },
  { label: "Smoke",        hex: "#e5e7eb", textDark: true },
  { label: "Pale Sage",    hex: "#e4ede5", textDark: true },
  { label: "Pale Blue",    hex: "#dbeafe", textDark: true },
  { label: "Pale Rose",    hex: "#fce7f3", textDark: true },
  { label: "Pale Violet",  hex: "#ede9fe", textDark: true },
  // Dark surfaces
  { label: "Dark Panel",   hex: "#242220" },
  { label: "Dark Card",    hex: "#2a2724" },
  { label: "Dark Mist",    hex: "#1e2030" },
  { label: "Dark Plum",    hex: "#22183a" },
];

const SECONDARY_GROUPS = [
  { label: "Light surfaces",  ids: ["Warm Sand","Stone","Light Gray","Pebble","Linen","Oat","Chalk","Smoke","Pale Sage","Pale Blue","Pale Rose","Pale Violet"] },
  { label: "Dark surfaces",   ids: ["Dark Panel","Dark Card","Dark Mist","Dark Plum"] },
];

// ─── Tertiary options ─────────────────────────────────────────────────────────
const TERTIARY_OPTIONS: ColorOption[] = [
  { label: "Rose",         hex: "#f43f5e" },
  { label: "Amber",        hex: "#f59e0b" },
  { label: "Emerald",      hex: "#10b981" },
  { label: "Sky",          hex: "#0ea5e9" },
  { label: "Violet",       hex: "#8b5cf6" },
  { label: "Fuchsia",      hex: "#d946ef" },
  { label: "Teal",         hex: "#14b8a6" },
  { label: "Orange",       hex: "#f97316" },
  { label: "Indigo",       hex: "#6366f1" },
  { label: "Green",        hex: "#22c55e" },
  { label: "Red",          hex: "#ef4444" },
  { label: "Cyan",         hex: "#22d3ee" },
  { label: "Gold",         hex: "#eab308" },
  { label: "Pink",         hex: "#ec4899" },
  { label: "Lime",         hex: "#84cc16" },
  { label: "Blue",         hex: "#3b82f6" },
  // Gradients
  { label: "Rainbow",      hex: "#f97316", gradient: "linear-gradient(90deg,#f97316,#f59e0b,#22c55e,#06b6d4,#6366f1,#d946ef)" },
  { label: "Warm",         hex: "#f43f5e", gradient: "linear-gradient(135deg,#f43f5e,#f97316)" },
  { label: "Cool",         hex: "#06b6d4", gradient: "linear-gradient(135deg,#06b6d4,#6366f1)" },
  { label: "Nature",       hex: "#22c55e", gradient: "linear-gradient(135deg,#22c55e,#14b8a6)" },
];

const TERTIARY_GROUPS = [
  { label: "Solid",      ids: ["Rose","Amber","Emerald","Sky","Violet","Fuchsia","Teal","Orange","Indigo","Green","Red","Cyan","Gold","Pink","Lime","Blue"] },
  { label: "Gradient",   ids: ["Rainbow","Warm","Cool","Nature"] },
];

// ─── Theme context ────────────────────────────────────────────────────────────
type ThemeCtxType = {
  accent:     string;
  accentBg:   string;
  bgHex:      string;
  secondary:  string;
  tertiary:   string;
  tertiaryBg: string;
  setAccent:    (opt: ColorOption) => void;
  setBg:        (opt: ColorOption) => void;
  setSecondary: (opt: ColorOption) => void;
  setTertiary:  (opt: ColorOption) => void;
};

const ThemeCtx = createContext<ThemeCtxType>({
  accent: "#4a7c6f", accentBg: "#4a7c6f",
  bgHex: "#f7f5f2",
  secondary: "#ede9e3",
  tertiary: "#f43f5e", tertiaryBg: "#f43f5e",
  setAccent: () => {}, setBg: () => {},
  setSecondary: () => {}, setTertiary: () => {},
});

const useThemeCtx = () => useContext(ThemeCtx);

const DESTRUCTIVE = "#c0392b";
const MUTED_FG    = "#7a7166";

// ─── Styled primitives ────────────────────────────────────────────────────────
const Surface = styled(View, {
  backgroundColor: "$background",
  borderRadius: "$3",
  borderWidth: 1,
  borderColor: "$borderColor",
});

const Mono = styled(Text, {
  fontFamily: "$mono",
  fontSize: "$3",
  color: "$color",
});

const Label = styled(Text, {
  fontFamily: "$mono",
  fontSize: "$1",
  color: "$placeholderColor",
  textTransform: "uppercase",
  letterSpacing: 1.5,
});

// ─── Tabs ─────────────────────────────────────────────────────────────────────
type Tab = "components" | "type" | "colors" | "spacing";
const TABS: { id: Tab; label: string; Icon: typeof Layers }[] = [
  { id: "components", label: "Components", Icon: Layers },
  { id: "type",       label: "Type",       Icon: Type },
  { id: "colors",     label: "Colors",     Icon: Palette },
  { id: "spacing",    label: "Spacing",    Icon: Maximize2 },
];

// ─── Swatch grid ─────────────────────────────────────────────────────────────
function SwatchGrid({
  options, groups, activeHex, onSelect,
}: {
  options: ColorOption[];
  groups: { label: string; ids: string[] }[];
  activeHex: string;
  onSelect: (opt: ColorOption) => void;
}) {
  return (
    <YStack gap="$4">
      {groups.map((group) => {
        const opts = options.filter((o) => group.ids.includes(o.label));
        return (
          <YStack key={group.label}>
            <Label marginBottom="$2">{group.label}</Label>
            <View style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 6 } as any}>
              {opts.map((opt) => {
                const active = activeHex === opt.hex;
                const bg = opt.gradient ?? opt.hex;
                return (
                  <Button key={opt.label} unstyled onPress={() => onSelect(opt)}
                    flexDirection="column" alignItems="center" gap="$1">
                    <View width={44} height={44} borderRadius="$3"
                      alignItems="center" justifyContent="center"
                      borderWidth={active ? 2.5 : 1}
                      borderColor={active ? opt.hex : "rgba(0,0,0,0.08)"}
                      style={{ background: bg } as any}>
                      {active && <Check size={14} color="white" strokeWidth={3} />}
                    </View>
                    <Mono color="$placeholderColor" textAlign="center" numberOfLines={1}
                      style={{ fontSize: 8, lineHeight: "12px" } as any}>
                      {opt.label}
                    </Mono>
                  </Button>
                );
              })}
            </View>
          </YStack>
        );
      })}
    </YStack>
  );
}

// ─── Theme picker panel ───────────────────────────────────────────────────────
type PickerTab = "accent" | "background" | "secondary" | "tertiary";

function ThemePicker({ onClose }: { onClose: () => void }) {
  const { accent, accentBg, bgHex, secondary, tertiary, tertiaryBg, setAccent, setBg, setSecondary, setTertiary } = useThemeCtx();
  const [tab, setTab] = useState<PickerTab>("accent");

  const pickerTabs: { id: PickerTab; label: string; preview: string }[] = [
    { id: "accent",     label: "Accent",     preview: accentBg },
    { id: "background", label: "Background", preview: bgHex },
    { id: "secondary",  label: "Secondary",  preview: secondary },
    { id: "tertiary",   label: "Tertiary",   preview: tertiaryBg },
  ];

  return (
    <View position="absolute" top={64} right="$5" zIndex={50}
      backgroundColor="$background" borderRadius="$4"
      borderWidth={1} borderColor="$borderColor"
      width={316}
      style={{ boxShadow: "0 8px 40px rgba(0,0,0,0.14)" } as any}>

      {/* Header */}
      <XStack alignItems="center" justifyContent="space-between"
        paddingHorizontal="$4" paddingTop="$4" paddingBottom="$3"
        borderBottomWidth={1} borderColor="$borderColor">
        <Text fontSize="$4" fontWeight="600" color="$color">Theme</Text>
        <Button unstyled onPress={onClose} padding={0} color="$placeholderColor">
          <X size={14} />
        </Button>
      </XStack>

      {/* Picker tabs */}
      <XStack paddingHorizontal="$3" paddingVertical="$2"
        gap="$1" borderBottomWidth={1} borderColor="$borderColor">
        {pickerTabs.map(({ id, label, preview }) => {
          const active = tab === id;
          return (
            <Button key={id} unstyled flex={1} onPress={() => setTab(id)}
              flexDirection="column" alignItems="center" gap="$1.5"
              paddingVertical="$2" borderRadius="$2"
              backgroundColor={active ? "$backgroundHover" : "transparent"}>
              <View width={20} height={20} borderRadius="$10" borderWidth={1.5}
                borderColor={active ? "$color" : "$borderColor"}
                style={{ background: preview } as any} />
              <Mono color={active ? "$color" : "$placeholderColor"}
                style={{ fontSize: 9 } as any}>
                {label}
              </Mono>
            </Button>
          );
        })}
      </XStack>

      {/* Swatch area */}
      <View padding="$4"
        style={{ maxHeight: 360, overflowY: "auto", scrollbarWidth: "none" } as any}>
        {tab === "accent" && (
          <SwatchGrid options={ACCENT_OPTIONS} groups={ACCENT_GROUPS}
            activeHex={accent} onSelect={setAccent} />
        )}
        {tab === "background" && (
          <SwatchGrid options={BG_OPTIONS} groups={BG_GROUPS}
            activeHex={bgHex}
            onSelect={setBg} />
        )}
        {tab === "secondary" && (
          <SwatchGrid options={SECONDARY_OPTIONS} groups={SECONDARY_GROUPS}
            activeHex={secondary} onSelect={setSecondary} />
        )}
        {tab === "tertiary" && (
          <SwatchGrid options={TERTIARY_OPTIONS} groups={TERTIARY_GROUPS}
            activeHex={tertiary} onSelect={setTertiary} />
        )}
      </View>

      {/* Footer */}
      <View paddingHorizontal="$4" paddingBottom="$3" paddingTop="$2"
        borderTopWidth={1} borderColor="$borderColor">
        <XStack gap="$3">
          {[
            { label: "Accent",    bg: accentBg },
            { label: "Surface",   bg: secondary },
            { label: "Tertiary",  bg: tertiaryBg },
          ].map(({ label, bg }) => (
            <XStack key={label} alignItems="center" gap="$1.5">
              <View width={10} height={10} borderRadius="$10"
                style={{ background: bg } as any} />
              <Mono color="$placeholderColor" style={{ fontSize: 9 } as any}>{label}</Mono>
            </XStack>
          ))}
        </XStack>
      </View>
    </View>
  );
}

// ─── Shared helpers ───────────────────────────────────────────────────────────
function SectionHead({ children }: { children: string }) {
  return <Label marginBottom="$2" marginTop="$1">{children}</Label>;
}

function TokenRow({ name, value, swatch }: { name: string; value: string; swatch?: string }) {
  return (
    <XStack alignItems="center" gap="$3" paddingVertical="$2"
      borderBottomWidth={1} borderColor="$borderColor">
      {swatch && (
        <View width={32} height={32} borderRadius="$2" borderWidth={1}
          borderColor="$borderColor" flexShrink={0}
          style={{ background: swatch } as any} />
      )}
      <YStack flex={1} overflow="hidden">
        <Mono>{name}</Mono>
        <Mono color="$placeholderColor" numberOfLines={1}>{value}</Mono>
      </YStack>
    </XStack>
  );
}

// ─── Components tab ───────────────────────────────────────────────────────────
function ComponentsTab() {
  const { accent, accentBg, secondary, tertiary, tertiaryBg } = useThemeCtx();
  const [tog1, setTog1] = useState(true);
  const [tog2, setTog2] = useState(false);
  const [checked, setChecked] = useState(true);
  const [query, setQuery] = useState("");
  const [liked, setLiked] = useState(false);
  const [hearts] = useState(3);

  return (
    <YStack gap="$6">
      {/* Buttons */}
      <YStack gap="$2">
        <SectionHead>Buttons</SectionHead>
        <Button size="$4" backgroundColor="$color" color="$background" borderRadius="$3"
          icon={<Zap size={15} />} pressStyle={{ opacity: 0.8 }}>
          Primary Action
        </Button>
        <Button size="$4" backgroundColor="transparent" color="white" borderRadius="$3"
          iconAfter={<ArrowRight size={15} />} pressStyle={{ opacity: 0.8 }}
          style={{ background: accentBg } as any}>
          Continue
        </Button>
        <Button size="$4" backgroundColor="$backgroundHover" color="$color" borderRadius="$3"
          borderWidth={1} borderColor="$borderColor" pressStyle={{ opacity: 0.8 }}>
          Secondary
        </Button>
        <XStack gap="$2">
          <Button flex={1} size="$4" chromeless borderRadius="$3"
            borderWidth={1} borderColor="$borderColor" color="$color">
            Outline
          </Button>
          <Button flex={1} size="$4" chromeless borderRadius="$3"
            borderWidth={1} borderColor={DESTRUCTIVE} color={DESTRUCTIVE}>
            Danger
          </Button>
        </XStack>
        <XStack gap="$2">
          <Button flex={1} size="$4" backgroundColor="transparent" color="white"
            borderRadius="$10" pressStyle={{ opacity: 0.8 }}
            style={{ background: tertiaryBg } as any}>
            Tertiary
          </Button>
          <Button width={44} height={44} backgroundColor="$color" color="$background"
            borderRadius="$3" padding={0} pressStyle={{ opacity: 0.8 }}>
            <Plus size={16} />
          </Button>
        </XStack>
      </YStack>

      {/* Inputs */}
      <YStack gap="$2">
        <SectionHead>Inputs</SectionHead>
        <XStack alignItems="center" backgroundColor="$backgroundHover"
          borderRadius="$3" paddingHorizontal="$3" gap="$2">
          <Search size={15} color={MUTED_FG} />
          <Input flex={1} value={query} onChangeText={setQuery}
            placeholder="Search components…" backgroundColor="transparent"
            borderWidth={0} color="$color" placeholderTextColor="$placeholderColor"
            size="$4" focusStyle={{ outlineWidth: 0 } as any} />
          {query.length > 0 && (
            <Button unstyled onPress={() => setQuery("")} padding={0} color="$placeholderColor">
              <X size={14} />
            </Button>
          )}
        </XStack>
        <XStack backgroundColor="$backgroundHover" borderRadius="$3"
          padding="$3" gap="$2.5" alignItems="flex-start">
          <Bell size={15} color={accent} style={{ marginTop: 2 } as any} />
          <YStack flex={1}>
            <Text fontSize="$4" fontWeight="500" color="$color">Notifications</Text>
            <Text fontSize="$3" color="$placeholderColor" marginTop="$0.5">
              You have 3 unread messages
            </Text>
          </YStack>
        </XStack>
      </YStack>

      {/* Toggles */}
      <YStack gap="$2">
        <SectionHead>Toggles & Checkboxes</SectionHead>
        <Surface>
          {([
            { label: "Push notifications", sub: "Alerts and updates", val: tog1, set: setTog1, color: accentBg },
            { label: "Dark mode",          sub: "System default",     val: tog2, set: setTog2, color: tertiaryBg },
          ] as const).map(({ label, sub, val, set, color }: any, i) => (
            <XStack key={label} alignItems="center" paddingHorizontal="$4" paddingVertical="$3"
              borderBottomWidth={i === 0 ? 1 : 0} borderColor="$borderColor">
              <YStack flex={1}>
                <Text fontSize="$4" fontWeight="500" color="$color">{label}</Text>
                <Text fontSize="$3" color="$placeholderColor">{sub}</Text>
              </YStack>
              <Switch checked={val} onCheckedChange={set}
                backgroundColor={val ? "#888" : undefined} size="$2"
                style={val ? { background: color } as any : undefined}>
                {/* @ts-ignore */}
                <Switch.Thumb />
              </Switch>
            </XStack>
          ))}
          <XStack alignItems="center" gap="$3" paddingHorizontal="$4" paddingVertical="$3">
            <Button unstyled width={20} height={20} borderRadius="$2" borderWidth={2}
              borderColor={checked ? "$color" : "$borderColor"}
              backgroundColor={checked ? "$color" : "transparent"}
              alignItems="center" justifyContent="center"
              onPress={() => setChecked(!checked)} padding={0}>
              {checked && <Check size={11} color="var(--background)" strokeWidth={3} />}
            </Button>
            <YStack flex={1}>
              <Text fontSize="$4" fontWeight="500" color="$color">Accept terms</Text>
              <Text fontSize="$3" color="$placeholderColor">Read the full agreement</Text>
            </YStack>
          </XStack>
        </Surface>
      </YStack>

      {/* Badges */}
      <YStack gap="$2">
        <SectionHead>Badges</SectionHead>
        <XStack flexWrap="wrap" gap="$2">
          {[
            { label: "Primary",   bg: "$color",          fg: "$background", style: undefined },
            { label: "Accent",    bg: "transparent",     fg: "white",       style: { background: accentBg } as any },
            { label: "Secondary", bg: "$backgroundHover",fg: "$color",      style: undefined },
            { label: "Tertiary",  bg: "transparent",     fg: "white",       style: { background: tertiaryBg } as any },
            { label: "Muted",     bg: "$backgroundPress",fg: "$placeholderColor", style: undefined },
          ].map(({ label, bg, fg, style }) => (
            <View key={label} backgroundColor={bg as any} borderRadius="$10"
              paddingHorizontal="$2.5" paddingVertical="$0.5" style={style}>
              <Mono color={fg as any} fontSize="$2" fontWeight="500">{label}</Mono>
            </View>
          ))}
        </XStack>
      </YStack>

      {/* Cards */}
      <YStack gap="$2">
        <SectionHead>Cards</SectionHead>
        <Surface padding="$4">
          <XStack alignItems="flex-start" justifyContent="space-between" marginBottom="$3">
            <YStack>
              <Text fontSize="$4" fontWeight="600" color="$color">Component Card</Text>
              <Text fontSize="$3" color="$placeholderColor" marginTop="$0.5">Standard card pattern</Text>
            </YStack>
            <View borderRadius="$10" paddingHorizontal="$2.5" paddingVertical="$0.5"
              style={{ background: accentBg } as any}>
              <Mono color="white" fontSize="$2" fontWeight="500">New</Mono>
            </View>
          </XStack>
          <Text fontSize="$3" color="$placeholderColor" lineHeight={20}>
            Cards group related content and actions. Use consistent padding and border radius.
          </Text>
          <Separator marginVertical="$3" borderColor="$borderColor" />
          <XStack alignItems="center" gap="$4">
            <Button unstyled onPress={() => setLiked(!liked)}
              flexDirection="row" alignItems="center" gap="$1">
              <Heart size={13} color={liked ? accent : MUTED_FG} fill={liked ? accent : "none"} />
              <Text fontSize="$3" fontWeight="500" color={liked ? accent : "$placeholderColor"}>
                {liked ? hearts + 1 : hearts}
              </Text>
            </Button>
            <XStack alignItems="center" gap="$1">
              <Share2 size={13} color={MUTED_FG} />
              <Text fontSize="$3" fontWeight="500" color="$placeholderColor">Share</Text>
            </XStack>
            <XStack flex={1} justifyContent="flex-end" alignItems="center" gap="$0.5">
              <Text fontSize="$3" fontWeight="500" color="$color">View</Text>
              <ChevronRight size={13} color={MUTED_FG} />
            </XStack>
          </XStack>
        </Surface>

        {/* Featured card — accent bg */}
        <View borderRadius="$4" padding="$4" style={{ background: accentBg } as any}>
          <XStack alignItems="center" gap="$2" marginBottom="$3">
            <Star size={14} fill="white" color="white" style={{ opacity: 0.8 } as any} />
            <Mono color="white" style={{ opacity: 0.7 } as any}>FEATURED</Mono>
          </XStack>
          <Text fontSize="$5" fontWeight="600" color="white" marginBottom="$1">
            Design system ready
          </Text>
          <Text fontSize="$3" color="white" style={{ opacity: 0.6 } as any} lineHeight={20}>
            Import your Figma designs directly into this theme.
          </Text>
          <XStack alignItems="center" gap="$1" marginTop="$4">
            <Text fontSize="$3" fontWeight="500" color="white" style={{ opacity: 0.85 } as any}>
              Get started
            </Text>
            <ArrowRight size={13} color="white" style={{ opacity: 0.85 } as any} />
          </XStack>
        </View>

        {/* Tertiary card */}
        <View borderRadius="$4" padding="$4" style={{ background: tertiaryBg } as any}>
          <Text fontSize="$4" fontWeight="600" color="white" marginBottom="$1">Tertiary surface</Text>
          <Text fontSize="$3" color="white" style={{ opacity: 0.65 } as any} lineHeight={20}>
            Secondary call-to-action or highlight region.
          </Text>
        </View>

        <XStack gap="$2">
          {[
            { label: "Components", value: "48",  Icon: Layers },
            { label: "Tokens",     value: "120", Icon: Palette },
          ].map(({ label, value, Icon }) => (
            <Surface key={label} flex={1} padding="$4">
              <Icon size={16} color={MUTED_FG} />
              <Text fontSize="$9" fontWeight="600" color="$color" marginTop="$2">{value}</Text>
              <Text fontSize="$3" color="$placeholderColor" marginTop="$0.5">{label}</Text>
            </Surface>
          ))}
        </XStack>
      </YStack>

      {/* List rows */}
      <YStack gap="$2">
        <SectionHead>List rows</SectionHead>
        <Surface>
          {[
            { label: "Typography",   sub: "Font scale and hierarchy", Icon: Type },
            { label: "Color tokens", sub: "Semantic color system",    Icon: Palette },
            { label: "Spacing",      sub: "8pt grid system",          Icon: Maximize2 },
          ].map(({ label, sub, Icon }, i) => (
            <XStack key={label} alignItems="center" gap="$3"
              paddingHorizontal="$4" paddingVertical="$3.5"
              borderBottomWidth={i < 2 ? 1 : 0} borderColor="$borderColor"
              pressStyle={{ backgroundColor: "$backgroundPress" }} cursor="pointer">
              <View width={32} height={32} borderRadius="$2" backgroundColor="$backgroundHover"
                alignItems="center" justifyContent="center" flexShrink={0}>
                <Icon size={14} color={MUTED_FG} />
              </View>
              <YStack flex={1}>
                <Text fontSize="$4" fontWeight="500" color="$color">{label}</Text>
                <Text fontSize="$3" color="$placeholderColor">{sub}</Text>
              </YStack>
              <ChevronRight size={14} color={MUTED_FG} />
            </XStack>
          ))}
        </Surface>
      </YStack>
    </YStack>
  );
}

// ─── Type tab ─────────────────────────────────────────────────────────────────
function TypeTab() {
  const scale = [
    { name: "Display",    size: "$10", weight: "300", sample: "Aa" },
    { name: "Heading 1",  size: "$9",  weight: "600", sample: "Heading" },
    { name: "Heading 2",  size: "$8",  weight: "500", sample: "Heading" },
    { name: "Heading 3",  size: "$7",  weight: "500", sample: "Heading" },
    { name: "Body Large", size: "$5",  weight: "400", sample: "The quick brown fox jumps." },
    { name: "Body",       size: "$4",  weight: "400", sample: "Body copy for standard reading." },
    { name: "Caption",    size: "$3",  weight: "400", sample: "Small labels and captions" },
    { name: "Mono",       size: "$3",  weight: "400", sample: "const accent = '#4a7c6f'", mono: true },
  ];
  return (
    <YStack gap="$6">
      <YStack gap="$2">
        <SectionHead>Type scale</SectionHead>
        <YStack>
          {scale.map(({ name, size, weight, sample, mono }) => (
            <YStack key={name} paddingBottom="$4" marginBottom="$4"
              borderBottomWidth={1} borderColor="$borderColor">
              <Mono color="$placeholderColor" marginBottom="$1">{name}</Mono>
              <Text fontSize={size as any} fontWeight={weight as any} color="$color"
                fontFamily={mono ? "$mono" : "$body"}>
                {sample}
              </Text>
            </YStack>
          ))}
        </YStack>
      </YStack>
      <YStack gap="$2">
        <SectionHead>Font families</SectionHead>
        <YStack gap="$3">
          <Surface padding="$4">
            <Mono color="$placeholderColor" marginBottom="$2">$body / --font-sans</Mono>
            <Text fontSize="$9" fontWeight="300" color="$color">Geist</Text>
            <Text fontSize="$4" color="$placeholderColor" marginTop="$1">ABCDEFGHIJKLMNOPQRSTUVWXYZ</Text>
            <Text fontSize="$4" color="$color">abcdefghijklmnopqrstuvwxyz 0123456789</Text>
          </Surface>
          <Surface padding="$4">
            <Mono color="$placeholderColor" marginBottom="$2">$mono / --font-mono</Mono>
            <Text fontSize="$9" fontWeight="400" color="$color" fontFamily="$mono">DM Mono</Text>
            <Text fontSize="$4" color="$placeholderColor" fontFamily="$mono" marginTop="$1">
              ABCDEFGHIJKLMNOPQRSTUVWXYZ
            </Text>
            <Text fontSize="$4" color="$color" fontFamily="$mono">
              abcdefghijklmnopqrstuvwxyz 0123456789
            </Text>
          </Surface>
        </YStack>
      </YStack>
    </YStack>
  );
}

// ─── Colors tab ───────────────────────────────────────────────────────────────
function ColorsTab() {
  const { accent, accentBg, secondary, tertiary, tertiaryBg } = useThemeCtx();
  return (
    <YStack gap="$6">
      <YStack gap="$2">
        <SectionHead>Active palette</SectionHead>
        <XStack gap="$2">
          {[
            { label: "Accent",    bg: accentBg },
            { label: "Secondary", bg: secondary },
            { label: "Tertiary",  bg: tertiaryBg },
          ].map(({ label, bg }) => (
            <YStack key={label} flex={1} gap="$1.5" alignItems="center">
              <View flex={1} width="100%" height={64} borderRadius="$3"
                borderWidth={1} borderColor="$borderColor"
                style={{ background: bg } as any} />
              <Mono color="$placeholderColor" textAlign="center" style={{ fontSize: 9 } as any}>
                {label}
              </Mono>
            </YStack>
          ))}
        </XStack>
      </YStack>

      <YStack gap="$2">
        <SectionHead>Semantic tokens</SectionHead>
        <Surface paddingHorizontal="$4">
          {[
            { name: "--background",         value: "var(--background)",    swatch: "var(--background)" },
            { name: "--foreground",         value: "var(--foreground)",    swatch: "var(--foreground)" },
            { name: "--card",               value: "#ffffff",              swatch: "#ffffff" },
            { name: "--accent (current)",   value: accent,                 swatch: accentBg },
            { name: "--secondary",          value: secondary,              swatch: secondary },
            { name: "--tertiary (current)", value: tertiary,               swatch: tertiaryBg },
            { name: "--muted-foreground",   value: "#7a7166",              swatch: "#7a7166" },
            { name: "--border",             value: "rgba(26,24,22,0.1)",   swatch: "rgba(26,24,22,0.1)" },
            { name: "--destructive",        value: "#c0392b",              swatch: "#c0392b" },
          ].map((t) => <TokenRow key={t.name} {...t} />)}
        </Surface>
      </YStack>

      <YStack gap="$2">
        <SectionHead>Border radius</SectionHead>
        <Surface>
          {[
            { label: "$1", val: "4px",  r: 4  },
            { label: "$2", val: "6px",  r: 6  },
            { label: "$3", val: "8px",  r: 8  },
            { label: "$4", val: "12px", r: 12 },
          ].map(({ label, val, r }, i) => (
            <XStack key={label} alignItems="center" justifyContent="space-between"
              paddingHorizontal="$4" paddingVertical="$3"
              borderBottomWidth={i < 3 ? 1 : 0} borderColor="$borderColor">
              <View width={32} height={32} backgroundColor="$color" borderRadius={r} flexShrink={0} />
              <Mono color="$placeholderColor">{label}</Mono>
              <Mono color="$color">{val}</Mono>
            </XStack>
          ))}
        </Surface>
      </YStack>
    </YStack>
  );
}

// ─── Spacing tab ──────────────────────────────────────────────────────────────
function SpacingTab() {
  const { accentBg } = useThemeCtx();
  const steps = [1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24, 32];
  return (
    <YStack gap="$6">
      <YStack gap="$2">
        <SectionHead>8pt grid ($space)</SectionHead>
        <YStack gap="$2">
          {steps.map((s) => (
            <XStack key={s} alignItems="center" gap="$3">
              <Mono color="$placeholderColor" width={20} textAlign="right">{s}</Mono>
              <View height={16} borderRadius="$1" flexShrink={0}
                style={{ width: s * 4, background: accentBg } as any} />
              <Mono color="$placeholderColor">{s * 4}px / {s * 0.25}rem</Mono>
            </XStack>
          ))}
        </YStack>
      </YStack>
    </YStack>
  );
}

// ─── Shell ────────────────────────────────────────────────────────────────────
function Shell() {
  const { accentBg } = useThemeCtx();
  const [activeTab,   setActiveTab]   = useState<Tab>("components");
  const [dark,        setDark]        = useState(false);
  const [pickerOpen,  setPickerOpen]  = useState(false);

  const titles: Record<Tab, string> = {
    components: "Components", type: "Typography",
    colors: "Colors", spacing: "Spacing",
  };
  const content: Record<Tab, React.ReactNode> = {
    components: <ComponentsTab />, type: <TypeTab />,
    colors: <ColorsTab />, spacing: <SpacingTab />,
  };

  return (
    <View flex={1} backgroundColor="$background" minHeight="100vh" alignItems="center">
      <View width="100%" maxWidth={420} flex={1} position="relative">

        {/* Header */}
        <View position="sticky" top={0} zIndex={10} backgroundColor="$background"
          borderBottomWidth={1} borderColor="$borderColor"
          paddingHorizontal="$5" paddingTop="$4" paddingBottom="$3"
          style={{ backdropFilter: "blur(8px)" } as any}>
          <XStack alignItems="center" justifyContent="space-between">
            <YStack>
              <Mono color="$placeholderColor">Design System</Mono>
              <Text fontSize="$7" fontWeight="600" color="$color" lineHeight={28}>
                {titles[activeTab]}
              </Text>
            </YStack>
            <XStack gap="$2">
              <Button unstyled width={36} height={36} borderRadius="$10"
                borderWidth={1} borderColor="$borderColor"
                alignItems="center" justifyContent="center"
                onPress={() => setPickerOpen(!pickerOpen)}
                pressStyle={{ opacity: 0.7 }}>
                <View width={16} height={16} borderRadius="$10"
                  style={{ background: accentBg } as any} />
              </Button>
              <Button unstyled width={36} height={36} borderRadius="$10"
                backgroundColor="$backgroundHover"
                borderWidth={1} borderColor="$borderColor"
                alignItems="center" justifyContent="center"
                onPress={() => setDark(!dark)} pressStyle={{ opacity: 0.7 }}>
                {dark ? <Sun size={15} color="var(--color)" /> : <Moon size={15} color="var(--color)" />}
              </Button>
            </XStack>
          </XStack>
        </View>

        {/* Tap-outside overlay */}
        {pickerOpen && (
          <View position="fixed" top={0} left={0} right={0} bottom={0} zIndex={40}
            onPress={() => setPickerOpen(false)} />
        )}

        {/* Picker */}
        {pickerOpen && <ThemePicker onClose={() => setPickerOpen(false)} />}

        {/* Content */}
        <View flex={1} paddingHorizontal="$5" paddingTop="$5" paddingBottom={112}
          style={{ overflowY: "auto", scrollbarWidth: "none" } as any}>
          {content[activeTab]}
        </View>

        {/* Bottom nav */}
        <View position="fixed" bottom={0} left="50%" width="100%" maxWidth={420} zIndex={20}
          backgroundColor="$background" borderTopWidth={1} borderColor="$borderColor"
          paddingHorizontal="$3" paddingTop="$2" paddingBottom="$4"
          style={{ transform: "translateX(-50%)", backdropFilter: "blur(8px)" } as any}>
          <XStack>
            {TABS.map(({ id, label, Icon }) => {
              const active = activeTab === id;
              return (
                <Button key={id} unstyled flex={1} flexDirection="column"
                  alignItems="center" gap="$1" paddingVertical="$2" borderRadius="$3"
                  onPress={() => setActiveTab(id)}
                  pressStyle={{ backgroundColor: "$backgroundPress" }}>
                  <Icon size={20} strokeWidth={active ? 2 : 1.5}
                    color={active ? "#000" : MUTED_FG}
                    style={active ? { color: "var(--color)" } as any : undefined} />
                  <Mono fontSize="$1" fontWeight="500"
                    color={active ? "$color" : "$placeholderColor"}>
                    {label}
                  </Mono>
                </Button>
              );
            })}
          </XStack>
        </View>
      </View>
    </View>
  );
}

// ─── Root ────────────────────────────────────────────────────────────────────
export default function App() {
  const defaultAccent = ACCENT_OPTIONS.find((o) => o.label === "Aurora")!;
  const defaultSecondary = SECONDARY_OPTIONS.find((o) => o.label === "Light Gray")!;
  const defaultTertiary = TERTIARY_OPTIONS.find((o) => o.label === "Nature")!;

  const [accent,     setAccentHex]    = useState(defaultAccent.hex);
  const [accentBg,   setAccentBg]     = useState(defaultAccent.gradient ?? defaultAccent.hex);
  const [bgHex,      setBgHex]        = useState("#ffffff");
  const [secondary,  setSecondaryHex] = useState(defaultSecondary.hex);
  const [tertiary,   setTertiaryHex]  = useState(defaultTertiary.hex);
  const [tertiaryBg, setTertiaryBg]   = useState(defaultTertiary.gradient ?? defaultTertiary.hex);

  // Inject CSS vars whenever theme values change
  useEffect(() => {
    const r = document.documentElement.style;
    r.setProperty("--accent",           accent);
    r.setProperty("--ring",             accent);
    r.setProperty("--secondary",        secondary);
    r.setProperty("--input-background", secondary);
  }, [accent, secondary]);

  const setAccent = (opt: ColorOption) => {
    setAccentHex(opt.hex);
    setAccentBg(opt.gradient ?? opt.hex);
  };

  const setBg = (opt: ColorOption) => {
    setBgHex(opt.hex);
    const r = document.documentElement.style;
    r.setProperty("--background", opt.hex);
    r.setProperty("--foreground", opt.textDark ? "#1a1816" : "#f7f5f2");
    r.setProperty("--card",       opt.textDark ? "#ffffff" : "#242220");
  };

  const setSecondary = (opt: ColorOption) => setSecondaryHex(opt.hex);

  const setTertiary = (opt: ColorOption) => {
    setTertiaryHex(opt.hex);
    setTertiaryBg(opt.gradient ?? opt.hex);
  };

  return (
    <ThemeCtx.Provider value={{
      accent, accentBg, bgHex, secondary, tertiary, tertiaryBg,
      setAccent, setBg, setSecondary, setTertiary,
    }}>
      <TamaguiProvider config={config} defaultTheme="light">
        <Shell />
      </TamaguiProvider>
    </ThemeCtx.Provider>
  );
}
