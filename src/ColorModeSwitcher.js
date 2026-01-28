import React from 'react';
import { IconButton } from '@chakra-ui/react';
import { FaMoon, FaSun } from 'react-icons/fa';

// Note: Chakra UI v3 recommends using next-themes for color mode management
// This is a simplified version for basic toggle functionality
export const ColorModeSwitcher = (props) => {
  const [isDark, setIsDark] = React.useState(false);

  const toggleColorMode = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle('dark');
  };

  return (
    <IconButton
      size="md"
      fontSize="lg"
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      variant="ghost"
      color="current"
      marginLeft="2"
      onClick={toggleColorMode}
      {...props}
    >
      {isDark ? <FaSun /> : <FaMoon />}
    </IconButton>
  );
};
