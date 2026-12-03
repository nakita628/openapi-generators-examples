import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SksClusterDeprecatedResourceSchema } from '../components'

const t = initTRPC.create()

export const sksClusterDeprecatedResourcesRouter = t.router({
  getSksClusterDeprecatedResourcesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(SksClusterDeprecatedResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
