import { os } from '@orpc/server'
import * as z from 'zod'
import { ApiResponseSchema } from '../components'

export const getServices = os
  .route({
    method: 'GET',
    path: '/services',
    summary: 'Query the latest news',
    description: 'Get the current latest news to user',
  })
  .input(
    z.object({
      mobile: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.literal(1),
      ),
      funcs: z.literal('getLatestNewsForChatGPT'),
    }),
  )
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
