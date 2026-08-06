import React from 'react';
import { View, Text } from 'react-native';
import { ViaCEPResponse } from '../../types/cep';
import styles from './styles';

interface Props {
  address: ViaCEPResponse | null;
}

const AddressInfo: React.FC<Props> = ({ address }) => {
  if (!address) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Endereço</Text>
      <View style={styles.row}>
        <Text style={styles.label}>Rua: </Text>
        <Text style={styles.value}>{address.logradouro || '-'}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Bairro: </Text>
        <Text style={styles.value}>{address.bairro || '-'}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Cidade: </Text>
        <Text style={styles.value}>{address.localidade || '-'}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>UF: </Text>
        <Text style={styles.value}>{address.uf || '-'}</Text>
      </View>
    </View>
  );
};

export default AddressInfo;
