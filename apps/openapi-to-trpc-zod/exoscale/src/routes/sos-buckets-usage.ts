import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SosBucketUsageSchema } from '../components'

const t = initTRPC.create()

export const sosBucketsUsageRouter = t.router({
  getSosBucketsUsage: t.procedure
    .output(z.object({ 'sos-buckets-usage': z.array(SosBucketUsageSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
