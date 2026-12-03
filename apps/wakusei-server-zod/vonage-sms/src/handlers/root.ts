import { os } from '@orpc/server'
import * as z from 'zod'
import { ErrorSchema, SMSSchema } from '../components'

export const postFormat = os
  .route({
    method: 'POST',
    path: '/{format}',
    summary: 'Send an SMS',
    description: 'Send an outbound SMS from your Vonage account',
    successDescription: 'Success',
  })
  .input(
    z.object({
      format: z
        .enum(['json', 'xml'])
        .default('json')
        .meta({ examples: ['json'] }),
    }),
  )
  .output(z.xor([SMSSchema, ErrorSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
