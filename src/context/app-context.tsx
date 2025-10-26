"use client";

import React, { createContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { City, Property, User, SearchState, PropertyType } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

interface AppContextType {
  cities: City[];
  properties: Property[];
  loading: boolean;
  error: string | null;
  user: User | null;
  wishlist: Property[];
  search: SearchState;
  login: (user: User) => void;
  signup: (user: User) => boolean;
  logout: () => void;
  toggleWishlist: (property: Property) => void;
  isWishlisted: (propertyId: string) => boolean;
  setSearch: React.Dispatch<React.SetStateAction<SearchState>>;
  setAuthModalOpen: (isOpen: boolean) => void;
  isAuthModalOpen: boolean;
}

export const AppContext = createContext<AppContextType | undefined>(undefined);

const safeJSONParse = <T>(item: string | null): T | null => {
  if (item === null) return null;
  try {
    return JSON.parse(item);
  } catch (error) {
    return null;
  }
};

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [cities, setCities] = useState<City[]>([]);
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [wishlist, setWishlist] = useState<Property[]>([]);
  const kottayamCity: City = { id: '623de22b-232a-4a25-8608-f2b7f0842004', name: 'Kottayam' };
  const [search, setSearch] = useState<SearchState>({
    selectedCity: kottayamCity,
    propertyType: null,
    query: 'Kottayam',
  });
  const [isAuthModalOpen, setAuthModalOpen] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await fetch('/data/db.json');
        if (!response.ok) {
          throw new Error('Failed to fetch data');
        }
        const data = await response.json();
        setCities(data.data.all_cities);
        // Filter properties for Kottayam only
        const kottayamProperties = data.data.properties.filter((p: Property) => p.cityName === 'Kottayam');
        setProperties(kottayamProperties);
        setError(null);
      } catch (err: any) {
        setError(err.message);
        toast({
          variant: "destructive",
          title: "Error fetching data",
          description: "Could not load property and city information. Please try again later."
        });
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [toast]);

  useEffect(() => {
    const storedUser = safeJSONParse<User>(localStorage.getItem('loggedInUser'));
    if (storedUser) {
      setUser(storedUser);
    }

    const storedWishlist = safeJSONParse<Property[]>(localStorage.getItem('wishlisted_house_array'));
    if (storedWishlist) {
      setWishlist(storedWishlist);
    }
    
    localStorage.setItem('selectedCity', JSON.stringify(kottayamCity));
    setSearch(prev => ({
      ...prev,
      selectedCity: kottayamCity,
    }))

  }, []);

  const login = (credentials: { mobile: string, password?: string }) => {
    const users = safeJSONParse<User[]>(localStorage.getItem('user-data')) || [];
    const foundUser = users.find(u => u.mobile === credentials.mobile && u.password === credentials.password);

    if (foundUser) {
      const { password, ...userToStore } = foundUser;
      setUser(userToStore);
      localStorage.setItem('loggedInUser', JSON.stringify(userToStore));
      setAuthModalOpen(false);
      toast({ title: "Login Successful", description: `Welcome back, ${userToStore.firstName}!` });
    } else {
      toast({ variant: "destructive", title: "Login Failed", description: "Invalid credentials." });
    }
  };

  const signup = (newUser: User) => {
    const users = safeJSONParse<User[]>(localStorage.getItem('user-data')) || [];
    if (users.some(u => u.mobile === newUser.mobile)) {
      toast({ variant: "destructive", title: "Signup Failed", description: "A user with this mobile number already exists." });
      return false;
    }
    const updatedUsers = [...users, newUser];
    localStorage.setItem('user-data', JSON.stringify(updatedUsers));
    toast({ title: "Signup Successful", description: "You can now log in with your credentials." });
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('loggedInUser');
    toast({ title: "Logged Out", description: "You have been successfully logged out." });
  };

  const toggleWishlist = useCallback((property: Property) => {
    setWishlist(prevWishlist => {
      const isAlreadyInWishlist = prevWishlist.some(p => p.residenceId === property.residenceId);
      let updatedWishlist;
      if (isAlreadyInWishlist) {
        updatedWishlist = prevWishlist.filter(p => p.residenceId !== property.residenceId);
        toast({ description: `${property.name} removed from wishlist.` });
      } else {
        updatedWishlist = [...prevWishlist, property];
        toast({ description: `${property.name} added to wishlist.` });
      }
      localStorage.setItem('wishlisted_house_array', JSON.stringify(updatedWishlist));
      return updatedWishlist;
    });
  }, [toast]);
  
  const isWishlisted = useCallback((propertyId: string) => {
    return wishlist.some(p => p.residenceId === propertyId);
  }, [wishlist]);

  const value: AppContextType = {
    cities,
    properties,
    loading,
    error,
    user,
    wishlist,
    search,
    login,
    signup,
    logout,
    toggleWishlist,
    isWishlisted,
    setSearch,
    setAuthModalOpen,
    isAuthModalOpen,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};
