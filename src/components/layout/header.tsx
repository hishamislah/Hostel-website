"use client";

import Link from 'next/link';
import { Home, LogIn, LogOut, Menu, ChevronDown, Phone } from 'lucide-react';
import { useApp } from '@/hooks/use-app';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuGroup,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger
} from '@/components/ui/dropdown-menu';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import AuthModal from '@/components/auth/auth-modal';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Separator } from '../ui/separator';

export default function Header() {
  const { user, logout, setAuthModalOpen } = useApp();

  const navLinks = [
    { href: "/list", label: "Residences" },
    { href: "/how-it-works", label: "How it Works" },
  ];

  const knowMoreLinks = [
      { href: "#", label: "About Us" },
      { href: "#", label: "Our Team" },
      { href: "#", label: "Partner With Us" },
  ]

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b bg-card/80 backdrop-blur-sm">
        <div className="container mx-auto flex h-20 items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2">
            <Home className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold font-headline text-primary">Palace Boys Hostel</span>
          </Link>

          <nav className="hidden items-center gap-6 md:flex">
            <Link href="/list" className="text-sm font-medium text-foreground/80 transition-colors hover:text-foreground">
              Explore Residences
            </Link>
             <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="text-sm font-medium text-foreground/80 transition-colors hover:text-foreground">
                        Know More <ChevronDown className="ml-1 h-4 w-4" />
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                    {knowMoreLinks.map(link => (
                        <DropdownMenuItem key={link.label} asChild>
                            <Link href={link.href}>{link.label}</Link>
                        </DropdownMenuItem>
                    ))}
                </DropdownMenuContent>
            </DropdownMenu>
          </nav>

          <div className="flex items-center gap-2">
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                    <Avatar className="h-10 w-10">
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
                <Button className="hidden md:flex" onClick={() => setAuthModalOpen(true)}>
                    <LogIn className="mr-2 h-4 w-4" /> Login
                </Button>
            )}
            <Button className="hidden md:flex" variant="outline">
                <Phone className="mr-2 h-4 w-4" /> Request Callback
            </Button>
            <div className="md:hidden">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" size="icon">
                    <Menu className="h-6 w-6" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right">
                    <div className="flex flex-col gap-4 py-8">
                        {navLinks.map(link => (
                            <Link key={link.label} href={link.href} className="text-lg font-medium text-foreground/80 transition-colors hover:text-foreground">
                                {link.label}
                            </Link>
                        ))}
                         <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" className="justify-start px-0 text-lg font-medium text-foreground/80 transition-colors hover:text-foreground">
                                    Know More <ChevronDown className="ml-1 h-4 w-4" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent>
                                {knowMoreLinks.map(link => (
                                    <DropdownMenuItem key={link.label} asChild>
                                        <Link href={link.href}>{link.label}</Link>
                                    </DropdownMenuItem>
                                ))}
                            </DropdownMenuContent>
                        </DropdownMenu>

                        <Separator />
                        {!user && (
                            <Button onClick={() => setAuthModalOpen(true)}>
                                <LogIn className="mr-2 h-4 w-4" /> Login
                            </Button>
                        )}
                        <Button variant="outline">
                            <Phone className="mr-2 h-4 w-4" /> Request Callback
                        </Button>
                    </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </header>
      <AuthModal />
    </>
  );
}
