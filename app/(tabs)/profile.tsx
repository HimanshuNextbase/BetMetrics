import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, Switch } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

// Types
interface MenuItem {
  id: string;
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  subtitle?: string;
  action: () => void;
  color?: string;
  badge?: string;
  toggle?: boolean;
  toggleValue?: boolean;
}

interface MenuGroup {
  title: string;
  items: MenuItem[];
}

// Components
const ProfileHeader = ({
  name,
  email,
  isPremium,
}: {
  name: string;
  email: string;
  isPremium: boolean;
}) => (
  <View className="bg-[#1A1F2E] rounded-2xl p-5 mx-4 mt-4 border border-white/5">
    <View className="flex-row items-center">
      <View className="w-16 h-16 rounded-full bg-[#3B82F6] items-center justify-center mr-4"
      >
        <Text className="text-white text-2xl font-bold">{name.charAt(0)}</Text>
      </View>
      <View className="flex-1">
        <Text className="text-white text-lg font-semibold">{name}</Text>
        <Text className="text-gray-500 text-sm">{email}</Text>
        <View className="flex-row items-center mt-2">
          {isPremium ? (
            <View className="flex-row items-center bg-amber-500/20 px-2 py-1 rounded-lg">
              <Ionicons name="diamond" size={12} color="#F59E0B" />
              <Text className="text-amber-400 text-xs font-semibold ml-1">Premium</Text>
            </View>
          ) : (
            <View className="flex-row items-center bg-gray-700/50 px-2 py-1 rounded-lg">
              <Text className="text-gray-400 text-xs">Free Plan</Text>
            </View>
          )}
        </View>
      </View>
      <Pressable className="w-10 h-10 rounded-full bg-[#242B3D] items-center justify-center">
        <Ionicons name="pencil" size={18} color="#9CA3AF" />
      </Pressable>
    </View>
  </View>
);

const MenuItemComponent = ({
  item,
  isDestructive,
}: {
  item: MenuItem;
  isDestructive?: boolean;
}) => {
  const iconColor = item.color || (isDestructive ? '#EF4444' : '#9CA3AF');
  const textColor = isDestructive ? 'text-red-400' : 'text-white';
  const subtitleColor = isDestructive ? 'text-red-400/70' : 'text-gray-500';

  return (
    <Pressable
      onPress={item.action}
      disabled={item.toggle}
      className="flex-row items-center py-3 px-4 active:bg-white/5"
    >
      <View
        className="w-9 h-9 rounded-lg items-center justify-center mr-3"
        style={{ backgroundColor: isDestructive ? 'rgba(239, 68, 68, 0.15)' : 'rgba(59, 130, 246, 0.15)' }}
      >
        <Ionicons name={item.icon} size={18} color={iconColor} />
      </View>

      <View className="flex-1">
        <Text className={`font-medium ${textColor}`}>{item.title}</Text>
        {item.subtitle && (
          <Text className={`text-xs mt-0.5 ${subtitleColor}`}>{item.subtitle}</Text>
        )}
      </View>

      {item.badge && (
        <View className="bg-red-500 px-2 py-0.5 rounded-full mr-2">
          <Text className="text-white text-xs font-semibold">{item.badge}</Text>
        </View>
      )}

      {item.toggle ? (
        <Switch
          value={item.toggleValue}
          onValueChange={item.action}
          trackColor={{ false: '#374151', true: '#3B82F6' }}
          thumbColor="#FFFFFF"
        />
      ) : (
        <Ionicons name="chevron-forward" size={20} color="#6B7280" />
      )}
    </Pressable>
  );
};

const MenuGroupComponent = ({
  group,
  isDestructive,
}: {
  group: MenuGroup;
  isDestructive?: boolean;
}) => (
  <View className="bg-[#1A1F2E] rounded-2xl mx-4 mb-4 border border-white/5 overflow-hidden"
  >
    <Text className="text-gray-500 text-xs font-semibold uppercase tracking-wide px-4 pt-4 pb-2">
      {group.title}
    </Text>
    {group.items.map((item, index) => (
      <View key={item.id}>
        <MenuItemComponent item={item} isDestructive={isDestructive} />
        {index < group.items.length - 1 && (
          <View className="h-px bg-white/5 ml-14" />
        )}
      </View>
    ))}
  </View>
);

const HighlightedMenuItem = ({
  item,
}: {
  item: MenuItem;
}) => (
  <Pressable
    onPress={item.action}
    className="mx-4 mb-4 bg-gradient-to-r from-green-500/10 to-emerald-500/10 rounded-2xl p-4 border border-green-500/20 active:scale-[0.98]"
  >
    <View className="flex-row items-center">
      <View className="w-10 h-10 rounded-full bg-green-500/20 items-center justify-center mr-3"
      >
        <Ionicons name={item.icon} size={20} color="#10B981" />
      </View>
      <View className="flex-1">
        <Text className="text-white font-semibold">{item.title}</Text>
        <Text className="text-green-400/70 text-sm">{item.subtitle}</Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color="#10B981" />
    </View>
  </Pressable>
);

