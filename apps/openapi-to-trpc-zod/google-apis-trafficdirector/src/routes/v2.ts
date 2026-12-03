import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ClientStatusResponseSchema, NodeMatcherSchema } from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  postV2DiscoveryClientStatus: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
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
    .output(ClientStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
