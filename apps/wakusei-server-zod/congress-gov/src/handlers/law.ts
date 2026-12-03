import { os } from '@orpc/server'
import * as z from 'zod'
import { LawNumberSchema, LawSchema } from '../components'

export const getLawCongress = os
  .route({
    method: 'GET',
    path: '/law/{congress}',
    tags: ['bill'],
    summary: 'Returns a list of laws filtered by the specified congress.',
    description: 'Returns a list of laws filtered by the specified congress.',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      congress: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(119),
      ),
      format: z.enum(['xml', 'json']).default('xml').exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(LawSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLawCongressLawType = os
  .route({
    method: 'GET',
    path: '/law/{congress}/{lawType}',
    tags: ['bill'],
    summary:
      'Returns a list of laws filtered by specified congress and law type (public or private).',
    description:
      'Returns a list of laws filtered by specified congress and law type (public or private).',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      congress: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(119),
      ),
      lawType: z.string(),
      format: z.enum(['xml', 'json']).default('xml').exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(LawSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLawCongressLawTypeLawNumber = os
  .route({
    method: 'GET',
    path: '/law/{congress}/{lawType}/{lawNumber}',
    tags: ['bill'],
    summary:
      'Returns a law filtered by specified congress, law type (public or private), and law number.',
    description:
      'Returns a law filtered by specified congress, law type (public or private), and law number.',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      congress: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(119),
      ),
      lawType: z.string(),
      lawNumber: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      format: z.enum(['xml', 'json']).default('xml').exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(LawNumberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
