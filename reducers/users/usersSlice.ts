import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

interface User {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  avatar: string;
}

interface CreateUserResponse {
  id: string;
  name: string;
  job: string;
  createdAt: string;
}

interface UsersApiResponse {
  page: number;
  per_page: number;
  total: number;
  total_pages: number;
  data: User[];
}

type Status = 'idle' | 'sending-user' | 'loading-users' | 'succeeded' | 'failed-sending-user' | 'failed-loading-users';

interface UsersState {
  items: User[];
  status: Status;
  error: string | null;
  currentPage: number;
  totalPages: number;
  successMessage: string | null;
}

const initialState: UsersState = {
  items: [],
  status: 'idle',
  error: null,
  currentPage: 1,
  totalPages: 1,
  successMessage: null,
};

export const fetchUsers = createAsyncThunk<UsersApiResponse, number>(
  'users/fetchUsers',
  async (page = 1) => {
    const response = await fetch(
      `https://reqres.in/api/users?page=${page}`,
      {
        headers: {
          'x-api-key': 'reqres-free-v1',
        },
      }
    );
    if (!response.ok) {
      throw new Error('No se pudieron obtener los usuarios');
    }
    const data = await response.json();
    return data as UsersApiResponse;
  }
);

export const createUser = createAsyncThunk<CreateUserResponse, { name: string; job: string }>(
  'users/createUser',
  async (newUser) => {
    const response = await fetch(
      'https://reqres.in/api/users',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': 'reqres-free-v1',
        },
        body: JSON.stringify(newUser),
      }
    );
    if (!response.ok) {
      throw new Error('No se pudo crear el usuario');
    }
    const data = await response.json();
    return data as CreateUserResponse;
  }
);

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    clearSuccessMessage: (state) => {
      state.successMessage = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.status = 'loading-users';
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload.data;
        state.currentPage = action.payload.page;
        state.totalPages = action.payload.total_pages;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.status = 'failed-loading-users';
        state.error = action.error.message ?? null;
      })
      .addCase(createUser.pending, (state) => {
        state.status = 'sending-user';
        state.error = null;
        state.successMessage = null;
      })
      .addCase(createUser.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.successMessage = '¡Usuario creado!';
        const newUser: User = {
          id: parseInt(action.payload.id) || Date.now(),
          email: `${action.payload.name.toLowerCase().replace(' ', '.')}@reqres.in`,
          first_name: action.payload.name.split(' ')[0] || action.payload.name,
          last_name: action.payload.name.split(' ').slice(1).join(' ') || '',
          avatar: `https://reqres.in/img/faces/${parseInt(action.payload.id) || 1}-image.jpg`,
        };
        state.items.unshift(newUser);
      })
      .addCase(createUser.rejected, (state, action) => {
        state.status = 'failed-sending-user';
        state.error = action.error.message ?? null;
      });
  },
});

export const { clearSuccessMessage } = usersSlice.actions;
export default usersSlice.reducer;

