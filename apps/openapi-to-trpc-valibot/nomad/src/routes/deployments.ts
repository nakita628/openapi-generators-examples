import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DeploymentSchema } from '../components'

const t = initTRPC.create()

export const deploymentsRouter = t.router({
  getDeployments: t.procedure
    .input(
      v.partial(
        v.object({
          region: v.string(),
          namespace: v.string(),
          wait: v.string(),
          stale: v.string(),
          prefix: v.string(),
          per_page: v.pipe(v.number(), v.integer()),
          next_token: v.string(),
        }),
      ),
    )
    .output(v.array(DeploymentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
