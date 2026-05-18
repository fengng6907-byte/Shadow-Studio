"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface HeaderProps {
  credits: number;
  email: string | null;
  onTopUp: () => void;
  onSignOut: () => void;
  loading?: boolean;
}

export function Header({
  credits,
  email,
  onTopUp,
  onSignOut,
  loading,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-screen-2xl items-center justify-between px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <svg
              className="h-5 w-5 text-primary-foreground"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0z"
              />
            </svg>
          </div>
          <span className="text-lg font-semibold tracking-tight">
            ShadowStudio
          </span>
          <Badge variant="secondary" className="text-[10px] uppercase tracking-wider">
            AI
          </Badge>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 rounded-full border border-border/60 bg-card px-4 py-1.5">
            <svg
              className="h-4 w-4 text-yellow-500"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
            </svg>
            <span className="text-sm font-medium tabular-nums">{credits}</span>
            <span className="text-xs text-muted-foreground">credits</span>
          </div>

          <Button
            size="sm"
            onClick={onTopUp}
            disabled={loading}
            className="rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 px-5 text-xs font-medium hover:from-violet-500 hover:to-indigo-500"
          >
            Top Up Credits
          </Button>

          {email && (
            <span className="hidden text-xs text-muted-foreground md:inline">
              {email}
            </span>
          )}

          <Button
            variant="ghost"
            size="sm"
            onClick={onSignOut}
            className="text-xs text-muted-foreground"
          >
            Sign out
          </Button>
        </div>
      </div>
    </header>
  );
}
