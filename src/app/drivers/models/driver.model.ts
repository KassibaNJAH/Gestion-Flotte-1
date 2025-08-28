export interface Driver {
  id?: number;
  name: string;
  license_number: string;
  phone?: string;
  email: string;
  password?: string;
  address?: string;
  is_active: boolean;
  created_at?: string;
  updated_at?: string;
  vehicule_id?: string | null; 
}