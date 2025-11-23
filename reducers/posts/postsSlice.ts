import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

interface Post {
  userId?: number;
  id: number;
  title: string;
  body: string;
}

type Status = 'idle' | 'sending-post' | 'loading-posts' | 'succeeded' | 'failed-sending-posts' | 'failed-loading-posts';

interface PostsState {
  items: Post[];
  status: Status;
  error: string | null;
}

const initialState: PostsState = {
  items: [],
  status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null,
};

// Thunk para GET
export const fetchPosts = createAsyncThunk<Post[]>(
  'posts/fetchPosts',
  async () => {
    const response = await fetch(
      'https://jsonplaceholder.typicode.com/posts?_limit=10'
    );
    if (!response.ok) {
      throw new Error('Error al obtener publicaciones');
    }
    const data = await response.json();
    return data as Post[];
  }
);

// Thunk para POST
export const addPost = createAsyncThunk<Post, Partial<Post>>(
  'posts/addPost',
  async (newPost) => {
    const response = await fetch(
      'https://jsonplaceholder.typicode.com/posts',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newPost),
      }
    );
    if (!response.ok) {
      throw new Error('Error al crear la publicación');
    }
    const data = await response.json();
    return data as Post;
  }
);

const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    // Si quisieras agregar acciones síncronas locales, van acá.
  },
  extraReducers: (builder) => {
    builder
      // GET
      .addCase(fetchPosts.pending, (state) => {
        state.status = 'loading-posts';
        state.error = null;
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.status = 'failed-loading-posts';
        state.error = action.error.message ?? null;
      })
      // POST
      .addCase(addPost.pending, (state) => {
        state.status = 'sending-post';
        state.error = null;
      })
      .addCase(addPost.fulfilled, (state, action) => {
        state.status = 'succeeded';
        // Inserta el nuevo post al inicio
        state.items.unshift(action.payload);
      })
      .addCase(addPost.rejected, (state, action) => {
        state.status = 'failed-sending-posts';
        state.error = action.error.message ?? null;
      });
  },
});

export default postsSlice.reducer;
