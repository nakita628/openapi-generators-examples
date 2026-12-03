import { os } from '@orpc/server'
import * as z from 'zod'
import { PaginationMetaSchema, RoomParticipantSchema } from '../components'

export const getRoomParticipants = os
  .route({
    method: 'GET',
    path: '/room_participants',
    tags: ['Room Participants'],
    summary: 'View a list of room participants.',
    successDescription: 'List room participants response.',
  })
  .input(
    z.object({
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
      'filter[session_id]': z
        .string()
        .meta({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] })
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

export const getRoomParticipantsRoomParticipantId = os
  .route({
    method: 'GET',
    path: '/room_participants/{room_participant_id}',
    tags: ['Room Participants'],
    summary: 'View a room participant.',
    successDescription: 'Get room participant response.',
  })
  .input(
    z.object({
      room_participant_id: z.uuid().meta({ examples: ['0ccc7b54-4df3-4bca-a65a-3da1ecc777f0'] }),
    }),
  )
  .output(z.object({ data: RoomParticipantSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
