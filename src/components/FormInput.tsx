import React from 'react';
import { LucideIcon } from 'lucide-react';

interface FormInputProps {
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder: string;
  type?: string;
  icon?: LucideIcon;
  required?: boolean;
}

const FormInput: React.FC<FormInputProps> = ({
  name,
  value,
  onChange,
  placeholder,
  type = 'text',
  icon: Icon,
  required = false,
}) => {
  return (
    <div className="floating-label-group">
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder=" "
        required={required}
        style={{
          backgroundColor: 'var(--input)',
          borderColor: 'var(--border)',
          color: 'var(--foreground)',
          paddingLeft: Icon ? '2.5rem' : '1rem',
        }}
      />
      {Icon && (
        <div
          style={{
            position: 'absolute',
            left: '0.75rem',
            top: '50%',
            transform: 'translateY(-50%)',
            color: 'var(--accent)',
            pointerEvents: 'none',
          }}
        >
          <Icon size={18} />
        </div>
      )}
      <label style={{ paddingLeft: Icon ? '2.5rem' : '1rem' }}>
        {placeholder}
      </label>
    </div>
  );
};

export default FormInput;
