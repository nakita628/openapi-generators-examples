import { os } from '@orpc/server'
import * as z from 'zod'
import {
  EventDatesSchema,
  EventDescriptionSchema,
  EventLocationSchema,
  EventNameSchema,
  EventPriceSchema,
  SpecialEventCollectionSchema,
  SpecialEventSchema,
} from '../components'

export const getSpecialEvents = os
  .route({
    method: 'GET',
    path: '/special-events',
    tags: ['Events'],
    summary: 'List special events',
    description: 'Return a list of upcoming special events at the museum.',
    successDescription: 'Success.',
  })
  .input(
    z.object({
      startDate: z.iso
        .date()
        .meta({ examples: ['2023-02-23'] })
        .exactOptional(),
      endDate: z.iso
        .date()
        .meta({ examples: ['2023-04-18'] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(30),
        )
        .default(10)
        .meta({ examples: [15] })
        .exactOptional(),
    }),
  )
  .output(SpecialEventCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpecialEvents = os
  .route({
    method: 'POST',
    path: '/special-events',
    tags: ['Events'],
    summary: 'Create special events',
    description: 'Creates a new special event for the museum.',
    successStatus: 201,
    successDescription: 'Created.',
  })
  .input(SpecialEventSchema)
  .output(SpecialEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpecialEventsEventId = os
  .route({
    method: 'GET',
    path: '/special-events/{eventId}',
    tags: ['Events'],
    summary: 'Get special event',
    description: 'Get details about a special event.',
    successDescription: 'Success.',
  })
  .input(
    z.object({ eventId: z.uuid().meta({ examples: ['dad4bce8-f5cb-4078-a211-995864315e39'] }) }),
  )
  .output(SpecialEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSpecialEventsEventId = os
  .route({
    method: 'DELETE',
    path: '/special-events/{eventId}',
    tags: ['Events'],
    summary: 'Delete special event',
    description:
      'Delete a special event from the collection. Allows museum to cancel planned events.',
    successStatus: 204,
    successDescription: 'Success - no content.',
  })
  .input(
    z.object({ eventId: z.uuid().meta({ examples: ['dad4bce8-f5cb-4078-a211-995864315e39'] }) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpecialEventsEventId = os
  .route({
    method: 'PATCH',
    path: '/special-events/{eventId}',
    tags: ['Events'],
    summary: 'Update special event',
    description: 'Update the details of a special event.',
    successDescription: 'Success.',
  })
  .input(
    z.object({
      eventId: z.uuid().meta({ examples: ['dad4bce8-f5cb-4078-a211-995864315e39'] }),
      name: EventNameSchema.exactOptional(),
      location: EventLocationSchema.exactOptional(),
      eventDescription: EventDescriptionSchema.exactOptional(),
      dates: EventDatesSchema.exactOptional(),
      price: EventPriceSchema.exactOptional(),
    }),
  )
  .output(SpecialEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
