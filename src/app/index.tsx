import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
const [clothingItems, setClothingItems] = useState<string[]>([]);
const [itemName, setItemName] = useState('');
const clothingCount = clothingItems.length;
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.logo}>offscript.</Text>
        <Text style={styles.menu}>☰</Text>
      </View>

      <View style={styles.intro}>
        <Text style={styles.eyebrow}>YOUR WARDROBE, REIMAGINED</Text>
        <Text style={styles.heading}>Dress like</Text>
        <Text style={styles.headingItalic}>nobody else.</Text>
        <Text style={styles.description}>
          Your clothes. Your combinations. Your rules.
        </Text>

      </View>

      <View style={styles.statsCard}>
        <View>
          <Text style={styles.statsNumber}>
            {clothingCount.toString().padStart(2, '0')}
          </Text>
          <Text style={styles.statsLabel}>PIECES IN YOUR WARDROBE</Text>
        </View>
        <Text style={styles.cardSymbol}>↗</Text>
      </View>

    <View style={{ gap: 12, marginVertical: 16 }}>
  <TextInput
    value={itemName}
    onChangeText={setItemName}
    placeholder="e.g. Black T-shirt"
    placeholderTextColor="#85877F"
    style={{
      backgroundColor: '#FFFFFF',
      borderWidth: 1,
      borderColor: '#DDDCD4',
      borderRadius: 12,
      padding: 15,
      color: '#252923',
    }}
  />

  <Pressable
    onPress={() => {
      const name = itemName.trim();

      if (name.length === 0) return;

      setClothingItems(items => [...items, name]);
      setItemName('');
    }}
    style={{
      backgroundColor: '#737D61',
      padding: 16,
      borderRadius: 12,
      alignItems: 'center',
    }}
  >
    <Text style={{ color: '#FFFFFF', fontWeight: 'bold' }}>
      + Add Clothing
    </Text>
  </Pressable>
</View>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Your collection</Text>
        <Text style={styles.sectionSubtitle}>JUST GETTING STARTED</Text>
      </View>

      <View style={styles.emptyCard}>
        <Text style={styles.emptySymbol}>＋</Text>
        <Text style={styles.emptyTitle}>Nothing here. Yet.</Text>
        <Text style={styles.emptyDescription}>
          Add your first piece and start building a wardrobe that feels like you.
        </Text>
      </View>

      <View style={styles.bottomBar}>
        <Text style={styles.activeTab}>⌂  Home</Text>
        <Text style={styles.tab}>▦  Wardrobe</Text>
        <Text style={styles.tab}>✳  Outfits</Text>
        <Text style={styles.tab}>○  Profile</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F6F3ED',
    paddingHorizontal: 24,
    paddingTop: 12,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 40,
  },
  logo: {
    fontSize: 27,
    fontWeight: '800',
    letterSpacing: -1.5,
    color: '#252923',
  },
  menu: {
    fontSize: 24,
    color: '#252923',
  },
  intro: {
    marginBottom: 30,
  },
  eyebrow: {
    fontSize: 10,
    letterSpacing: 2,
    fontWeight: '600',
    color: '#797C70',
    marginBottom: 16,
  },
  heading: {
    fontSize: 39,
    lineHeight: 44,
    fontWeight: '500',
    letterSpacing: -1.5,
    color: '#252923',
  },
  headingItalic: {
    fontSize: 39,
    lineHeight: 46,
    fontStyle: 'italic',
    color: '#737D61',
    letterSpacing: -1.5,
  },
  description: {
    fontSize: 13,
    color: '#73756D',
    marginTop: 12,
  },
  statsCard: {
    backgroundColor: '#E4E7DB',
    borderRadius: 18,
    padding: 22,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 32,
  },



  statsNumber: {
    fontSize: 38,
    fontWeight: '600',
    color: '#252923',
  },
  statsLabel: {
    fontSize: 9,
    letterSpacing: 1.5,
    marginTop: 5,
    color: '#666B5D',
  },
  cardSymbol: {
    fontSize: 28,
    color: '#737D61',
  },
  sectionHeader: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 21,
    fontWeight: '600',
    color: '#252923',
  },
  sectionSubtitle: {
    fontSize: 9,
    letterSpacing: 1.5,
    color: '#85867D',
    marginTop: 5,
  },
  emptyCard: {
    flex: 1,
    minHeight: 140,
    maxHeight: 210,
    backgroundColor: '#EFEBE2',
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  emptySymbol: {
    fontSize: 30,
    color: '#737D61',
    marginBottom: 10,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: '#252923',
  },
  emptyDescription: {
    fontSize: 12,
    lineHeight: 19,
    color: '#777970',
    textAlign: 'center',
    marginTop: 8,
  },
  bottomBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 18,
    paddingBottom: 12,
    borderTopWidth: 1,
    borderTopColor: '#E5E0D7',
  },
  activeTab: {
    fontSize: 11,
    fontWeight: '700',
    color: '#737D61',
  },
  tab: {
    fontSize: 11,
    color: '#777970',
  },
});