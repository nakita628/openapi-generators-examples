import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListS3BucketsResponseSchema } from '../components'

const t = initTRPC.create()

export const s3BucketsRouter = t.router({
  postS3Buckets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nextToken: Schema.optionalKey(
            Schema.String.annotate({ description: 'Reserved for future use.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListS3BucketsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
