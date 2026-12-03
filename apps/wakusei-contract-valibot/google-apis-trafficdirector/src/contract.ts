import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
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
        nodeMatchers: v.optional(
          v.pipe(
            v.array(NodeMatcherSchema),
            v.description(
              'Management server can use these match criteria to identify clients. The match follows OR semantics.',
            ),
          ),
        ),
      }),
    )
    .output(ClientStatusResponseSchema),
}
