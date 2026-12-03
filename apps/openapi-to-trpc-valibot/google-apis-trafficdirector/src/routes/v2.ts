import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ClientStatusResponseSchema, NodeMatcherSchema } from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  postV2DiscoveryClientStatus: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          nodeMatchers: v.pipe(
            v.array(NodeMatcherSchema),
            v.description(
              'Management server can use these match criteria to identify clients. The match follows OR semantics.',
            ),
          ),
        }),
      ),
    )
    .output(ClientStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
