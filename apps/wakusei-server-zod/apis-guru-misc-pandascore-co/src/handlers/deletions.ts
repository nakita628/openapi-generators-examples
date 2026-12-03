import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DeletionIncidentsSchema,
  IncidentModifiedAtSchema,
  TypeOverDeletionIncidentsSchema,
  VideogameOverDeletionIncidentsSchema,
} from '../components'

export const getDeletions = os
  .route({
    method: 'GET',
    path: '/deletions',
    tags: ['Incidents'],
    summary: 'List deletions',
    description: 'Get the latest deleted documents',
    successDescription: 'A list of deleted entities',
  })
  .input(
    z.object({
      page: z
        .union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .default(1),
          z.strictObject({
            number: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1),
              )
              .default(1)
              .exactOptional(),
            size: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1).max(100),
              )
              .default(50)
              .exactOptional(),
          }),
        ])
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(50)
        .exactOptional(),
      type: TypeOverDeletionIncidentsSchema.exactOptional(),
      since: IncidentModifiedAtSchema.exactOptional(),
      videogame: VideogameOverDeletionIncidentsSchema.exactOptional(),
    }),
  )
  .output(DeletionIncidentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
