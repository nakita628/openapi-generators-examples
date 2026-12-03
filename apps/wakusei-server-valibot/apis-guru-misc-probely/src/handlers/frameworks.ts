import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      length: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      ordering: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-changed'] }))),
      search: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        count: PaginationCountSchema,
        length: PaginationLengthSchema,
        page: PaginationPageSchema,
        page_total: PaginationPageTotalSchema,
        results: v.pipe(v.array(FrameworkSchema), v.description('Framework objects')),
      }),
    ),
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
  .input(v.object({ id: IdSchema }))
  .output(FrameworkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
