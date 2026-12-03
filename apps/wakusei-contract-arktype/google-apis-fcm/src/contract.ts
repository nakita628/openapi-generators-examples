import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        parent: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'message?': MessageSchema,
        'validateOnly?': type('boolean').describe(
          'Flag for testing the request without actually delivering the message.',
        ),
      }),
    )
    .output(MessageSchema),
}
