import * as z from 'zod'

export const MessageSchema = z.object({
  text: z.string().exactOptional(),
  time: z.int().exactOptional(),
  userId: z.string().exactOptional(),
  userName: z.string().exactOptional(),
})

export type MessageSchema = z.infer<typeof MessageSchema>

export const SessionInfoSchema = z.object({
  authorID: z.string().exactOptional(),
  groupID: z.string().exactOptional(),
  id: z.string().exactOptional(),
  validUntil: z.int().exactOptional(),
})

export type SessionInfoSchema = z.infer<typeof SessionInfoSchema>

export const UserInfoSchema = z.object({
  colorId: z.string().exactOptional(),
  id: z.string().exactOptional(),
  name: z.string().exactOptional(),
  timestamp: z.int().exactOptional(),
})

export type UserInfoSchema = z.infer<typeof UserInfoSchema>
