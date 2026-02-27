# 🎨 Component Showcase & Usage Guide

## Core Components

### 1. NeumorphicCard

**Purpose:** Soft, elevated card with neumorphic design

**Props:**
```typescript
interface NeumorphicCardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  elevated?: boolean;  // Higher elevation shadow
}
```

**Usage:**
```tsx
<NeumorphicCard elevated>
  <Text>Card content</Text>
</NeumorphicCard>
```

**Features:**
- Soft shadows (blur 30px)
- Rounded corners (24px)
- Theme-aware background
- Optional elevated variant

---

### 2. Button

**Purpose:** Animated button with multiple variants

**Props:**
```typescript
interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'ghost';
  style?: ViewStyle;
  textStyle?: TextStyle;
}
```

**Usage:**
```tsx
// Primary with gradient
<Button 
  title="Save Task" 
  onPress={handleSave} 
  variant="primary" 
/>

// Secondary with surface background
<Button 
  title="Cancel" 
  onPress={handleCancel} 
  variant="secondary" 
/>

// Ghost (transparent)
<Button 
  title="Sign Out" 
  onPress={handleSignOut} 
  variant="ghost" 
/>
```

**Animations:**
- Press: scale to 0.97
- Spring animation (damping: 15, stiffness: 300)
- Smooth feedback

---

### 3. TaskCard

**Purpose:** Interactive task item with swipe gestures

**Props:**
```typescript
interface TaskCardProps {
  task: Task;
  onToggle: () => void;
  onDelete: () => void;
}
```

**Usage:**
```tsx
<TaskCard
  task={task}
  onToggle={() => toggleTask(task.id)}
  onDelete={() => deleteTask(task.id)}
/>
```

**Features:**
- Swipe left (< -100px) → Delete
- Swipe right (> 100px) → Complete
- Animated checkbox
- Priority badge
- Category label
- Press feedback

**Gestures:**
- Pan gesture with threshold
- Smooth spring return
- Fade out on delete

---

### 4. FAB (Floating Action Button)

**Purpose:** Primary action button with ripple effect

**Props:**
```typescript
interface FABProps {
  onPress: () => void;
}
```

**Usage:**
```tsx
<FAB onPress={() => navigation.navigate('AddTask')} />
```

**Features:**
- Gradient background
- Rotation animation on press
- Scale animation
- Fixed position (bottom center)
- Shadow elevation

**Animations:**
- Press: scale to 0.9 + rotate 90°
- Release: scale to 1 + rotate 0°

---

### 5. CircularProgress

**Purpose:** Animated circular progress indicator

**Props:**
```typescript
interface CircularProgressProps {
  progress: number;      // 0-100
  size?: number;         // Default: 120
  strokeWidth?: number;  // Default: 12
}
```

**Usage:**
```tsx
<CircularProgress 
  progress={87} 
  size={140} 
  strokeWidth={12} 
/>
```

**Features:**
- Animated progress ring
- Percentage text in center
- SVG-based rendering
- Smooth 1s animation
- Theme-aware colors

---

## Layout Components

### SafeAreaView
Used in all screens for safe area handling

```tsx
<SafeAreaView style={{ flex: 1, backgroundColor: theme.background }}>
  {/* Screen content */}
</SafeAreaView>
```

### ScrollView
Used for scrollable content

```tsx
<ScrollView 
  showsVerticalScrollIndicator={false}
  contentContainerStyle={styles.content}
>
  {/* Scrollable content */}
</ScrollView>
```

---

## Navigation Components

### Custom Tab Bar

**Features:**
- Floating design
- Rounded corners (28px)
- Soft shadow
- Animated icons
- Active state highlighting

**Icons:**
- Home: 🏠
- Tasks: ✓
- Analytics: 📊
- Profile: 👤

**Animations:**
- Press: scale to 0.9
- Active: background highlight

---

## Design Patterns

### 1. Gradient Backgrounds

```tsx
<LinearGradient
  colors={gradients.primary}
  start={{ x: 0, y: 0 }}
  end={{ x: 1, y: 1 }}
  style={styles.gradient}
>
  {/* Content */}
</LinearGradient>
```

**Available Gradients:**
- `gradients.primary` - Blue gradient
- `gradients.secondary` - Light blue
- `gradients.success` - Green
- `gradients.accent` - Purple

---

### 2. Icon Containers

```tsx
<View style={[
  styles.iconContainer,
  { backgroundColor: colors.light.primary + '20' }
]}>
  <Text style={styles.icon}>📋</Text>
</View>
```

**Pattern:**
- 56x56px circle
- 20% opacity background
- Emoji icon (28px)
- Centered content

---

### 3. Stat Cards

```tsx
<NeumorphicCard style={styles.statCard}>
  <Text style={styles.statNumber}>127</Text>
  <Text style={styles.statLabel}>Completed</Text>
</NeumorphicCard>
```

**Pattern:**
- Large number (H2, bold)
- Small label (caption)
- Centered alignment
- Padding: 24px vertical

---

## Animation Patterns

### 1. Press Animation

