// src/supabaseClient.js
import { createClient } from '@supabase/supabase-js';

// Obtendo as variáveis de ambiente
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Verificação de segurança para garantir que as variáveis estão definidas
if (!supabaseUrl || !supabaseAnonKey) {
  console.error('Erro: Variáveis de ambiente do Supabase não estão definidas corretamente.');
  console.error('Verifique se o arquivo .env.local existe e contém VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY.');
}

// Criação do cliente Supabase para uso em toda a aplicação
export const supabase = createClient(supabaseUrl, supabaseAnonKey);