import { os } from '@orpc/server'
import * as z from 'zod'
import { ActionCollectionSchema } from '../components'

export const getPermissions = os
  .route({
    method: 'GET',
    path: '/permissions',
    tags: ['Permission'],
    summary: 'List permissions',
    description: 'Get a list of permissions.\n\n*New in version 2.1.0*\n',
    successDescription: 'Success.',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(100)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
    }),
  )
  .output(ActionCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
