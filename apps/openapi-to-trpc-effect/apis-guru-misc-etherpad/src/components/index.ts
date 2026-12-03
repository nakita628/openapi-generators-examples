import { Schema } from 'effect'

export const MessageSchema = Schema.Struct({
  text: Schema.optionalKey(Schema.String),
  time: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  userId: Schema.optionalKey(Schema.String),
  userName: Schema.optionalKey(Schema.String),
})

export type MessageSchema = Schema.Schema.Type<typeof MessageSchema>

export const SessionInfoSchema = Schema.Struct({
  authorID: Schema.optionalKey(Schema.String),
  groupID: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  validUntil: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type SessionInfoSchema = Schema.Schema.Type<typeof SessionInfoSchema>

export const UserInfoSchema = Schema.Struct({
  colorId: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  timestamp: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type UserInfoSchema = Schema.Schema.Type<typeof UserInfoSchema>
