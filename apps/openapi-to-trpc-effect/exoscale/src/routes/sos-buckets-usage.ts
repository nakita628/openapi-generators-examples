import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SosBucketUsageSchema } from '../components'

const t = initTRPC.create()

export const sosBucketsUsageRouter = t.router({
  getSosBucketsUsage: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sos-buckets-usage': Schema.optionalKey(Schema.Array(SosBucketUsageSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
