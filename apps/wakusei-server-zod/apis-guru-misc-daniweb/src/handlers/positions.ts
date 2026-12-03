import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      ID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1),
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
    z.object({
      ID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1),
      ),
    }),
  )
  .output(EndpointPatchPositionsIDSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
