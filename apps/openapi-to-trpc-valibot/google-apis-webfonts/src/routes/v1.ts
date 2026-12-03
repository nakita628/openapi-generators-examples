import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { WebfontListSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Webfonts: t.procedure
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
          capability: v.array(v.picklist(['CAPABILITY_UNSPECIFIED', 'WOFF2', 'VF'])),
          family: v.array(v.string()),
          sort: v.picklist(['SORT_UNDEFINED', 'ALPHA', 'DATE', 'POPULARITY', 'STYLE', 'TRENDING']),
          subset: v.string(),
        }),
      ),
    )
    .output(WebfontListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
