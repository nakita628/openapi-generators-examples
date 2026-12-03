import { os } from '@orpc/server'
import * as z from 'zod'
import { GetActionResponseSchema, ListActionsResponseSchema } from '../components'

export const getActionsId = os
  .route({
    method: 'GET',
    path: '/actions/{id}',
    description: 'Gets information about the specified FIS action.',
    successDescription: 'Success',
  })
  .input(z.object({ id: z.string().regex(/[\S]+/).max(128) }))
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
    z.object({
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      nextToken: z.string().regex(/[\S]+/).min(1).max(1024).exactOptional(),
    }),
  )
  .output(ListActionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
