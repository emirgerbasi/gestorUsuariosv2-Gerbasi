import UserForm from "@/components/UserForm";
import UserList from "@/components/UserList";
import { clearSuccessMessage, createUser, fetchUsers } from "@/reducers/users/usersSlice";
import React, { useEffect, useState } from "react";
import {
	ActivityIndicator,
	Button,
	StyleSheet,
	Text,
	View,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";

const HomeScreen = () => {
	const dispatch = useDispatch<any>();
	const { items, status, currentPage, totalPages, successMessage } = useSelector(
		(state: any) => state.users
	);

	const [name, setName] = useState("");
	const [job, setJob] = useState("");

	useEffect(() => {
		dispatch(fetchUsers(1));
	}, [dispatch]);

	useEffect(() => {
		if (successMessage) {
			const timer = setTimeout(() => {
				dispatch(clearSuccessMessage());
			}, 3000);
			return () => clearTimeout(timer);
		}
	}, [successMessage, dispatch]);

	const handleCreateUser = () => {
		if (!name.trim() || !job.trim()) {
			return;
		}

		dispatch(createUser({ name, job }));
		setName("");
		setJob("");
	};

	const handlePreviousPage = () => {
		if (currentPage > 1) {
			dispatch(fetchUsers(currentPage - 1));
		}
	};

	const handleNextPage = () => {
		if (currentPage < totalPages) {
			dispatch(fetchUsers(currentPage + 1));
		}
	};

	const isLoadingUsers = status === "loading-users";
	const isSendingUser = status === "sending-user";
	const isLoading = isLoadingUsers || isSendingUser;
	const errorMessages: Record<string, string> = {
		"failed-loading-users": "No se pudo cargar los usuarios",
		"failed-sending-user": "No se pudo crear el usuario",
	};
	const isError =
		status === "failed-loading-users" || status === "failed-sending-user";

	return (
		<View style={styles.container}>
			{isLoading && <ActivityIndicator />}
			{isError && (
				<Text style={styles.error}>{errorMessages[status]}</Text>
			)}
			{successMessage && (
				<Text style={styles.success}>{successMessage}</Text>
			)}

			{totalPages > 1 && (
				<View style={styles.pagination}>
					<Button
						title="Anterior"
						onPress={handlePreviousPage}
						disabled={currentPage === 1 || isLoading}
					/>
					<Text style={styles.pageInfo}>
						Página {currentPage} de {totalPages}
					</Text>
					<Button
						title="Siguiente"
						onPress={handleNextPage}
						disabled={currentPage === totalPages || isLoading}
					/>
				</View>
			)}

			<UserList users={items} isLoading={isLoading} />

			<UserForm
				name={name}
				job={job}
				onNameChange={setName}
				onJobChange={setJob}
				onSubmit={handleCreateUser}
				isLoading={isSendingUser}
			/>
		</View>
	);
};

const styles = StyleSheet.create({
	container: { flex: 1, padding: 16, paddingTop: 40 },
	error: { color: "red", marginVertical: 8 },
	success: { color: "green", marginVertical: 8, fontWeight: "bold" },
	pagination: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		marginBottom: 16,
		paddingVertical: 8,
	},
	pageInfo: {
		fontSize: 15,
		fontWeight: "500",
	},
});

export default HomeScreen;
