import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AdditionIncidentsSchema,
  IncidentModifiedAtSchema,
  TypeOverAdditionIncidentsSchema,
  VideogameOverAdditionIncidentsSchema,
} from '../components'

export const getAdditions = os
  .route({
    method: 'GET',
    path: '/additions',
    tags: ['Incidents'],
    summary: 'List additions',
    description: 'Get the latest additions.\n\nThis endpoint only shows unchanged objects.',
    successDescription: 'A list of created entities',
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
      type: TypeOverAdditionIncidentsSchema.exactOptional(),
      since: IncidentModifiedAtSchema.exactOptional(),
      videogame: VideogameOverAdditionIncidentsSchema.exactOptional(),
    }),
  )
  .output(AdditionIncidentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
