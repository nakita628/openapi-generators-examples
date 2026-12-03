import * as v from 'valibot'

export const MessageSchema = v.partial(
  v.object({
    text: v.string(),
    time: v.pipe(v.number(), v.integer()),
    userId: v.string(),
    userName: v.string(),
  }),
)

export type MessageSchema = v.InferOutput<typeof MessageSchema>

export const SessionInfoSchema = v.partial(
  v.object({
    authorID: v.string(),
    groupID: v.string(),
    id: v.string(),
    validUntil: v.pipe(v.number(), v.integer()),
  }),
)

export type SessionInfoSchema = v.InferOutput<typeof SessionInfoSchema>

export const UserInfoSchema = v.partial(
  v.object({
    colorId: v.string(),
    id: v.string(),
    name: v.string(),
    timestamp: v.pipe(v.number(), v.integer()),
  }),
)

export type UserInfoSchema = v.InferOutput<typeof UserInfoSchema>
