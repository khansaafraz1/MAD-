import { StyleSheet } from 'react-native';

export default StyleSheet.create({
 
  container: {
    flex: 1,
    padding: 20,
  },
  
  
  lightContainer: {
    backgroundColor: '#f5f5f5',
  },
  
  
  darkContainer: {
    backgroundColor: '#333',
  },
  
  
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 30,
    textAlign: 'center',
  },
  
  lightTitle: {
    color: '#333',
  },
  
  darkTitle: {
    color: '#fff',
  },
  
  button: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 10,
    marginVertical: 10,
    alignItems: 'center',
    width: '100%',
  },
  
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
  
 
  input: {
    backgroundColor: 'white',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    marginVertical: 10,
    fontSize: 16,
    width: '100%',
  },
  
 
  card: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 15,
    marginVertical: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  
  
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 10,
  },
  
  icon: {
    marginRight: 10,
  },
  
 
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignSelf: 'center',
    marginBottom: 20,
  },
 
title: {
  fontSize: 28,
  fontWeight: 'bold',
  marginBottom: 30,
  textAlign: 'center',
 
},
});