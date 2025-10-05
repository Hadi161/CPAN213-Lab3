import React from 'react';
import { NavigationContainer } from '@react-navigation/native'; // import necessary navigation components
import { createNativeStackNavigator } from '@react-navigation/native-stack'; // import stack navigator
import { ContactProvider } from './src/utils/ContactContext'; // import contact context provider

// this part imports the screen components
import ContactListScreen from './src/screens/ContactList/ContactListScreen'; 
import ContactDetailsScreen from './src/screens/ContactDetails/ContactDetailsScreen';
import AddContactScreen from './src/screens/AddContact/AddContactScreen';

const Stack = createNativeStackNavigator();
export default function App() { // main App component
  return (
    <ContactProvider> 
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen 
            name="Contacts" 
            component={ContactListScreen} 
            options={{ title: 'My Contacts' }} 
          />
          <Stack.Screen 
            name="ContactDetails" 
            component={ContactDetailsScreen} 
            options={{ title: 'Contact Details' }} 
          />
          <Stack.Screen 
            name="AddContact" 
            component={AddContactScreen} 
            options={{ title: 'Add / Edit Contact' }} 
          />
        </Stack.Navigator>
      </NavigationContainer>
    </ContactProvider>
  );
}
