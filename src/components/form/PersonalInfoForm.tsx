import React from 'react';
import { useCV } from '../../context/CVContext';
import { User, MapPin, Mail, Phone, Briefcase } from 'lucide-react';
import FormInput from '../FormInput';

const PersonalInfoForm: React.FC = () => {
  const { cvData, updatePersonalInfo } = useCV();
  const { personalInfo } = cvData;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    updatePersonalInfo(name, value);
  };

  return (
    <div className="space-y-4">
      <div>
        <h3 className="font-serif font-bold text-lg" style={{ color: 'var(--primary)' }}>
          Personal Information
        </h3>
        <p className="text-sm mt-1" style={{ color: 'var(--muted-foreground)' }}>
          Your basic professional details
        </p>
      </div>

      <div className="space-y-4">
        <FormInput
          name="fullName"
          value={personalInfo.fullName}
          onChange={handleChange}
          placeholder="Full Name"
          icon={User}
          required
        />

        <FormInput
          name="jobTitle"
          value={personalInfo.jobTitle}
          onChange={handleChange}
          placeholder="Job Title"
          icon={Briefcase}
        />

        <FormInput
          name="location"
          value={personalInfo.location}
          onChange={handleChange}
          placeholder="Location"
          icon={MapPin}
        />

        <FormInput
          name="email"
          value={personalInfo.email}
          onChange={handleChange}
          placeholder="Email"
          type="email"
          icon={Mail}
        />

        <FormInput
          name="phone"
          value={personalInfo.phone}
          onChange={handleChange}
          placeholder="Phone Number"
          type="tel"
          icon={Phone}
        />
      </div>
    </div>
  );
};

export default PersonalInfoForm;
