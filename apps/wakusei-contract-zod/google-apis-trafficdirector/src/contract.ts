import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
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
        nodeMatchers: z
          .array(NodeMatcherSchema)
          .meta({
            description:
              'Management server can use these match criteria to identify clients. The match follows OR semantics.',
          })
          .exactOptional(),
      }),
    )
    .output(ClientStatusResponseSchema),
}
