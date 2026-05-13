import React, {useState} from 'react';

import {
  Text,
  View,
  StyleSheet,
  Button
} from 'react-native';

import Spinner from 'react-native-loading-spinner-overlay';

const App = () => {
  const [loading, setLoading] = useState(false);

  const startLoading = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 3000);
  };

  return (
    <View style={styles.container}>
      <Spinner
        //visibility of Overlay Loading Spinner
        visible={loading}
        //Text with the Spinner
        textContent={'Loading...'}
        //Text style of the Spinner Text
        textStyle={styles.spinnerTextStyle}
      />
      <Text style={{textAlign: 'center', fontSize: 20}}>
        Spinner Overlay Example
      </Text>
      <Button
        title="Start Loading"
        onPress={startLoading}>
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    textAlign: 'center',
    paddingTop: 30,
    backgroundColor: '#ecf0f1',
    padding: 8,
  },
  spinnerTextStyle: {
    color: '#FFF',
  },
});

export default App;