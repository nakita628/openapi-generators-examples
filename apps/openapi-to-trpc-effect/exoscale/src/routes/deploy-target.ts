import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeployTargetSchema } from '../components'

const t = initTRPC.create()

export const deployTargetRouter = t.router({
  getDeployTarget: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'deploy-targets': Schema.optionalKey(Schema.Array(DeployTargetSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeployTargetId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(DeployTargetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
