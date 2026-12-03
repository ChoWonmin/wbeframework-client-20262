"use client"

import { Button } from "@/components/ui/button"
import { ChatRoomResponse } from "@/types/chat"
import { useState } from "react"
import { useAuthStore } from "@/providers/auth-store-provider"
import Link from "next/link"
import { useQuery } from "@tanstack/react-query"
import { getMe } from "@/lib/api/user-account"
import { getChatRooms } from "@/lib/api/chat-rooms"
import { Spinner } from "@/components/ui/spinner"
import { Heart, Lock, User } from "lucide-react"
import ChatRoomCreate from "@/components/chat/ChatRoomCreate"
import { cn } from "cn"
import ChatRoomJoinDialog from "@/components/chat/ChatRoomJoinDialog"
import ChatRoomUI from "@/components/chat/ChatRoomUI"

export default function ChatPage() {
  const accessToken = useAuthStore(state => state.accessToken)

  // 가입에 성공해서 입장한 방
  const [ selectedRoom, setSelectedRoom ] = useState<ChatRoomResponse | null>(null)

  const me = useQuery({
    queryKey: ["me"],
    queryFn: ({signal}) => {
      if (!accessToken) {
        throw new Error("로그인이 필요합니다.")
      }

      return getMe(accessToken, signal)
    },
    enabled: Boolean(accessToken),
    staleTime: 30_000, // 30초 , 30000과 같은 값
    retry: false
  })

  const rooms = useQuery({
    queryKey: ["chat-rooms"],
    queryFn: ({signal}) => {
      if (!accessToken) {
        throw new Error("로그인이 필요합니다.")
      }

      return getChatRooms(accessToken, signal)
    },
    enabled: Boolean(accessToken),
    staleTime: 30_000, // 30초 , 30000과 같은 값
    retry: false
  })

  if (!accessToken) {
    return (
      <div >
        <p> 로그인 후 채팅에 참여할 수 있습니다. </p>
        <Link href={"/login"}>
          <Button> 로그인으로 이동 </Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-4">      
      <div className="
        fixed bottom-0 left-0 top-16 w-[260px] overflow-y-auto bg-white
        rounded-r-xl border p-4
        ">
        <div className="font-semibold text-xl"> 채팅방 </div>
        
        <ChatRoomCreate></ChatRoomCreate>

        <div className="pt-4">
          {
            rooms.isPending ? (
              <div>
                <Spinner></Spinner>
              </div>
            )   : rooms.isError ? (
              <div>
                <Button onClick={() => rooms.refetch()}> 다시조회 </Button>
              </div>
              ): (
                <div className="space-y-3">
                  {
                    rooms.data.map((room, i) => (
                      <div key={i} className={cn("border p-3 rounded-lg space-y-2", selectedRoom?.id === room.id && "border-blue-500 bg-blue-50")}
                      >
                        <div className="flex items-center gap-2">
                          <div className="font-semibold flex-1 min-w-0 truncate">
                            {room.name}
                          </div>
                          {
                            room.hasPassword && (
                              <div> 
                                <Lock size={14}></Lock>
                              </div>
                            )
                          }
                        </div>

                        <div className="text-sm text-gray-500 line-clamp-2">
                          { room.description }
                        </div>

                        <div className="flex justify-end gap-2">
                          <div className="flex items-center gap-1">
                            <User size={14}></User>
                            <div className="text-sm"> { room.memberCount } </div>
                          </div>
                          
                          <div className="flex items-center gap-1">
                            <Heart size={14}></Heart>
                            <div className="text-sm"> { room.likeCount } </div>
                          </div>
                        </div>

                        <ChatRoomJoinDialog room={room} onJoined={(room) => {
                          setSelectedRoom(room)
                        }}>
                          
                        </ChatRoomJoinDialog>
                        
                      </div>
                    ))
                  }

                </div>
              ) 
          }
        </div>
      </div>

      <div>
        { !selectedRoom? 
            <div> 채티방을 선택하세요. </div> :
          me.isPending?
            <Spinner></Spinner> :
          me.isError?
            <div> 내 정보를 불러오지 못 했습니다. </div> :
            <ChatRoomUI key={selectedRoom.id} room={selectedRoom} myId={me.data.id} accessToken={accessToken}>
            </ChatRoomUI> }
      </div>
    </div>
  )

}

// ChatRoomUI key
// 방 번호가 바뀌면 key도 바뀌믈 React가 기존 채팅 컴포넌트를 제가하고 새로 만듬. 이전 연결의 정리 함수가 실행되지 않고 메세지 목록과 입력값도 초기화 안되는 현상 방지.

