import React from 'react'; // import React
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity } from 'react-native'; // import necessary components from react-native
import Icon from 'react-native-vector-icons/MaterialIcons'; 
import { useContacts } from '../../utils/ContactContext';
import { GlobalStyles, Colors, Spacing, Fonts } from '../../styles/globalStyles'; // import global styles

const ContactDetailsScreen = ({ route, navigation }) => { //  this screen shows details of a contact
  const { contactId } = route.params;
  const { contacts, deleteContact, toggleFavorite } = useContacts();

  const contact = contacts.find(c => c.id === contactId);

  if (!contact) {
    return (
      <View style={GlobalStyles.centered}>
        <Text>Contact not found</Text>
      </View>
    );
  }

  return (
    // this part of the code is responsible for rendering the contact details screen
    <ScrollView style={GlobalStyles.container} contentContainerStyle={styles.content}>   
      {/* Avatar */}
      <View style={styles.avatarContainer}>
        {contact.avatar ? (
          <Image source={{ uri: contact.avatar }} style={styles.avatar} />
        ) : (
          <View style={[styles.avatar, styles.avatarPlaceholder]}>
            <Text style={styles.avatarText}>
              {`${contact.firstName[0]}${contact.lastName[0]}`.toUpperCase()}
            </Text>
          </View>
        )}
        <TouchableOpacity
          style={styles.favoriteButton}
          onPress={() => toggleFavorite(contact.id)}
        >
          <Icon
            name={contact.favorite ? 'star' : 'star-border'}
            size={28}
            color={contact.favorite ? Colors.secondary : Colors.text.secondary}
          />
        </TouchableOpacity>
      </View>

      {/* Info */}
      <View style={styles.infoCard}>
        <Text style={styles.name}>{`${contact.firstName} ${contact.lastName}`}</Text>
        <Text style={styles.company}>{contact.company || 'No company'}</Text>
        <Text style={styles.phone}>{contact.phone}</Text>
        <Text style={styles.email}>{contact.email}</Text>
        <Text style={styles.notes}>{contact.notes || 'No notes available'}</Text>
      </View>

      {/* Actions */}
      <View style={styles.actionsContainer}>
        <TouchableOpacity
          style={styles.actionButton}
         onPress={() => navigation.navigate('AddContact', { contactId })}

        >
          <Icon name="edit" size={24} color={Colors.primary} />
          <Text style={styles.actionText}>Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => deleteContact(contact.id)}
        >
          <Icon name="delete" size={24} color={Colors.accent} />
          <Text style={styles.actionText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};
// styles for the ContactDetailsScreen component
const styles = StyleSheet.create({
  content: {
    alignItems: 'center',
    padding: Spacing.lg,
  },
  avatarContainer: {
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },
  avatarPlaceholder: {
    backgroundColor: Colors.primary,
    width: 120,
    height: 120,
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: Colors.text.light,
    fontSize: Fonts.large,
    fontWeight: 'bold',
  },
  favoriteButton: {
    marginTop: Spacing.sm,
  },
  infoCard: {
    ...GlobalStyles.card,
    width: '100%',
    alignItems: 'center',
  },
  name: {
    fontSize: Fonts.xlarge,
    fontWeight: 'bold',
    marginBottom: Spacing.sm,
    color: Colors.text.primary,
  },
  company: {
    fontSize: Fonts.medium,
    color: Colors.text.secondary,
    marginBottom: Spacing.sm,
  },
  phone: {
    fontSize: Fonts.medium,
    marginBottom: Spacing.sm,
  },
  email: {
    fontSize: Fonts.medium,
    marginBottom: Spacing.sm,
  },
  notes: {
    fontSize: Fonts.small,
    color: Colors.text.secondary,
    marginTop: Spacing.md,
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: Spacing.lg,
    width: '100%',
  },
  actionButton: {
    alignItems: 'center',
  },
  actionText: {
    fontSize: Fonts.small,
    marginTop: 4,
  },
});

export default ContactDetailsScreen;
