import { formatTime } from "@/lib/formatTime";
import { cn } from "@/lib/utils";
import { ChatResponse } from "@/types/chat";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";


export default function ChatMessage({ message, mine }: { message:ChatResponse, mine: boolean }) {
  return (
    <div className="flex wrap-break-word">
      {
        mine && <div className="pl-4 flex-1">
          <div className="flex flex-row-reverse ">
            <div className="bg-white px-4 py-2 rounded-lg">
              <div> {message.content} </div>
            </div>
            <div className={cn("flex items-end justify-end text-xs min-w-20 px-2")}> { formatTime(message.sentAt) } </div>
          </div>
        </div>
      }
      
      {
        !mine && (
          <>
            <Avatar className="size-20">
              <AvatarImage src={message.avatar.src} />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
            <div className="pl-4 flex-1">
              <div className="text-sm"> { message.nickname } </div>
              <div className="flex">
                <div className="bg-orange-200 px-4 py-2 rounded-lg">
                  <div> {message.content} </div>
                </div>
                <div className="flex items-end min-w-20 pl-2 text-xs"> { formatTime(message.sentAt) } </div>
              </div>
            </div>
            <div className="w-40">
            </div>
          </>
        )
      }
    </div>
  )
}