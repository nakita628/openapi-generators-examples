import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { ClientStatusResponseSchema, NodeMatcherSchema } from './components'

export const contract = {
  postV2DiscoveryClientStatus: oc
    .route({
      method: 'POST',
      path: '/v2/discovery:client_status',
      tags: ['discovery'],
      successDescription: 'Successful response',
    })
    .input(
      type({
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
        'nodeMatchers?': type(NodeMatcherSchema)
          .array()
          .describe(
            'Management server can use these match criteria to identify clients. The match follows OR semantics.',
          ),
      }),
    )
    .output(ClientStatusResponseSchema),
}
