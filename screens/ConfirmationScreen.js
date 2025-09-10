import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function ConfirmationScreen({ route, navigation }) {
  const { student } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Confirmation</Text>

      <Text style={styles.info}>Student ID: <Text style={styles.bold}>{student.student_id}</Text></Text>
      <Text style={styles.info}>Full Name: <Text style={styles.bold}>{student.full_name}</Text></Text>
      <Text style={styles.info}>Course: <Text style={styles.bold}>{student.course}</Text></Text>
      <Text style={styles.info}>Year Level: <Text style={styles.bold}>{student.year_level}</Text></Text>

      <View style={styles.buttonContainer}>
        <Button title="BACK TO FORM" onPress={() => navigation.goBack()} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  info: {
    fontSize: 18,
    marginVertical: 5,
  },
  bold: {
    fontWeight: 'bold',
  },
  buttonContainer: {
    marginTop: 40, 
  
  },
});