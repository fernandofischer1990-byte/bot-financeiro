export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      activity_log: {
        Row: {
          action: string
          after: Json | null
          before: Json | null
          created_at: string
          entity: string
          entity_id: string | null
          id: string
          label: string | null
          source: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          after?: Json | null
          before?: Json | null
          created_at?: string
          entity: string
          entity_id?: string | null
          id?: string
          label?: string | null
          source?: string
          user_id: string
        }
        Update: {
          action?: string
          after?: Json | null
          before?: Json | null
          created_at?: string
          entity?: string
          entity_id?: string | null
          id?: string
          label?: string | null
          source?: string
          user_id?: string
        }
        Relationships: []
      }
      analytics_events: {
        Row: {
          created_at: string
          event_name: string
          id: string
          properties: Json | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_name: string
          id?: string
          properties?: Json | null
          user_id?: string | null
        }
        Update: {
          created_at?: string
          event_name?: string
          id?: string
          properties?: Json | null
          user_id?: string | null
        }
        Relationships: []
      }
      budgets: {
        Row: {
          amount: number
          category: string
          created_at: string
          id: string
          month: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          category: string
          created_at?: string
          id?: string
          month: string
          updated_at?: string
          user_id: string
        }
        Update: {
          amount?: number
          category?: string
          created_at?: string
          id?: string
          month?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      category_mappings: {
        Row: {
          category: string
          created_at: string
          description_pattern: string
          id: string
          updated_at: string
          usage_count: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          category: string
          created_at?: string
          description_pattern: string
          id?: string
          updated_at?: string
          usage_count?: number
          user_id: string
        }
        Update: {
          category?: string
          created_at?: string
          description_pattern?: string
          id?: string
          updated_at?: string
          usage_count?: number
          user_id?: string
        }
        Relationships: []
      }
      chat_messages: {
        Row: {
          content: string
          created_at: string
          id: string
          metadata: Json | null
          role: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id?: string
          metadata?: Json | null
          role: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          metadata?: Json | null
          role?: string
          user_id?: string
        }
        Relationships: []
      }
      import_history: {
        Row: {
          created_at: string
          duplicate_records: number
          file_format: string
          file_name: string
          id: string
          imported_records: number
          skipped_records: number
          total_records: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          duplicate_records?: number
          file_format: string
          file_name: string
          id?: string
          imported_records?: number
          skipped_records?: number
          total_records?: number
          user_id: string
        }
        Update: {
          created_at?: string
          duplicate_records?: number
          file_format?: string
          file_name?: string
          id?: string
          imported_records?: number
          skipped_records?: number
          total_records?: number
          user_id?: string
        }
        Relationships: []
      }
      investments: {
        Row: {
          average_price: number | null
          created_at: string
          custodian_cnpj: string | null
          end_date: string | null
          id: string
          imported_at: string | null
          imported_from: string
          initial_amount: number
          institution: string | null
          investment_name: string
          investment_type: string
          metadata: NonNullable<Json>
          source_file_name: string | null
          start_date: string | null
          term_days: number | null
          term_months: number | null
          term_years: number | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          average_price?: number | null
          created_at?: string
          custodian_cnpj?: string | null
          end_date?: string | null
          id?: string
          imported_at?: string | null
          imported_from?: string
          initial_amount?: number
          institution?: string | null
          investment_name: string
          investment_type?: string
          metadata?: NonNullable<Json>
          source_file_name?: string | null
          start_date?: string | null
          term_days?: number | null
          term_months?: number | null
          term_years?: number | null
          updated_at?: string
          user_id: string
        }
        Update: {
          average_price?: number | null
          created_at?: string
          custodian_cnpj?: string | null
          end_date?: string | null
          id?: string
          imported_at?: string | null
          imported_from?: string
          initial_amount?: number
          institution?: string | null
          investment_name?: string
          investment_type?: string
          metadata?: NonNullable<Json>
          source_file_name?: string | null
          start_date?: string | null
          term_days?: number | null
          term_months?: number | null
          term_years?: number | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      mapping_templates: {
        Row: {
          created_at: string
          id: string
          mapping: NonNullable<Json>
          name: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          mapping: NonNullable<Json>
          name: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          mapping?: NonNullable<Json>
          name?: string
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          full_name: string | null
          id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          full_name?: string | null
          id?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          full_name?: string | null
          id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      rate_limit_hits: {
        Row: {
          bucket: string
          hit_at: string
          id: number
        }
        ComputedFields: never
        Insert: {
          bucket: string
          hit_at?: string
          id?: number
        }
        Update: {
          bucket?: string
          hit_at?: string
          id?: number
        }
        Relationships: []
      }
      transactions: {
        Row: {
          amount: number
          category: string
          created_at: string
          description: string | null
          financial_scope: Database["public"]["Enums"]["financial_scope_type"]
          id: string
          institution: string | null
          investment_operation:
            | Database["public"]["Enums"]["investment_operation_type"]
            | null
          investment_type: string | null
          irpf_category: string | null
          receipt_url: string | null
          source: string
          tax_id: string | null
          transaction_date: string
          type: Database["public"]["Enums"]["transaction_type"]
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          category: string
          created_at?: string
          description?: string | null
          financial_scope?: Database["public"]["Enums"]["financial_scope_type"]
          id?: string
          institution?: string | null
          investment_operation?:
            | Database["public"]["Enums"]["investment_operation_type"]
            | null
          investment_type?: string | null
          irpf_category?: string | null
          receipt_url?: string | null
          source?: string
          tax_id?: string | null
          transaction_date?: string
          type: Database["public"]["Enums"]["transaction_type"]
          updated_at?: string
          user_id: string
        }
        Update: {
          amount?: number
          category?: string
          created_at?: string
          description?: string | null
          financial_scope?: Database["public"]["Enums"]["financial_scope_type"]
          id?: string
          institution?: string | null
          investment_operation?:
            | Database["public"]["Enums"]["investment_operation_type"]
            | null
          investment_type?: string | null
          irpf_category?: string | null
          receipt_url?: string | null
          source?: string
          tax_id?: string | null
          transaction_date?: string
          type?: Database["public"]["Enums"]["transaction_type"]
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      consume_rate_limit: {
        Args: { p_bucket: string; p_limit: number; p_window_seconds: number }
        Returns: Json
      }
      get_financial_metrics: {
        Args: { p_end?: string; p_start?: string }
        Returns: Json
      }
      purge_old_analytics_events: { Args: { p_days?: number }; Returns: number }
    }
    Enums: {
      expense_category:
        | "alimentacao"
        | "transporte"
        | "moradia"
        | "saude"
        | "lazer"
        | "educacao"
        | "vestuario"
        | "assinaturas"
        | "outros_despesa"
      financial_scope_type: "operational" | "investment"
      income_category:
        | "salario"
        | "freelance"
        | "investimentos"
        | "outros_receita"
      investment_operation_type: "deposit" | "withdraw" | "yield" | "loss"
      transaction_type: "income" | "expense" | "investment"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      expense_category: [
        "alimentacao",
        "transporte",
        "moradia",
        "saude",
        "lazer",
        "educacao",
        "vestuario",
        "assinaturas",
        "outros_despesa",
      ],
      financial_scope_type: ["operational", "investment"],
      income_category: [
        "salario",
        "freelance",
        "investimentos",
        "outros_receita",
      ],
      investment_operation_type: ["deposit", "withdraw", "yield", "loss"],
      transaction_type: ["income", "expense", "investment"],
    },
  },
} as const
