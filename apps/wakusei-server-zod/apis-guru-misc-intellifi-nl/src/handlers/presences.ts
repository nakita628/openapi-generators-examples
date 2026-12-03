import { os } from '@orpc/server'
import * as z from 'zod'
import {
  IdReadOnlySchema,
  PresenceSchema,
  ProximitySchema,
  ResponseEnvelopeSchema,
  TechnologySchema,
  TimeCreatedSchema,
  TimeUpdatedSchema,
} from '../components'

export const getPresences = os
  .route({
    method: 'GET',
    path: '/presences',
    tags: ['presences'],
    summary: 'Get all presences',
    successDescription: 'A JSON object containing a list of presences',
  })
  .input(
    z.object({
      after: z.iso.datetime({ offset: true }).exactOptional(),
      after_id: z.string().exactOptional(),
      before: z.string().exactOptional(),
      before_id: z.string().exactOptional(),
      from: z.string().exactOptional(),
      from_id: z.string().exactOptional(),
      id_only: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool().default(false))
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(100)
        .exactOptional(),
      populate: z.string().exactOptional(),
      results_only: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool().default(false))
        .exactOptional(),
      select: z.string().exactOptional(),
      sort: z.string().default('-id').exactOptional(),
      until: z.string().exactOptional(),
      until_id: z.string().exactOptional(),
      timeout_s: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      id: IdReadOnlySchema.exactOptional(),
      time_created: TimeCreatedSchema.exactOptional(),
      time_updated: TimeUpdatedSchema.exactOptional(),
      item: IdReadOnlySchema.exactOptional(),
      location: IdReadOnlySchema.exactOptional(),
      proximity: ProximitySchema.exactOptional(),
      technology: TechnologySchema.exactOptional(),
    }),
  )
  .output(
    z.intersection(
      ResponseEnvelopeSchema,
      z.object({ results: z.array(PresenceSchema).exactOptional() }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPresencesId = os
  .route({
    method: 'GET',
    path: '/presences/{id}',
    tags: ['presences'],
    summary: 'Get presence',
    successDescription: 'A JSON object containing the presence',
  })
  .input(z.object({ id: z.string() }))
  .output(PresenceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
