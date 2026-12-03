import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const deployementstrategiesRouter = t.router({
  deleteDeployementstrategiesDeploymentStrategyId: t.procedure
    .input(
      v.object({
        DeploymentStrategyId: v.pipe(
          v.string(),
          v.regex(/(^[a-z0-9]{4,7}$|^AppConfig\.[A-Za-z0-9]{9,40}$)/),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