// Empty State for Guest
const GuestState = ({ onSignIn }: { onSignIn: () => void }) => (
  <View className="flex-1 items-center justify-center px-6"
  >
    <View className="w-24 h-24 rounded-full bg-[#1A1F2E] items-center justify-center mb-6"
    >
      <Ionicons name="person-outline" size={48} color="#6B7280" />
    </View>
    <Text className="text-white text-2xl font-bold mb-2">Sign In to BetMetrics</Text>
    <Text className="text-gray-500 text-center mb-8">
      Track predictions, manage your bankroll, and access premium features.
    </Text>
    <Pressable onPress={onSignIn} className="bg-[#3B82F6] px-8 py-4 rounded-xl w-full"
    >
      <Text className="text-white font-semibold text-center text-base">Sign In</Text>
    </Pressable>
    <Pressable className="mt-4"
    >
      <Text className="text-gray-500">Create Account</Text>
    </Pressable>
  </View>
);

export default function ProfileScreen() {
  const router = useRouter();
  const [isGuest, setIsGuest] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(true);

  const subscriptionItem: MenuItem = {
    id: 'subscription',
    icon: 'diamond',
    title: 'Subscription',
    subtitle: 'Free Plan',
    action: () => router.push('/subscription'),
    color: '#F59E0B',
  };

  const rgItem: MenuItem = {
    id: 'rg',
    icon: 'shield-checkmark',
    title: 'Responsible Gambling',
    subtitle: 'Set limits & take breaks',
    action: () => router.push('/rg-tools'),
  };

  const settingsGroup: MenuGroup = {
    title: 'Settings',
    items: [
      {
        id: 'notifications',
        icon: 'notifications',
        title: 'Notifications',
        subtitle: 'Match alerts, predictions',
        action: () => {},
        toggle: true,
        toggleValue: notifications,
      },
      {
        id: 'appearance',
        icon: 'moon',
        title: 'Appearance',
        subtitle: 'Dark mode',
        action: () => {},
        toggle: true,
        toggleValue: darkMode,
      },
      {
        id: 'language',
        icon: 'globe',
        title: 'Language',
        subtitle: 'English',
        action: () => {},
      },
    ],
  };

  const supportGroup: MenuGroup = {
    title: 'Support',
    items: [
      {
        id: 'help',
        icon: 'help-circle',
        title: 'Help Center',
        action: () => router.push('/help'),
      },
      {
        id: 'contact',
        icon: 'chatbubble',
        title: 'Contact Us',
        action: () => {},
      },
      {
        id: 'rate',
        icon: 'star',
        title: 'Rate App',
        action: () => {},
      },
    ],
  };

  const legalGroup: MenuGroup = {
    title: 'Legal',
    items: [
      {
        id: 'privacy',
        icon: 'document-text',
        title: 'Privacy Policy',
        action: () => router.push('/privacy'),
      },
      {
        id: 'terms',
        icon: 'document',
        title: 'Terms of Service',
        action: () => router.push('/terms'),
      },
    ],
  };

  const accountGroup: MenuGroup = {
    title: '',
    items: [
      {
        id: 'signout',
        icon: 'log-out',
        title: 'Sign Out',
        action: () => setIsGuest(true),
      },
    ],
  };

  if (isGuest) {
    return (
      <SafeAreaView className="flex-1 bg-[#0A0F1A]"
      >
        <GuestState onSignIn={() => setIsGuest(false)} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-[#0A0F1A]"
    >
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Profile Header */}
        <ProfileHeader name="John Doe" email="john@example.com" isPremium={false} />

        {/* Subscription */}
        <View className="mx-4 mt-4 bg-[#1A1F2E] rounded-2xl border border-white/5 overflow-hidden"
        >
          <MenuItemComponent item={subscriptionItem} />
        </View>

        {/* Responsible Gambling - Highlighted */}
        <HighlightedMenuItem item={rgItem} />

        {/* Settings */}
        <MenuGroupComponent group={settingsGroup} />

        {/* Support */}
        <MenuGroupComponent group={supportGroup} />

        {/* Legal */}
        <MenuGroupComponent group={legalGroup} />

        {/* Sign Out */}
        <MenuGroupComponent group={accountGroup} isDestructive />

        {/* Version */}
        <View className="items-center py-6">
          <Text className="text-gray-600 text-xs">BetMetrics v1.0.0 (Build 100)</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
