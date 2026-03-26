import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Switch, ScrollView, Alert, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { AntDesign } from '@expo/vector-icons';
import { Ionicons } from '@expo/vector-icons';
import axios from 'axios';

const AddNewEmployee = () => {
    const navigation = useNavigation();
    const [employeeId, setEmployeeId] = useState('');
    const [employeeName, setEmployeeName] = useState('');
    const [role, setRole] = useState('employee'); // Added role state
    const [designation, setDesignation] = useState('');
    const [salary, setSalary] = useState('');
    const [joinDate, setJoinDate] = useState('');
    const [birthDay, setBirthDay] = useState('');
    const [activeEmployee, setActiveEmployee] = useState(true);
    const [number, setNumber] = useState('');
    const [address, setAddress] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async () => {
        if (!employeeId || !employeeName || !designation || !salary || !joinDate || !birthDay || !number || !address) {
            Alert.alert('Error', 'Please fill out all fields.');
            return;
        }
        setLoading(true);
        try {
            const newUser = {
                employeeId,
                employeeName,
                role, // Send role to backend
                designation,
                salary,
                joinDate,
                birthDay,
                activeEmployee,
                number,
                address,
            };
            const response = await axios.post('http://192.168.0.57:8080/saveEmployee', newUser);

            console.log(response);
            clearFormFields();
            Alert.alert("User Created", `${role.charAt(0).toUpperCase() + role.slice(1)} account has been created.`);
            navigation.goBack();
        } catch (error) {
            console.error('Failed to add user', error);
            Alert.alert('Error', 'Failed to add user. Please try again later.');
        } finally {
            setLoading(false);
        }
    };

    const clearFormFields = () => {
        setEmployeeId('');
        setEmployeeName('');
        setRole('employee');
        setDesignation('');
        setSalary('');
        setJoinDate('');
        setBirthDay('');
        setActiveEmployee(true);
        setNumber('');
        setAddress('');
    };

    return (
        <ScrollView className="overflow-y-auto h-[100vh]">
            <View style={styles.header} className="bg-gray-700 px-5">
                <Ionicons onPress={() => navigation.goBack()} name="arrow-back-circle-outline" size={34} color="white" />
                <Text style={styles.headerText} className="text-white">
                    <AntDesign name="adduser" size={24} color="white" /> Create User
                </Text>
            </View>
            <ScrollView className="px-5 bg-white h-auto pb-10 -mt-2">
                <Text style={styles.label}>Select Role :</Text>
                <View style={styles.roleContainer}>
                    <TouchableOpacity 
                        style={[styles.roleButton, role === 'employee' && styles.roleButtonActive]} 
                        onPress={() => setRole('employee')}
                    >
                        <Text style={[styles.roleButtonText, role === 'employee' && styles.roleButtonActiveText]}>Employee</Text>
                    </TouchableOpacity>
                    <TouchableOpacity 
                        style={[styles.roleButton, role === 'manager' && styles.roleButtonActive]} 
                        onPress={() => setRole('manager')}
                    >
                        <Text style={[styles.roleButtonText, role === 'manager' && styles.roleButtonActiveText]}>Manager</Text>
                    </TouchableOpacity>
                </View>

                <Text style={styles.label}>ID :</Text>
                <TextInput
                    style={styles.input}
                    value={employeeId}
                    onChangeText={setEmployeeId}
                    keyboardType="numeric"
                    placeholder="Enter ID"
                />
                <Text style={styles.label}>Full Name :</Text>
                <TextInput
                    style={styles.input}
                    value={employeeName}
                    onChangeText={setEmployeeName}
                    placeholder="Enter Full Name"
                />
                <Text style={styles.label}>Designation :</Text>
                <TextInput
                    style={styles.input}
                    value={designation}
                    onChangeText={setDesignation}
                    placeholder="e.g. Software Engineer"
                />
                <Text style={styles.label}>Salary :</Text>
                <TextInput
                    style={styles.input}
                    value={salary}
                    onChangeText={setSalary}
                    keyboardType="numeric"
                    placeholder="Enter Monthly Salary"
                />
                <Text style={styles.label}>Join Date (YYYY-MM-DD) :</Text>
                <TextInput
                    style={styles.input}
                    value={joinDate}
                    onChangeText={setJoinDate}
                    placeholder="2024-01-01"
                />
                <Text style={styles.label}>Date of Birth (YYYY-MM-DD) :</Text>
                <TextInput
                    style={styles.input}
                    value={birthDay}
                    onChangeText={setBirthDay}
                    placeholder="1995-01-01"
                />
                <Text style={styles.label}>Phone Number :</Text>
                <TextInput
                    style={styles.input}
                    value={number}
                    onChangeText={setNumber}
                    keyboardType="phone-pad"
                    placeholder="Enter Phone Number"
                />
                <Text style={styles.label}>Address :</Text>
                <TextInput
                    style={styles.input}
                    value={address}
                    onChangeText={setAddress}
                    placeholder="Enter Address"
                />
                <View className="flex-row space-x-4 justify-between pr-3 pb-1">
                    <Text style={styles.label}>Active Status :</Text>
                    <Switch
                        value={activeEmployee}
                        onValueChange={setActiveEmployee}
                        trackColor={{ true: '#3fc2896c', false: '#ccc' }}
                        thumbColor={activeEmployee ? '#3FC28A' : '#f4f3f4'}
                        style={{ transform: [{ scaleX: 1.5 }, { scaleY: 1.5 }] }}
                    />
                </View>
                {loading ? (
                    <View className="bg-gray-700 rounded-lg p-1 mt-3">
                        <ActivityIndicator size="large" color="#fff" />
                    </View>
                ) : (
                    <TouchableOpacity className="p-4 mt-3 rounded-lg bg-gray-700" onPress={handleSubmit}>
                        <Text className="text-center text-white text-[16px] font-medium">Create Account</Text>
                    </TouchableOpacity>
                )}
            </ScrollView>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 5,
        paddingTop: 35,
        paddingBottom: 10
    },
    headerText: {
        fontSize: 20,
        fontWeight: 'bold',
        marginLeft: 45,
    },
    label: {
        marginTop: 8,
        fontWeight: 'bold',
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 5,
        marginVertical: 5,
        borderRadius: 10,
        paddingHorizontal: 15,
        height: 45,
    },
    roleContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 10,
        marginBottom: 5,
    },
    roleButton: {
        flex: 1,
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 10,
        borderRadius: 10,
        alignItems: 'center',
        marginHorizontal: 5,
    },
    roleButtonActive: {
        backgroundColor: '#333',
        borderColor: '#333',
    },
    roleButtonText: {
        color: '#333',
        fontWeight: 'bold',
    },
    roleButtonActiveText: {
        color: '#fff',
    },
});

export default AddNewEmployee;

