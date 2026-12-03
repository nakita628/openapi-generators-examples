import { os } from '@orpc/server'
import * as z from 'zod'
import {
  IncidentModifiedAtSchema,
  IncidentsSchema,
  TypeOverIncidentsSchema,
  VideogameOverIncidentsSchema,
} from '../components'

export const getIncidents = os
  .route({
    method: 'GET',
    path: '/incidents',
    tags: ['Incidents'],
    summary: 'List changes, additions and deletions',
    description:
      ' Get the latest updates and additions.\n\nThis endpoint only provides the latest incident for an object. It does not keep track of previous incidents.',
    successDescription: 'A list of created or updated entities',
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
      type: TypeOverIncidentsSchema.exactOptional(),
      since: IncidentModifiedAtSchema.exactOptional(),
      videogame: VideogameOverIncidentsSchema.exactOptional(),
    }),
  )
  .output(IncidentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
