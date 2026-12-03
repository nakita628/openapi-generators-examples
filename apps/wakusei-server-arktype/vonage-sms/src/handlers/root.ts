import { os } from '@orpc/server'
import { type } from 'arktype'
import { ErrorSchema, SMSSchema } from '../components'

export const postFormat = os
  .route({
    method: 'POST',
    path: '/{format}',
    summary: 'Send an SMS',
    description: 'Send an outbound SMS from your Vonage account',
    successDescription: 'Success',
  })
  .input(type({ format: type("'json' | 'xml'") }))
  .output(type(SMSSchema).or(ErrorSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
