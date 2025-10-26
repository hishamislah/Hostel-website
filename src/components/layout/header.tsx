"use client";

import Link from 'next/link';
import { Home, LogIn, LogOut } from 'lucide-react';
import { useApp } from '@/hooks/use-app';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import AuthModal from '@/components/auth/auth-modal';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';

export default function Header() {
  const { user, logout, setAuthModalOpen } = useApp();

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b bg-card/80 backdrop-blur-sm">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2">
            <Home className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold font-headline text-primary">Palace Boys Hostel</span>
          </Link>

          <nav className="hidden items-center gap-6 md:flex">
            <Link href="/list" className="text-sm font-medium text-foreground/80 transition-colors hover:text-foreground">
              Rooms
            </Link>
            <Link href="/how-it-works" className="text-sm font-medium text-foreground/80 transition-colors hover:text-foreground">
              How it Works
            </Link>
             <Link href="#" className="text-sm font-medium text-foreground/80 transition-colors hover:text-foreground">
              About Us
            </Link>
             <Link href="#" className="text-sm font-medium text-foreground/80 transition-colors hover:text-foreground">
              Contact Us
            </Link>
          </nav>

          <div className="flex items-center gap-4">
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=${user.firstName} ${user.lastName}`} alt={`${user.firstName} ${user.lastName}`} />
                      <AvatarFallback>{user.firstName.charAt(0)}</AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none">{`${user.firstName} ${user.lastName}`}</p>
                      <p className="text-xs leading-none text-muted-foreground">{user.mobile}</p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={logout}>
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Log out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button onClick={() => setAuthModalOpen(true)}>
                <LogIn className="mr-2 h-4 w-4" /> Login / Signup
              </Button>
            )}
          </div>
        </div>
      </header>
      <AuthModal />
    </>
  );
}
