import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ColumnsSchema } from '../components'

const t = initTRPC.create()

export const metadataRouter = t.router({
  getMetadataReportTypeColumns: t.procedure
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        reportType: v.string(),
      }),
    )
    .output(ColumnsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
