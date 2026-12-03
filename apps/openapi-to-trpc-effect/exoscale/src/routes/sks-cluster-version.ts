import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const sksClusterVersionRouter = t.router({
  getSksClusterVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'include-deprecated': Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'sks-cluster-versions': Schema.optionalKey(Schema.Array(Schema.String)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
