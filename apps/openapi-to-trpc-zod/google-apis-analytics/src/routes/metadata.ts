import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ColumnsSchema } from '../components'

const t = initTRPC.create()

export const metadataRouter = t.router({
  getMetadataReportTypeColumns: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        reportType: z.string(),
      }),
    )
    .output(ColumnsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
