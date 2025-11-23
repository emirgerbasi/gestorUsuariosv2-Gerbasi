import { StyleSheet, Text, View } from "react-native";

const Header = () => (
	<View style={styles.headerContainer}>
		<Text style={styles.header}>Gestor de Usuarios de Prueba - Emir Gerbasi</Text>
	</View>
);

const styles = StyleSheet.create({
	headerContainer: {
		paddingVertical: 24,
		paddingHorizontal: 16,
		backgroundColor: "#fff",
		borderBottomWidth: 1,
		borderBottomColor: "#e0e0e0",
	},
	header: {
		fontSize: 22,
		fontWeight: "bold",
		color: "#4c2882",
		textAlign: "center",
		textShadowColor: "pink",
		textShadowOffset: { width: 1, height: 1 },
		textShadowRadius: 2,
	},
});

export default Header;
