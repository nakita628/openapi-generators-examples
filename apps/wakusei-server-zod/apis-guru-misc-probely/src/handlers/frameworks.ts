import { os } from '@orpc/server'
import * as z from 'zod'
import {
  FrameworkSchema,
  IdSchema,
  PaginationCountSchema,
  PaginationLengthSchema,
  PaginationPageSchema,
  PaginationPageTotalSchema,
} from '../components'

export const getFrameworks = os
  .route({
    method: 'GET',
    path: '/frameworks/',
    tags: ['Frameworks'],
    summary: 'List frameworks',
    successDescription: 'Framework list',
  })
  .input(
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      length: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(10)
        .exactOptional(),
      ordering: z
        .string()
        .meta({ examples: ['-changed'] })
        .exactOptional(),
      search: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      count: PaginationCountSchema.exactOptional(),
      length: PaginationLengthSchema.exactOptional(),
      page: PaginationPageSchema.exactOptional(),
      page_total: PaginationPageTotalSchema.exactOptional(),
      results: z.array(FrameworkSchema).meta({ description: 'Framework objects' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFrameworksId = os
  .route({
    method: 'GET',
    path: '/frameworks/{id}/',
    tags: ['Frameworks'],
    summary: 'Retrieve framework',
    successDescription: 'Framework object',
  })
  .input(z.object({ id: IdSchema }))
  .output(FrameworkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
