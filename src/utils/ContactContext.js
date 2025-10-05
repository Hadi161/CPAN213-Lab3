import React, {createContext, useContext, useState, useEffect} from 'react'; // imprort necessary React components and hooks
import AsyncStorage from '@react-native-async-storage/async-storage'; // import AsyncStorage 
import {sampleContacts} from '../data/contactsData';
// Create Contact Context
const ContactContext = createContext();
export const useContacts = () => {
 const context = useContext(ContactContext);
 if (!context) {
 throw new Error('useContacts must be used within ContactProvider');
 }
 return context;
};

export const ContactProvider = ({children}) => {  // this part of the code provides contact data and functions to manage contacts
 const [contacts, setContacts] = useState([]);
 const [loading, setLoading] = useState(true);
 // Load contacts from storage on app start
 useEffect(() => {
 loadContacts();
 }, []);
 const loadContacts = async () => {
 try {
 const stored = await AsyncStorage.getItem('contacts');
 if (stored) {
 setContacts(JSON.parse(stored));
 } else {
 // Initialize with sample data
 setContacts(sampleContacts);
 await AsyncStorage.setItem('contacts', JSON.stringify(sampleContacts));
 }
 } catch (error) {
 console.error('Failed to load contacts:', error);
 setContacts(sampleContacts); // Fallback to sample data
 } finally {
 setLoading(false);
 }
 };
 const saveContacts = async (newContacts) => { // Save contacts to AsyncStorage
 try {
 await AsyncStorage.setItem('contacts', JSON.stringify(newContacts));
 } catch (error) {
 console.error('Failed to save contacts:', error);
 }
 };
 const addContact = async (contactData) => {
 const newContact = {
 ...contactData,
 id: Date.now().toString(),
 createdAt: new Date().toISOString(),
 favorite: false,
 };

 const updatedContacts = [...contacts, newContact]; // this part adds a new contact
 setContacts(updatedContacts);
 await saveContacts(updatedContacts);
 return newContact;
 };
 const updateContact = async (contactId, contactData) => {
 const updatedContacts = contacts.map(contact =>
 contact.id === contactId
 ? {...contact, ...contactData}
 : contact
 );

 setContacts(updatedContacts);
 await saveContacts(updatedContacts);
 };
 const deleteContact = async (contactId) => {
 const updatedContacts = contacts.filter(contact => contact.id !== contactId);
 setContacts(updatedContacts);
 await saveContacts(updatedContacts);
 };
 const toggleFavorite = async (contactId) => { // toogle favorite status of a contact
 const updatedContacts = contacts.map(contact =>
 contact.id === contactId
 ? {...contact, favorite: !contact.favorite}
 : contact
 );

 setContacts(updatedContacts);  // this part updates the contact list state
 await saveContacts(updatedContacts); 
 };
 // thid part provides the context value to child components
 const value = {
 contacts, 
 loading,
 addContact,
 updateContact,
 deleteContact,
 toggleFavorite,
 refreshContacts: loadContacts,
 };
 return (
 <ContactContext.Provider value={value}>
 {children}
 </ContactContext.Provider>
 );
};