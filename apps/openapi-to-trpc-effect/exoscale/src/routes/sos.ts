import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const sosRouter = t.router({
  getSosBucketPresignedUrl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ bucket: Schema.String, key: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ url: Schema.optionalKey(Schema.String) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
