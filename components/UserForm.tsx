import React from "react";
import { Alert, Button, StyleSheet, Text, TextInput, View } from "react-native";

interface UserFormProps {
	name: string;
	job: string;
	onNameChange: (text: string) => void;
	onJobChange: (text: string) => void;
	onSubmit: () => void;
	isLoading: boolean;
}

const UserForm = ({
	name,
	job,
	onNameChange,
	onJobChange,
	onSubmit,
	isLoading,
}: UserFormProps) => {
	const handleSubmit = () => {
		if (!name.trim() || !job.trim()) {
			Alert.alert("Error", "Se debe completar nombre y puesto");
			return;
		}
		onSubmit();
	};

	return (
		<View style={styles.form}>
			<Text style={styles.formTitle}>Ingresa un nuevo usuario:</Text>
			<TextInput
				style={styles.input}
				placeholder="Nombre"
				value={name}
				onChangeText={onNameChange}
			/>
			<TextInput
				style={styles.input}
				placeholder="Puesto"
				value={job}
				onChangeText={onJobChange}
			/>
			<Button
				title={isLoading ? "Enviando..." : "Crear usuario"}
				onPress={handleSubmit}
				disabled={!name.trim() || !job.trim() || isLoading}
			/>
		</View>
	);
};

const styles = StyleSheet.create({
	form: { marginTop: 16 },
	formTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 8 },
	input: {
		borderWidth: 1,
		borderRadius: 4,
		padding: 8,
		marginBottom: 8,
	},
});

export default UserForm;

