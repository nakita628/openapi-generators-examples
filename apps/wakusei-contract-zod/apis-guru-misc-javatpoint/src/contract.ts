import { oc } from '@orpc/contract'
import * as z from 'zod'
import { MessageSchema } from './components'

export const contract = {
  postV1ParentMessagesSend: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/messages:send',
      tags: ['projects'],
      description: 'Send a message to specified target (a registration token, topic or condition).',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        message: MessageSchema.exactOptional(),
        validateOnly: z
          .boolean()
          .meta({
            description: 'Flag for testing the request without actually delivering the message.',
          })
          .exactOptional(),
      }),
    )
    .output(MessageSchema),
}
