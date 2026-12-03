import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SearchResponseSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1EntitiesSearch: t.procedure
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
        ids: z.array(z.string()).exactOptional(),
        indent: z.boolean().exactOptional(),
        languages: z.array(z.string()).exactOptional(),
        limit: z.int().exactOptional(),
        prefix: z.boolean().exactOptional(),
        query: z.string().exactOptional(),
        types: z.array(z.string()).exactOptional(),
      }),
    )
    .output(SearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
