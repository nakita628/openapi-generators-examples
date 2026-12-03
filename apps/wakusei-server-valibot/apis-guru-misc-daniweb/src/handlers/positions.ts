import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  EndpointDeletePositionsIDSchema,
  EndpointPatchPositionsIDSchema,
  EndpointPostPositionsSchema,
} from '../components'

export const postPositions = os
  .route({
    method: 'POST',
    path: '/positions',
    tags: ['positions'],
    description: "Update the OAuth'ed end user's Curriculum Vitae by adding a position.",
    successDescription: 'Valid Response',
  })
  .output(EndpointPostPositionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePositionsID = os
  .route({
    method: 'DELETE',
    path: '/positions/{ID}',
    tags: ['positions'],
    description: "Remove an item from the OAuth'ed end user's Curriculum Vitae.",
    successDescription: 'Valid Response',
  })
  .input(
    v.object({
      ID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
    }),
  )
  .output(EndpointDeletePositionsIDSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPositionsID = os
  .route({
    method: 'PATCH',
    path: '/positions/{ID}',
    tags: ['positions'],
    description:
      "Update the OAuth'ed end user's Curriculum Vitae by modifying an existing position.",
    successDescription: 'Valid Response',
  })
  .input(
    v.object({
      ID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
    }),
  )
  .output(EndpointPatchPositionsIDSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
