import React, { useState } from 'react';
import { View, TextInput, Button, ActivityIndicator, Alert, Text } from 'react-native';
import { ViaCEPResponse } from '../../types/cep';
import { buscarEndereco } from '../../services/api';
import AddressInfo from '../../components/AddressInfo';
import styles from './styles';

const Home: React.FC = () => {
  const [cep, setCep] = useState('');
  const [loading, setLoading] = useState(false);
  const [address, setAddress] = useState<ViaCEPResponse | null>(null);

  const handleChange = (text: string) => {
    const digits = text.replace(/\D/g, '');
    setCep(digits.slice(0, 8));
  };

  const handleSearch = async () => {
    if (cep.length !== 8) {
      Alert.alert('CEP inválido', 'Digite 8 dígitos numéricos do CEP.');
      return;
    }

    setLoading(true);
    setAddress(null);
    try {
      const data = await buscarEndereco(cep);
      setAddress(data);
    } catch (error) {
      Alert.alert('Erro', 'CEP não encontrado ou erro de rede.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Consulta de CEP</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={cep}
        onChangeText={handleChange}
        placeholder="Digite o CEP (8 dígitos)"
        maxLength={8}
        editable={!loading}
      />

      <View style={styles.buttonContainer}>
        <Button title="Buscar" onPress={handleSearch} disabled={loading || cep.length < 8} />
      </View>

      {loading && <ActivityIndicator size="large" style={styles.loading} />}

      <AddressInfo address={address} />
    </View>
  );
};

export default Home;
