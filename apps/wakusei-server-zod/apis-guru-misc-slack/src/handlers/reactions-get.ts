import { os } from '@orpc/server'
import * as z from 'zod'

export const getReactionsGet = os
  .route({
    method: 'GET',
    path: '/reactions.get',
    tags: ['reactions'],
    description: 'Gets reactions for an item.',
    successDescription: 'Typical success response',
  })
  .input(
    z.object({
      token: z.string(),
      channel: z.string().exactOptional(),
      file: z.string().exactOptional(),
      file_comment: z.string().exactOptional(),
      full: z.stringbool().exactOptional(),
      timestamp: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({}).meta({ description: 'Schema for successful response from reactions.get method' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
