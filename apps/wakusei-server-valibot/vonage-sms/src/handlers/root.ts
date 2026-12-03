import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      format: v.pipe(
        v.optional(v.picklist(['json', 'xml']), 'json'),
        v.metadata({ examples: ['json'] }),
      ),
    }),
  )
  .output(v.union([SMSSchema, ErrorSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
