# ShopIt - Shopping List Application

## Overview

ShopIt is a mobile shopping list application developed using React Native, Expo, TypeScript and Redux Toolkit. The application allows users to create, edit, delete and manage shopping items while keeping track of purchased items.

The application uses AsyncStorage to persist shopping list data locally, ensuring that items remain available even after the application is closed and reopened.

## APK Download

Download and install the Android application using the link below:

[Download APK](INSERT_GOOGLE_DRIVE_LINK_HERE)

## Features

- Add shopping items with a name and quantity.
- Edit existing shopping item details.
- Delete shopping items with a confirmation dialog.
- Mark and unmark items as purchased.
- View completed items on a dedicated Purchased Items page.
- Prevent duplicate items when adding new items.
- Validate item names and quantities.
- Display success alerts and error messages.
- Save and restore shopping items using AsyncStorage.
- Display an empty state when no shopping items are available.
- Navigate between Home, Purchased and Settings pages.
- Highlight the currently active navigation page.
- Provide a settings page with a placeholder for future dark mode functionality.

## Technologies Used

 Technology | Purpose |

 React Native | Mobile application development |

 Expo | Application development and building |

 TypeScript | Type safety and code reliability |

 Redux Toolkit | Centralised state management |

 React Redux | Connecting React components to the Redux store |

 AsyncStorage | Local data persistence |

 Expo Router | Navigation between application screens |

 Lucide React Native | Application icons |

 Jest | Redux integration testing |

 Git and GitHub | Version control and source code management |

## Application Screens

### Home Page

Displays all shopping items, including their names, quantities and purchase status. Users can add, edit, delete and mark items as purchased.

### Purchased Items Page

Displays only items that have been marked as purchased. Users can unmark purchased items or delete them from the shopping list.

### Settings Page

Displays application preferences, including a disabled dark mode switch as a placeholder for future development.

## Components and Their Functions

| Component | Function |

 Header | Displays the application name and provides a button for adding shopping items. |

 AddItem | Provides input fields for entering and validating new shopping items. |

 ShoppingList | Retrieves and displays shopping items from the Redux store using FlatList. |

 ShoppingItems | Displays individual shopping items and provides purchase, edit and delete controls. |

 EditItemForm | Allows users to update the name and quantity of an existing item. |

 BottomNavigation | Handles navigation between application screens and highlights the active page. |

 EmptyShoppingState | Displays an illustration and message when the shopping list is empty. |


## Redux State Management

Redux Toolkit is used to manage the shopping list state centrally. The Redux store allows different application components and screens to access and update the same shopping list data.

The shopping slice contains the following actions and reducers:

 Action | Function |

 addItem | Adds a new item to the shopping list. |

 editItem | Updates the name and quantity of an existing item. |

 deleteItem | Removes an item from the shopping list. |

 checkPurchased | Changes the purchase status of an item. |

 savedItems | Restores previously saved shopping items into the Redux store. |

The application uses useDispatch to dispatch Redux actions and useSelector to retrieve shopping items from the Redux store.

## Data Persistence

AsyncStorage is used to store shopping items locally on the user's device.

When the shopping list changes, the updated Redux state is saved to AsyncStorage. When the application is reopened, the saved items are retrieved and restored into the Redux store.

Error handling is implemented to notify users when shopping items cannot be loaded or saved successfully.

The application does not require an account or an external database because shopping list data is stored locally.

## Developer Installation and Setup

### Prerequisites

Ensure that the following tools are installed:

- Node.js
- npm
- Git
- Visual Studio Code (recommended)
- Expo Go or a compatible Android emulator for mobile testing

### 1. Clone the Repository

```bash
git clone https://github.com/Karabo-Merinah/Shopping-List-Application.git
```

### 2. Navigate to the Project Directory

```bash
cd Shopping-List-Application
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Application

```bash
npx expo start
```

### 5. Run the Application

Run on Android:

```bash
npm run android
```

Run on iOS using a compatible environment:

```bash
npm run ios
```

Run in a web browser:

```bash
npm run web
```

Alternatively, scan the QR code displayed in the terminal using a compatible Expo Go application.

## User Guide

### Adding a Shopping Item

1. Open the application.
2. Tap the shopping cart button on the Home page.
3. Enter the item name.
4. Enter the required quantity.
5. Tap the Add Item button.
6. The item will appear on the shopping list.

### Editing a Shopping Item

1. Locate the item on the Home page.
2. Tap the pencil icon.
3. Update the item name or quantity.
4. Save the changes.

### Deleting a Shopping Item

1. Locate the item you want to remove.
2. Tap the delete icon.
3. Confirm the deletion.

### Marking an Item as Purchased

1. Locate the shopping item.
2. Tap the checkbox next to the item.
3. The item will be marked as purchased.
4. Navigate to the Purchased page to view completed items.

### Unmarking a Purchased Item

1. Navigate to the Purchased page or locate the item on the Home page.
2. Tap the checked checkbox.
3. The item will return to its unpurchased status.

### Viewing Saved Shopping Items

Shopping items are saved automatically. Users can close and reopen the application without manually saving their shopping list.

## Input Validation and Error Handling

The application includes validation and error handling to improve the user experience.

- Item names cannot be empty.
- Quantities must be positive whole numbers.
- Duplicate item names are prevented when adding new items.
- Users receive confirmation messages after successful add and edit operations.
- Users are asked to confirm before deleting an item.
- Storage errors are handled using alerts.

## Testing

Jest is used to conduct Redux integration tests to verify that Redux actions, reducers and the store work together correctly.

To run the tests:

```bash
npm test
```

### Test Results

| Test Case | Result |

 Add shopping item | Passed |

 Delete shopping item | Passed |

 Edit shopping item | Passed |

 Mark item as purchased | Passed |

 Unmark purchased item | Passed |

 Restore saved items | Passed |

### Test Summary

- Test suites: 1 passed, 1 total
- Tests: 6 passed, 6 total
- Pass rate: 100%

Manual application testing was also conducted to verify shopping item operations, navigation, input validation and data persistence.

## What I Have Learnt

Through developing this application, I gained practical experience in:


- Creating Redux actions, reducers and stores.
- Using useSelector and useDispatch to manage application data.
- Implementing local data persistence using AsyncStorage.
- Restoring saved data when an application is reopened.
- Creating reusable React Native components.
- Implementing navigation using Expo Router.
- Using FlatList to display dynamic shopping items.
- Implementing forms, input validation and error handling.
- Creating modal interfaces for adding and editing items.
- Writing and running Redux integration tests using Jest.
- Identifying and resolving testing configuration errors.
- Managing application source code using Git and GitHub.

## Future Improvements

- Implement functional dark mode.
- Add shopping item categories.
- Add search and filtering functionality.
- Allow users to create multiple shopping lists.
- Improve application accessibility.
- Implement cloud backup and synchronisation.

## Conclusion

ShopIt demonstrates the practical implementation of Redux state management, local data persistence, reusable components and integration testing in a React Native application.

The application provides a simple and user-friendly solution for managing shopping items and tracking purchased products.
