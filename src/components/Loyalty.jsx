import React, { useState } from 'react';
import { View, StyleSheet, Text, ScrollView, Alert } from 'react-native';
import { Portal, Dialog, Button, FAB } from 'react-native-paper';
import ChatView from "./ChatView";

// --- Constants ---
const VISITS_FOR_FREE_SERVICE = 10;
const AVAILABLE_SERVICES = [
    'Oil Change & Filter',
    'Tire Rotation',
    'Brake Inspection',
    'Battery Check'
];

// --- Sub-Components ---
const Header = () => (
    <View style={styles.topBar}>
        <Text style={styles.headerTxt}>AutoCare Service Tracker</Text>
    </View>
);

const LoyaltyStatus = ({ count }) => (
    <View style={styles.statusBox}>
        <Text style={styles.bold}>Maintenance Loyalty</Text>
        <Text>Completed Visits: {count} / {VISITS_FOR_FREE_SERVICE}</Text>
        <Text style={styles.small}>Next oil change is free after {VISITS_FOR_FREE_SERVICE} visits.</Text>
    </View>
);

const ServicesList = () => (
    <View>
        <Text style={styles.section}>Available Services:</Text>
        {AVAILABLE_SERVICES.map((service, index) => (
            <Text key={index} style={styles.listItem}>• {service}</Text>
        ))}
    </View>
);

// --- Main App Component ---
export default function App() {
    const [isDialogVisible, setIsDialogVisible] = useState(false);
    const [serviceCount, setServiceCount] = useState(0);

    const toggleDialog = () => setIsDialogVisible(!isDialogVisible);

    const handleRecordService = () => {
        if (serviceCount >= VISITS_FOR_FREE_SERVICE - 1) {
            Alert.alert("Promotion Applied!", "10th Service Promo Applied: $0.00");
            setServiceCount(0);
        } else {
            setServiceCount(prevCount => prevCount + 1);
        }
        setIsDialogVisible(false);
    };

    return (
        <View style={styles.window}>
            <Header />

            <ScrollView style={styles.mainBody}>
                <LoyaltyStatus count={serviceCount} />
                <ServicesList />
            </ScrollView>

            <Portal>
                <Dialog visible={isDialogVisible} onDismiss={toggleDialog}>
                    <Dialog.Title>Service Assistant</Dialog.Title>
                    <Dialog.Content>
                        <ChatView /> 
                    </Dialog.Content>
                    <Dialog.Actions>
                        <Button onPress={toggleDialog}>Exit</Button>
                        <Button onPress={handleRecordService}>Book Service</Button>
                    </Dialog.Actions>
                </Dialog>
            </Portal>

            <FAB
                style={styles.floatingBtn}
                icon="wrench"
                onPress={toggleDialog}
            />
        </View>
    );
}

// --- Styles ---
const styles = StyleSheet.create({
    window: { 
        flex: 1, 
        backgroundColor: '#f0f2f5' 
    },
    topBar: { 
        padding: 15, 
        backgroundColor: '#2c3e50' 
    },
    headerTxt: { 
        color: 'white', 
        fontSize: 18, 
        fontWeight: '600' 
    },
    mainBody: { 
        padding: 20 
    },
    statusBox: { 
        padding: 20, 
        backgroundColor: 'white', 
        borderWidth: 1, 
        borderColor: '#ccc',
        borderRadius: 8,
        elevation: 2, // Added slight shadow for Android
        shadowColor: '#000', // Added slight shadow for iOS
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
    },
    bold: { 
        fontWeight: 'bold', 
        fontSize: 16, 
        marginBottom: 5 
    },
    small: { 
        fontSize: 12, 
        color: '#666', 
        marginTop: 10 
    },
    section: { 
        fontWeight: 'bold', 
        marginTop: 25, 
        marginBottom: 10,
        fontSize: 16
    },
    listItem: {
        fontSize: 14,
        marginBottom: 4,
        color: '#333'
    },
    floatingBtn: { 
        position: 'absolute', 
        margin: 16, 
        right: 0, 
        bottom: 0, 
        backgroundColor: '#2980b9' 
    }
});