```tsx
const scale = useSharedValue(1);

const animatedStyle = useAnimatedStyle(() => ({
  transform: [{ scale: scale.value }],
}));

const handlePressIn = () => {
  scale.value = withSpring(0.97);
};

const handlePressOut = () => {
  scale.value = withSpring(1);
};
```

---

### 2. Fade In Animation

```tsx
import Animated, { FadeInDown } from 'react-native-reanimated';

<Animated.View entering={FadeInDown.delay(100).springify()}>
  {/* Content */}
</Animated.View>
```

---

### 3. Swipe Gesture

```tsx
const translateX = useSharedValue(0);

const panGesture = Gesture.Pan()
  .onUpdate((e) => {
    translateX.value = e.translationX;
  })
  .onEnd((e) => {
    if (e.translationX < -100) {
      // Delete action
    } else {
      translateX.value = withSpring(0);
    }
  });
```

---

## Theme Usage

### Accessing Theme

```tsx
import { useStore } from '../store';
import { colors } from '../theme/colors';

const isDarkMode = useStore((state) => state.isDarkMode);
const theme = isDarkMode ? colors.dark : colors.light;
```

### Using Theme Colors

```tsx
<Text style={{ color: theme.text }}>Title</Text>
<View style={{ backgroundColor: theme.surface }}>
  {/* Content */}
</View>
```

---

## Typography Usage

```tsx
import { typography } from '../theme';

<Text style={[typography.h1, { color: theme.text }]}>
  Heading 1
</Text>

<Text style={[typography.body, { color: theme.textSecondary }]}>
  Body text
</Text>
```

---

## Spacing Usage

```tsx
import { spacing } from '../theme';

<View style={{ 
  padding: spacing.lg,
  marginBottom: spacing.md,
  gap: spacing.sm 
}}>
  {/* Content */}
</View>
```

---

## Shadow Usage

```tsx
import { shadows } from '../theme';

<View style={[styles.card, shadows.soft]}>
  {/* Content */}
</View>
```

---

## Best Practices

### 1. Always Use Theme Colors
❌ Don't: `color: '#000000'`
✅ Do: `color: theme.text`

### 2. Use Spacing Constants
❌ Don't: `padding: 16`
✅ Do: `padding: spacing.md`

### 3. Use Typography Scale
❌ Don't: `fontSize: 24, fontWeight: '600'`
✅ Do: `...typography.h2`

### 4. Wrap Animations
❌ Don't: Direct Animated.View everywhere
✅ Do: Create reusable animated components

### 5. Memoize Heavy Components
```tsx
const TaskList = React.memo(({ tasks }) => {
  // Component logic
});
```

---

## Component Composition Examples

### Example 1: Stats Grid

```tsx
<View style={styles.statsGrid}>
  <NeumorphicCard style={styles.statCard}>
    <Text style={styles.statNumber}>127</Text>
    <Text style={styles.statLabel}>Tasks</Text>
  </NeumorphicCard>
  
  <NeumorphicCard style={styles.statCard}>
    <Text style={styles.statNumber}>12</Text>
    <Text style={styles.statLabel}>Streak</Text>
  </NeumorphicCard>
</View>
```

---

### Example 2: Insight Card

```tsx
<NeumorphicCard>
  <Text style={styles.badge}>✨ AI Insight</Text>
  <Text style={styles.title}>Peak Performance</Text>
  <Text style={styles.description}>
    You're most productive in the morning
  </Text>
</NeumorphicCard>
```

---

### Example 3: Action Grid

```tsx
<View style={styles.grid}>
  {actions.map((action) => (
    <NeumorphicCard key={action.id} style={styles.gridCard}>
      <View style={styles.iconContainer}>
        <Text style={styles.icon}>{action.icon}</Text>
      </View>
      <Text style={styles.title}>{action.title}</Text>
      <Text style={styles.subtitle}>{action.subtitle}</Text>
    </NeumorphicCard>
  ))}
</View>
```

---

## Accessibility

### Add Accessibility Labels

```tsx
<Pressable
  accessible={true}
  accessibilityLabel="Complete task"
  accessibilityRole="button"
  onPress={handlePress}
>
  {/* Content */}
</Pressable>
```

---

## Performance Tips

1. **Use React.memo** for list items
2. **Avoid inline functions** in render
3. **Use useCallback** for event handlers
4. **Optimize images** (we use emojis!)
5. **Use FlatList** for long lists (ready to implement)

---

## Testing Components

```tsx
// Example test structure
describe('Button', () => {
  it('should render correctly', () => {
    // Test implementation
  });
  
  it('should call onPress when pressed', () => {
    // Test implementation
  });
  
  it('should animate on press', () => {
    // Test implementation
  });
});
```

---

## Extending Components

### Adding New Variants

```tsx
// In Button.tsx
type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';

// Add danger variant
if (variant === 'danger') {
  return (
    <LinearGradient colors={['#EF4444', '#DC2626']}>
      {/* Content */}
    </LinearGradient>
  );
}
```

---

## Component Checklist

When creating new components:

- [ ] TypeScript props interface
- [ ] Theme-aware colors
- [ ] Responsive sizing
- [ ] Accessibility labels
- [ ] Press feedback animation
- [ ] Dark mode support
- [ ] Documentation
- [ ] Usage example

---

**Happy component building!** 🎨
