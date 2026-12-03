import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  GetTargetResourceTypeResponseSchema,
  ListTargetResourceTypesResponseSchema,
} from '../components'

export const getTargetResourceTypesResourceType = os
  .route({
    method: 'GET',
    path: '/targetResourceTypes/{resourceType}',
    description: 'Gets information about the specified resource type.',
    successDescription: 'Success',
  })
  .input(v.object({ resourceType: v.pipe(v.string(), v.regex(/[\S]+/), v.maxCodePoints(128)) }))
  .output(GetTargetResourceTypeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTargetResourceTypes = os
  .route({
    method: 'GET',
    path: '/targetResourceTypes',
    description: 'Lists the target resource types.',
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
  .output(ListTargetResourceTypesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
