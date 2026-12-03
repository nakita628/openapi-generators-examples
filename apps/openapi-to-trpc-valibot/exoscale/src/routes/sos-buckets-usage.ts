import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SosBucketUsageSchema } from '../components'

const t = initTRPC.create()

export const sosBucketsUsageRouter = t.router({
  getSosBucketsUsage: t.procedure
    .output(v.partial(v.object({ 'sos-buckets-usage': v.array(SosBucketUsageSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
