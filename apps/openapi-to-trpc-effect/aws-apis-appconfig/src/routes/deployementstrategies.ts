import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const deployementstrategiesRouter = t.router({
  deleteDeployementstrategiesDeploymentStrategyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DeploymentStrategyId: Schema.String.check(
            Schema.isPattern(/(^[a-z0-9]{4,7}$|^AppConfig\.[A-Za-z0-9]{9,40}$)/),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
