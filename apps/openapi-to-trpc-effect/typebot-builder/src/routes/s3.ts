import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const s3Router = t.router({
  getS3PrivateRest: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ rest: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
