import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const RoleSelection = () => {
  const [selectedRole, setSelectedRole] = useState('');
  const navigate = useNavigate();

  const roles = [
    {
      id: 'field-worker',
      name: 'Field Staff',
      description: 'Submit restoration data and track project progress',
      icon: '☘',
    },
    {
      id: 'ngo',
      name: 'NGO / Community',
      description: 'Review projects and manage verification requests',
      icon: '🏛️',
    },
    {
      id: 'nccr-admin',
      name: 'NCCR Admin',
      description: 'Verify projects and manage carbon credit minting',
      icon: '⚖️',
    }
  ];

  const handleRoleSelect = (roleId) => {
    setSelectedRole(roleId);
    navigate(`/auth/${roleId}`);
  };

  return (
      <div className="min-h-screen bg-government-light flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8">
          <div className="text-center">
            <div className="mx-auto h-16 w-16 bg-government-blue rounded-full flex items-center justify-center">
              <span className="text-2xl text-white">🌳</span>
            </div>
            <h2 className="mt-6 text-3xl font-bold text-government-dark">
              Blue Carbon MRV
            </h2>
            <p className="mt-2 text-sm text-secondary-600">
              Government Monitoring, Reporting & Verification System
            </p>
          </div>

          <div className="mt-8 space-y-4">
            <h3 className="text-lg font-medium text-government-dark text-center">
              Select Your Role
            </h3>

            <div className="space-y-3">
              {roles.map((role) => (
                  <button
                      key={role.id}
                      onClick={() => handleRoleSelect(role.id)}
                      className="w-full p-4 border-2 rounded-md text-left transition-colors duration-200 border-secondary-200 hover:border-government-blue bg-white"
                  >
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">{role.icon}</span>
                      <div>
                        <div className="font-medium text-government-dark">
                          {role.name}
                        </div>
                        <div className="text-sm text-secondary-600">
                          {role.description}
                        </div>
                      </div>
                    </div>
                  </button>
              ))}
            </div>
          </div>

          {/*<div className="text-center">*/}
          {/*  <p className="text-xs text-secondary-500">*/}
          {/*    This is a demonstration system. No real authentication required.*/}
          {/*  </p>*/}
          {/*</div>*/}
        </div>
      </div>
  );
};

export default RoleSelection;
