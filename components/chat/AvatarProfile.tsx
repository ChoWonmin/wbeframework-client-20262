import { AvatarRespone } from "@/types/user"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { cn } from "cn"

type Props = {
  avatar: AvatarRespone | null
  nickname?: string
  className?: string
}

export default function AvatarProfile({ avatar, nickname, className }: Props) {
  const fallback = nickname?.trim().slice(0,1) || "?"

  return (
    <div>
      <Avatar className={cn("size-20", className)} style={{ backgroundColor: avatar?.bgColor ?? "#ffffff" }}>
        <AvatarImage src={avatar?.src} />
        <AvatarFallback>
          { fallback }
        </AvatarFallback>
      </Avatar>
      <div className="font-semibold text-center pt-1"> {nickname} </div>
    </div>
    
  )
  
}