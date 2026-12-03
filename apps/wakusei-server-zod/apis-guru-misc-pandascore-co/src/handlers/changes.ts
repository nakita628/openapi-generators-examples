import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ChangeIncidentsSchema,
  IncidentModifiedAtSchema,
  TypeOverChangeIncidentsSchema,
  VideogameOverChangeIncidentsSchema,
} from '../components'

export const getChanges = os
  .route({
    method: 'GET',
    path: '/changes',
    tags: ['Incidents'],
    summary: 'List changes',
    description:
      'Get the latest updates.\n\nThis endpoint only provides the latest change for an object. It does not keep track of previous changes.',
    successDescription: 'A list of changed entities',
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
      type: TypeOverChangeIncidentsSchema.exactOptional(),
      since: IncidentModifiedAtSchema.exactOptional(),
      videogame: VideogameOverChangeIncidentsSchema.exactOptional(),
    }),
  )
  .output(ChangeIncidentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
