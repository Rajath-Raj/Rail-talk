"use client"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Inbox, Circle } from "lucide-react"
import type { User, Message } from "@/lib/types"
import { getAvatar } from "./avatars"

interface InboxDropdownProps {
  dms: Record<string, { partner: User, messages: Message[] }>
  currentUser: User
  unreadDms: Set<string>
  onSetActiveChat: (chatId: string) => void
}

export function InboxDropdown({ dms, currentUser, unreadDms, onSetActiveChat }: InboxDropdownProps) {
  const openDms = Object.keys(dms)
  const unreadCount = unreadDms.size

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="relative">
          <Inbox className="h-5 w-5" />
          {unreadCount > 0 && (
            <Badge variant="destructive" className="absolute -top-1 -right-2 h-5 w-5 justify-center rounded-full p-0 text-xs">
              {unreadCount}
            </Badge>
          )}
          <span className="sr-only">Open Inbox</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64">
        <DropdownMenuLabel>Direct Messages</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {openDms.length > 0 ? (
          openDms.map(dmId => {
            const partner = dms[dmId]?.partner
            if (!partner) return null
            const AvatarIcon = getAvatar(partner.avatar)
            const isUnread = unreadDms.has(dmId)

            return (
              <DropdownMenuItem key={dmId} onClick={() => onSetActiveChat(dmId)} className="flex items-center justify-between cursor-pointer">
                <div className="flex items-center gap-2">
                  <Avatar className="h-6 w-6">
                    <AvatarFallback className="bg-secondary text-secondary-foreground text-xs">
                      <AvatarIcon className="h-4 w-4" />
                    </AvatarFallback>
                  </Avatar>
                  <span className={isUnread ? "font-bold" : ""}>{partner.name}</span>
                </div>
                {isUnread && <Circle className="h-2 w-2 fill-primary text-primary" />}
              </DropdownMenuItem>
            )
          })
        ) : (
          <p className="p-2 text-sm text-muted-foreground">No messages yet.</p>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
