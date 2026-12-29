
import { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type ClothingCategory =
  | 'Tops'
  | 'Bottoms'
  | 'Footwear'
  | 'Outerwear'
  | 'Accessories';

type ClothingItem = {
  id: number;
  name: string;
  category: ClothingCategory;
};

const categories: ClothingCategory[] = [
  'Tops',
  'Bottoms',
  'Footwear',
  'Outerwear',
  'Accessories',
];

export default function HomeScreen() {
  const [clothingItems, setClothingItems] = useState<ClothingItem[]>([]);
  const [itemName, setItemName] = useState('');
  const [selectedCategory, setSelectedCategory] =
    useState<ClothingCategory>('Tops');
  const [activeFilter, setActiveFilter] = useState('All');

  const clothingCount = clothingItems.length;

  const filteredItems =
    activeFilter === 'All'
      ? clothingItems
      : clothingItems.filter(item => item.category === activeFilter);

  const addClothing = () => {
    const name = itemName.trim();

    if (name.length === 0) return;

    const newItem: ClothingItem = {
      id: Date.now(),
      name: name,
      category: selectedCategory,
    };

    setClothingItems(items => [...items, newItem]);
    setItemName('');
    setActiveFilter('All');
  };

  const deleteClothing = (id: number) => {
    setClothingItems(items =>
      items.filter(item => item.id !== id)
    );
  };

  return (
    <SafeAreaView style={styles.container}>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >

        {/* HEADER */}

        <View style={styles.header}>
          <Text style={styles.logo}>Muse.</Text>
          <Text style={styles.menu}>☰</Text>
        </View>

        {/* INTRODUCTION */}

        <View style={styles.intro}>
          <Text style={styles.eyebrow}>
            YOUR WARDROBE, REIMAGINED
          </Text>

          <Text style={styles.heading}>Dress like</Text>

          <Text style={styles.headingItalic}>
            nobody else.
          </Text>

          <Text style={styles.description}>
            Your clothes. Your combinations. Your rules.
          </Text>
        </View>

        {/* WARDROBE STATISTICS */}

        <View style={styles.statsCard}>
          <View>
            <Text style={styles.statsNumber}>
              {clothingCount.toString().padStart(2, '0')}
            </Text>

            <Text style={styles.statsLabel}>
              PIECES IN YOUR WARDROBE
            </Text>
          </View>

          <Text style={styles.cardSymbol}>↗</Text>
        </View>

        {/* ADD CLOTHING */}

        <View style={styles.addSection}>

          <Text style={styles.formTitle}>
            Add a new piece
          </Text>

          <TextInput
            value={itemName}
            onChangeText={setItemName}
            placeholder="e.g. Black T-shirt"
            placeholderTextColor="#85877F"
            style={styles.input}
            onSubmitEditing={addClothing}
            returnKeyType="done"
          />

          <Text style={styles.categoryHeading}>
            SELECT CATEGORY
          </Text>

          <View style={styles.categoryOptions}>
            {categories.map(category => (
              <Pressable
                key={category}
                onPress={() => setSelectedCategory(category)}
                style={[
                  styles.categoryChip,
                  selectedCategory === category &&
                    styles.selectedCategoryChip,
                ]}
              >
                <Text
                  style={[
                    styles.categoryText,
                    selectedCategory === category &&
                      styles.selectedCategoryText,
                  ]}
                >
                  {category}
                </Text>
              </Pressable>
            ))}
          </View>

          <Pressable
            onPress={addClothing}
            style={styles.addButton}
          >
            <Text style={styles.addButtonText}>
              + Add Clothing
            </Text>
          </Pressable>

        </View>

        {/* COLLECTION HEADER */}

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            Your collection
          </Text>

          <Text style={styles.sectionSubtitle}>
            {clothingCount === 0
              ? 'JUST GETTING STARTED'
              : `${clothingCount} PIECES IN YOUR WARDROBE`}
          </Text>
        </View>

        {/* CATEGORY FILTERS */}

        {clothingItems.length > 0 && (
          <View style={styles.filterOptions}>
            {['All', ...categories].map(category => (
              <Pressable
                key={category}
                onPress={() => setActiveFilter(category)}
                style={[
                  styles.filterChip,
                  activeFilter === category &&
                    styles.activeFilterChip,
                ]}
              >
                <Text
                  style={[
                    styles.filterText,
                    activeFilter === category &&
                      styles.activeFilterText,
                  ]}
                >
                  {category}
                </Text>
              </Pressable>
            ))}
          </View>
        )}

        {/* CLOTHING COLLECTION */}

        {clothingItems.length === 0 ? (

          <View style={styles.emptyCard}>
            <Text style={styles.emptySymbol}>＋</Text>

            <Text style={styles.emptyTitle}>
              Nothing here. Yet.
            </Text>

            <Text style={styles.emptyDescription}>
              Add your first piece and start building a wardrobe
              that feels like you.
            </Text>
          </View>

        ) : filteredItems.length === 0 ? (

          <View style={styles.emptyCard}>
            <Text style={styles.emptySymbol}>⌕</Text>

            <Text style={styles.emptyTitle}>
              No pieces found.
            </Text>

            <Text style={styles.emptyDescription}>
              You haven't added anything in this category yet.
            </Text>
          </View>

        ) : (

          <View style={styles.collectionList}>

            {filteredItems.map(item => (

              <View
                key={item.id}
                style={styles.clothingCard}
              >

                <View style={styles.clothingImagePlaceholder}>
                  <Text style={styles.clothingInitial}>
                    {item.name.charAt(0).toUpperCase()}
                  </Text>
                </View>

                <View style={styles.clothingInfo}>

                  <Text style={styles.clothingCategory}>
                    {item.category.toUpperCase()}
                  </Text>

                  <Text style={styles.clothingName}>
                    {item.name}
                  </Text>

                  <Text style={styles.clothingDescription}>
                    Added to your collection
                  </Text>

                </View>

                <Pressable
                  onPress={() => deleteClothing(item.id)}
                  style={styles.removeButton}
                >
                  <Text style={styles.removeText}>×</Text>
                </Pressable>

              </View>

            ))}

          </View>

        )}

      </ScrollView>

      {/* FIXED BOTTOM NAVIGATION */}

      <View style={styles.bottomBar}>
        <Text style={styles.activeTab}>⌂ Home</Text>
        <Text style={styles.tab}>▦ Wardrobe</Text>
        <Text style={styles.tab}>✳ Outfits</Text>
        <Text style={styles.tab}>○ Profile</Text>
      </View>

    </SafeAreaView>
  );
}

// STYLES

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F6F3ED',
    paddingHorizontal: 24,
    paddingTop: 12,
  },

  scrollContent: {
    paddingBottom: 28,
  },

  // HEADER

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

  // INTRODUCTION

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

  // STATISTICS

  statsCard: {
    backgroundColor: '#E4E7DB',
    borderRadius: 18,
    padding: 22,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 28,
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

  // ADD CLOTHING FORM

  addSection: {
    gap: 14,
    marginBottom: 32,
  },

  formTitle: {
    fontSize: 19,
    fontWeight: '600',
    color: '#252923',
  },

  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DDDCD4',
    borderRadius: 12,
    padding: 15,
    color: '#252923',
    fontSize: 14,
  },

  categoryHeading: {
    fontSize: 9,
    letterSpacing: 1.5,
    fontWeight: '600',
    color: '#797C70',
  },

  categoryOptions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },

  categoryChip: {
    paddingVertical: 9,
    paddingHorizontal: 14,
    borderRadius: 20,
    backgroundColor: '#EFEBE2',
    borderWidth: 1,
    borderColor: '#DDDCD4',
  },

  selectedCategoryChip: {
    backgroundColor: '#737D61',
    borderColor: '#737D61',
  },

  categoryText: {
    fontSize: 11,
    color: '#55594F',
  },

  selectedCategoryText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },

  addButton: {
    backgroundColor: '#737D61',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },

  addButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 13,
  },

  // COLLECTION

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

  // FILTERS

  filterOptions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 18,
  },

  filterChip: {
    paddingVertical: 8,
    paddingHorizontal: 13,
    borderRadius: 20,
    backgroundColor: '#EFEBE2',
  },

  activeFilterChip: {
    backgroundColor: '#252923',
  },

  filterText: {
    fontSize: 11,
    color: '#55594F',
  },

  activeFilterText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },

  // EMPTY COLLECTION

  emptyCard: {
    minHeight: 170,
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

  // CLOTHING CARDS

  collectionList: {
    gap: 14,
    paddingBottom: 20,
  },

  clothingCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    borderWidth: 1,
    borderColor: '#EAE7DF',
  },

  clothingImagePlaceholder: {
    width: 75,
    height: 85,
    backgroundColor: '#E4E7DB',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },

  clothingInitial: {
    fontSize: 30,
    fontWeight: '600',
    color: '#737D61',
  },

  clothingInfo: {
    flex: 1,
    gap: 5,
  },

  clothingCategory: {
    fontSize: 9,
    letterSpacing: 1.5,
    color: '#85877F',
    fontWeight: '600',
  },

  clothingName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#252923',
  },

  clothingDescription: {
    fontSize: 11,
    color: '#85877F',
  },

  removeButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#F6F3ED',
    justifyContent: 'center',
    alignItems: 'center',
  },

  removeText: {
    fontSize: 21,
    color: '#A34D42',
  },

  // BOTTOM NAVIGATION

  bottomBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 18,
    paddingBottom: 12,
    borderTopWidth: 1,
    borderTopColor: '#E5E0D7',
    backgroundColor: '#F6F3ED',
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
