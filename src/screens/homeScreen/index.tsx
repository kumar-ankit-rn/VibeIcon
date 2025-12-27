import React, { useCallback, useState } from 'react';
import {
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
  NativeModules,
  Platform,
  Alert,
  View,
} from 'react-native';

const { AppIconManager } = NativeModules;

const ICONS = [
  {
    id: '1',
         iconKey: 'default',
    image: require('../../assets/images/newFileIcon.png'),
   
  },
  {
    id: '2',
    iconKey: 'Festival',
    image: require('../../assets/images/rocket.png'),
  },
  {
    id: '3',
    iconKey: 'Dark',
    image: require('../../assets/images/cuppon.png'),
  },
];

const HomeScreen = () => {
  const [selectedIcon, setSelectedIcon] = useState<String>('');

  // Change app icon
  const changeAppIcon = useCallback(async (iconKey: String) => {
    if (!AppIconManager) {
      console.warn('AppIconManager native module not linked');
      return;
    }

    try {
      if (Platform.OS === 'ios') {
        AppIconManager.changeIcon(
          iconKey === 'default' ? null : iconKey
        );
      } else {
        AppIconManager.changeIcon(iconKey);
      }
      setSelectedIcon(iconKey);
    } catch (error) {
      console.log('Icon change error:', error);
      Alert.alert('Error', 'Failed to change app icon');
    }
  }, []);

  const renderItem = ({ item }:any) => {
    const isSelected = selectedIcon === item.iconKey;

    return (
      <TouchableOpacity
        style={[
          styles.iconBox,
          isSelected && styles.selectedBox,
        ]}
        activeOpacity={0.7}
        onPress={() => changeAppIcon(item.iconKey)}
      >
        <Image source={item.image} style={styles.image} />

        {isSelected && <View style={styles.checkBadge} />}
      </TouchableOpacity>
    );
  };

  return (
    <FlatList
      data={ICONS}
      numColumns={3}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.container}
      renderItem={renderItem}
    />
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  iconBox: {
    margin: 10,
    width: 90,
    height: 90,
    borderRadius: 12,
    elevation: 4,
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedBox: {
    borderColor: '#4CAF50', // green highlight
  },
  image: {
    width: '100%',
    height: '100%',
    borderRadius: 12,
  },
  checkBadge: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#4CAF50',
  },
});
