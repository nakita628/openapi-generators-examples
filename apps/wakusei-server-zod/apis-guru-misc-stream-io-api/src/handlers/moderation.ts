import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BanRequestSchema,
  FlagRequestSchema,
  FlagResponseSchema,
  MuteChannelRequestSchema,
  MuteChannelResponseSchema,
  MuteUserRequestSchema,
  MuteUserResponseSchema,
  QueryMessageFlagsRequestSchema,
  QueryMessageFlagsResponseSchema,
  ResponseSchema,
  UnmuteChannelRequestSchema,
  UnmuteResponseSchema,
  UnmuteUserRequestSchema,
} from '../components'

export const postModerationBan = os
  .route({
    method: 'POST',
    path: '/moderation/ban',
    tags: ['Users', 'Moderation'],
    summary: 'Ban user',
    description: 'Restricts user activity either in specific channel or globally',
    successStatus: 201,
    successDescription: 'Successful response',
  })
  .input(BanRequestSchema)
  .output(ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteModerationBan = os
  .route({
    method: 'DELETE',
    path: '/moderation/ban',
    tags: ['Users', 'Moderation'],
    summary: 'Unban user',
    description: 'Removes previously applied ban',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      target_user_id: z.string().exactOptional(),
      type: z.string().exactOptional(),
      id: z.string().exactOptional(),
    }),
  )
  .output(ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postModerationFlag = os
  .route({
    method: 'POST',
    path: '/moderation/flag',
    tags: ['Moderation', 'Messages', 'Users'],
    summary: 'Flag',
    description: 'Reports message or user for review by moderators',
    successStatus: 201,
    successDescription: 'Successful response',
  })
  .input(FlagRequestSchema)
  .output(FlagResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getModerationFlagsMessage = os
  .route({
    method: 'GET',
    path: '/moderation/flags/message',
    tags: ['Messages', 'Moderation'],
    summary: 'Query Message Flags',
    description: 'Find and filter message flags',
    successDescription: 'Successful response',
  })
  .input(z.object({ payload: QueryMessageFlagsRequestSchema.exactOptional() }))
  .output(QueryMessageFlagsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postModerationMute = os
  .route({
    method: 'POST',
    path: '/moderation/mute',
    tags: ['Users', 'Moderation'],
    summary: 'Mute user',
    description: 'Mutes one or several users',
    successStatus: 201,
    successDescription: 'Successful response',
  })
  .input(MuteUserRequestSchema)
  .output(MuteUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postModerationMuteChannel = os
  .route({
    method: 'POST',
    path: '/moderation/mute/channel',
    tags: ['Channels'],
    summary: 'Mute channel',
    description: 'Mutes channel for user',
    successStatus: 201,
    successDescription: 'Successful response',
  })
  .input(MuteChannelRequestSchema)
  .output(MuteChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postModerationUnflag = os
  .route({
    method: 'POST',
    path: '/moderation/unflag',
    tags: ['Moderation', 'Messages', 'Users'],
    summary: 'Unflag',
    description: 'Removes previously created user or message flag',
    successStatus: 201,
    successDescription: 'Successful response',
  })
  .input(FlagRequestSchema)
  .output(FlagResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postModerationUnmute = os
  .route({
    method: 'POST',
    path: '/moderation/unmute',
    tags: ['Users', 'Moderation'],
    summary: 'Unmute user',
    description: 'Unmutes previously muted user',
    successStatus: 201,
    successDescription: 'Successful response',
  })
  .input(UnmuteUserRequestSchema)
  .output(UnmuteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postModerationUnmuteChannel = os
  .route({
    method: 'POST',
    path: '/moderation/unmute/channel',
    tags: ['Channels'],
    summary: 'Unmute channel',
    description: 'Unmutes channel for user',
    successStatus: 201,
    successDescription: 'Successful response',
  })
  .input(UnmuteChannelRequestSchema)
  .output(UnmuteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
