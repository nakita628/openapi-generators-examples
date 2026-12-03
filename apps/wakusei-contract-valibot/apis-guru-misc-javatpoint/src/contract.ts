import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        message: v.optional(MessageSchema),
        validateOnly: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Flag for testing the request without actually delivering the message.'),
          ),
        ),
      }),
    )
    .output(MessageSchema),
}
