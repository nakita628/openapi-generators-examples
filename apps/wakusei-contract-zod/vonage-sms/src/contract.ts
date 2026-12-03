import { oc } from '@orpc/contract'
import * as z from 'zod'
import { ErrorSchema, SMSSchema } from './components'

export const contract = {
  postFormat: oc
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
    .output(z.xor([SMSSchema, ErrorSchema])),
}
