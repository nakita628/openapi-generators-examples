import { os } from '@orpc/server'
import * as z from 'zod'
import { PaginationMetaSchema, RoomParticipantSchema, RoomSessionSchema } from '../components'

export const getRoomSessions = os
  .route({
    method: 'GET',
    path: '/room_sessions',
    tags: ['Room Sessions'],
    summary: 'View a list of room sessions.',
    successDescription: 'List room sessions response.',
  })
  .input(
    z.object({
      'filter[date_created_at][eq]': z.iso
        .date()
        .meta({ examples: ['2021-04-25'] })
        .exactOptional(),
      'filter[date_created_at][gte]': z.iso
        .date()
        .meta({ examples: ['2021-04-25'] })
        .exactOptional(),
      'filter[date_created_at][lte]': z.iso
        .date()
        .meta({ examples: ['2021-04-25'] })
        .exactOptional(),
      'filter[date_updated_at][eq]': z.iso
        .date()
        .meta({ examples: ['2021-04-25'] })
        .exactOptional(),
      'filter[date_updated_at][gte]': z.iso
        .date()
        .meta({ examples: ['2021-04-25'] })
        .exactOptional(),
      'filter[date_updated_at][lte]': z.iso
        .date()
        .meta({ examples: ['2021-04-25'] })
        .exactOptional(),
      'filter[date_ended_at][eq]': z.iso
        .date()
        .meta({ examples: ['2021-04-25'] })
        .exactOptional(),
      'filter[date_ended_at][gte]': z.iso
        .date()
        .meta({ examples: ['2021-04-25'] })
        .exactOptional(),
      'filter[date_ended_at][lte]': z.iso
        .date()
        .meta({ examples: ['2021-04-25'] })
        .exactOptional(),
      'filter[room_id]': z
        .string()
        .meta({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] })
        .exactOptional(),
      'filter[active]': z
        .stringbool()
        .meta({ examples: [true] })
        .exactOptional(),
      include_participants: z
        .stringbool()
        .meta({ examples: [true] })
        .exactOptional(),
      'page[size]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(20)
        .exactOptional(),
      'page[number]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(RoomSessionSchema).exactOptional(),
      meta: PaginationMetaSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoomSessionsRoomSessionId = os
  .route({
    method: 'GET',
    path: '/room_sessions/{room_session_id}',
    tags: ['Room Sessions'],
    summary: 'View a room session.',
    successDescription: 'Get room session response.',
  })
  .input(
    z.object({
      room_session_id: z.uuid().meta({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
      include_participants: z
        .stringbool()
        .meta({ examples: [true] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: RoomSessionSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoomSessionsRoomSessionIdParticipants = os
  .route({
    method: 'GET',
    path: '/room_sessions/{room_session_id}/participants',
    tags: ['Room Sessions'],
    summary: 'View a list of room participants.',
    successDescription: 'List room participants response.',
  })
  .input(
    z.object({
      room_session_id: z.uuid().meta({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
      'filter[date_joined_at][eq]': z.iso
        .date()
        .meta({ examples: ['2021-04-25'] })
        .exactOptional(),
      'filter[date_joined_at][gte]': z.iso
        .date()
        .meta({ examples: ['2021-04-25'] })
        .exactOptional(),
      'filter[date_joined_at][lte]': z.iso
        .date()
        .meta({ examples: ['2021-04-25'] })
        .exactOptional(),
      'filter[date_updated_at][eq]': z.iso
        .date()
        .meta({ examples: ['2021-04-25'] })
        .exactOptional(),
      'filter[date_updated_at][gte]': z.iso
        .date()
        .meta({ examples: ['2021-04-25'] })
        .exactOptional(),
      'filter[date_updated_at][lte]': z.iso
        .date()
        .meta({ examples: ['2021-04-25'] })
        .exactOptional(),
      'filter[date_left_at][eq]': z.iso
        .date()
        .meta({ examples: ['2021-04-25'] })
        .exactOptional(),
      'filter[date_left_at][gte]': z.iso
        .date()
        .meta({ examples: ['2021-04-25'] })
        .exactOptional(),
      'filter[date_left_at][lte]': z.iso
        .date()
        .meta({ examples: ['2021-04-25'] })
        .exactOptional(),
      'filter[context]': z
        .string()
        .meta({ examples: ['Alice'] })
        .exactOptional(),
      'page[size]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(20)
        .exactOptional(),
      'page[number]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(RoomParticipantSchema).exactOptional(),
      meta: PaginationMetaSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
