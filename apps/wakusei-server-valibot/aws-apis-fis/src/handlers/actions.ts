import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetActionResponseSchema, ListActionsResponseSchema } from '../components'

export const getActionsId = os
  .route({
    method: 'GET',
    path: '/actions/{id}',
    description: 'Gets information about the specified FIS action.',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.pipe(v.string(), v.regex(/[\S]+/), v.maxCodePoints(128)) }))
  .output(GetActionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getActions = os
  .route({
    method: 'GET',
    path: '/actions',
    description: 'Lists the available FIS actions.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      nextToken: v.optional(
        v.pipe(v.string(), v.regex(/[\S]+/), v.minCodePoints(1), v.maxCodePoints(1024)),
      ),
    }),
  )
  .output(ListActionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
