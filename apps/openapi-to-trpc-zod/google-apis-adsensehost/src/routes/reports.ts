import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ReportSchema } from '../components'

const t = initTRPC.create()

export const reportsRouter = t.router({
  getReports: t.procedure
    .input(
      z.object({
        alt: z.enum(['csv', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        startDate: z.string(),
        endDate: z.string(),
        dimension: z.array(z.string()).exactOptional(),
        filter: z.array(z.string()).exactOptional(),
        locale: z.string().exactOptional(),
        maxResults: z.int().min(0).max(50000).exactOptional(),
        metric: z.array(z.string()).exactOptional(),
        sort: z.array(z.string()).exactOptional(),
        startIndex: z.int().min(0).max(5000).exactOptional(),
      }),
    )
    .output(ReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
