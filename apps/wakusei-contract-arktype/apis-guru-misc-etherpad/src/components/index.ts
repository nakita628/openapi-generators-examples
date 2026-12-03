import { type } from 'arktype'

export const MessageSchema = type({
  'text?': 'string',
  'time?': 'number.integer',
  'userId?': 'string',
  'userName?': 'string',
})

export type MessageSchema = typeof MessageSchema.infer

export const SessionInfoSchema = type({
  'authorID?': 'string',
  'groupID?': 'string',
  'id?': 'string',
  'validUntil?': 'number.integer',
})

export type SessionInfoSchema = typeof SessionInfoSchema.infer

export const UserInfoSchema = type({
  'colorId?': 'string',
  'id?': 'string',
  'name?': 'string',
  'timestamp?': 'number.integer',
})

export type UserInfoSchema = typeof UserInfoSchema.infer
