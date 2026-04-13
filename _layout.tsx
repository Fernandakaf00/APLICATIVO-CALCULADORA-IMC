import { useState } from "react";
import {
  ImageBackground,
  Keyboard,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";

export default function Index() {
  const [nome, setNome] = useState("");
  const [peso, setPeso] = useState("");
  const [altura, setAltura] = useState("");
  const [resultado, setResultado] = useState("");

  function calcular() {
    const p = parseFloat(peso.replace(",", "."));
    const a = parseFloat(altura.replace(",", "."));
    
    if (isNaN(p) || isNaN(a)) {
      setResultado("Por favor, digite números válidos.");
      return;
    }

    const imc = p / (a * a);
    
   
    let classificacao = "";
    if (imc < 18.5) classificacao = "Você está abaixo do peso, BORA COMERRRRRRRR.";
    else if (imc < 25) classificacao = "Seu peso está normal. E ISSSOOOO AI !";
    else if (imc < 30) classificacao = "Você está com sobrepeso E DEU RUIMMMMM.";
    else classificacao = "Você está na faixa de obesidade NUUUU ZE, BORA EMAGRECER.";

    
    const saudacao = nome ? nome + ", " : "";
    setResultado(saudacao + "seu IMC é " + imc.toFixed(2) + ". " + classificacao);
    
    Keyboard.dismiss();
  }

  return (
    <ImageBackground
      source={{ uri: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1000" }}
      style={styles.fundo}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        <Text style={styles.titulo}>Calculadora de IMC</Text>

        <TextInput style={styles.input} placeholder="Digite seu nome" onChangeText={setNome} value={nome} />
        <TextInput style={styles.input} placeholder="Peso (ex: 70.0)" keyboardType="numeric" onChangeText={setPeso} value={peso} />
        <TextInput style={styles.input} placeholder="Altura (ex: 1.70)" keyboardType="numeric" onChangeText={setAltura} value={altura} />

        <TouchableOpacity style={styles.botao} onPress={calcular}>
          <Text style={styles.textoBotao}>Calcular</Text>
        </TouchableOpacity>

       
        <Text style={styles.resultado}>{resultado}</Text>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  fundo: { flex: 1, width: "100%", height: "100%" },
  overlay: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "rgba(7, 10, 10, 0.55)", padding: 20 },
  titulo: { fontSize: 28, color: "white", marginBottom: 20, fontWeight: "bold" },
  input: { width: "50%", backgroundColor: "white", padding: 15, marginBottom: 10, borderRadius: 10 },
  botao: { backgroundColor: "#084352", padding: 15, borderRadius: 10, width: "50%", alignItems: "center" },
  textoBotao: { color: "white", fontWeight: "bold", fontSize: 18 },
  resultado: { marginTop: 20, fontSize: 18, color: "white", textAlign: "center", fontWeight: "bold" }
});