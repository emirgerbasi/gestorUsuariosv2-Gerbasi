import React from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";

interface User {
	id: number;
	email: string;
	first_name: string;
	last_name: string;
	avatar: string;
}

interface UserListProps {
	users: User[];
	isLoading: boolean;
}

const UserList = ({ users, isLoading }: UserListProps) => {
	if (isLoading && users.length === 0) {
		return null;
	}

	return (
		<FlatList
			data={users}
			keyExtractor={(item) => item.id.toString()}
			renderItem={({ item }) => (
				<View style={styles.card}>
					<Text style={styles.name}>
						{item.first_name} {item.last_name}
					</Text>
					{item.email && <Text style={styles.email}>{item.email}</Text>}
				</View>
			)}
			ListEmptyComponent={
				!isLoading &&
				((
				<Text style={styles.empty}>
					Aún no hay usuarios
				</Text>
				) as any)
			}
		/>
	);
};

const styles = StyleSheet.create({
	card: {
		padding: 8,
		marginBottom: 8,
		borderWidth: 1,
		borderRadius: 4,
	},
	name: { fontWeight: "bold", marginBottom: 4, color: "#36013F"},
	email: { color: "#36013F"},
	empty: { textAlign: "center", marginTop: 16, fontStyle: "italic" },
});

export default UserList;

