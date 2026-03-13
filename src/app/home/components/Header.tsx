import { Bell, LogOut, Moon, Sun, User } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { motion } from 'motion/react';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Button } from './ui/button';

interface HeaderProps {
  employeeName: string;
  notificationCount?: number;
}

export function Header({ employeeName, notificationCount = 3 }: HeaderProps) {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="h-16 bg-card border-b border-border flex items-center justify-between px-6 fixed top-0 left-64 right-0 z-10">
      <div>
        <h1 className="font-bold text-xl">WorkLog Dashboard</h1>
        <p className="text-xs text-muted-foreground">Welcome back, {employeeName.split(' ')[0]}</p>
      </div>

      <div className="flex items-center gap-4">
        {/* Theme Toggle */}
        <motion.button
          onClick={toggleTheme}
          className="p-2 rounded-lg hover:bg-accent transition-colors"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Toggle theme"
        >
          {theme === 'light' ? (
            <Moon className="w-5 h-5 text-foreground" />
          ) : (
            <Sun className="w-5 h-5 text-foreground" />
          )}
        </motion.button>

        {/* Notifications */}
        <motion.button
          className="p-2 rounded-lg hover:bg-accent transition-colors relative"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Notifications"
        >
          <Bell className="w-5 h-5 text-foreground" />
          {notificationCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-destructive text-destructive-foreground text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
              {notificationCount}
            </span>
          )}
        </motion.button>

        {/* Profile */}
        <div className="flex items-center gap-3 pl-4 border-l border-border">
          <Avatar>
            <AvatarFallback className="bg-primary text-primary-foreground">
              {employeeName.split(' ').map(n => n[0]).join('')}
            </AvatarFallback>
          </Avatar>
          <div className="text-sm">
            <div className="font-medium">{employeeName}</div>
            <div className="text-xs text-muted-foreground">Employee</div>
          </div>
        </div>

        {/* Logout */}
        <Button
          variant="ghost"
          size="sm"
          className="gap-2"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </Button>
      </div>
    </header>
  );
}
