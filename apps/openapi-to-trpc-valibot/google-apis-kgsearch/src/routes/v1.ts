import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SearchResponseSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1EntitiesSearch: t.procedure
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
          ids: v.array(v.string()),
          indent: v.boolean(),
          languages: v.array(v.string()),
          limit: v.pipe(v.number(), v.integer()),
          prefix: v.boolean(),
          query: v.string(),
          types: v.array(v.string()),
        }),
      ),
    )
    .output(SearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
