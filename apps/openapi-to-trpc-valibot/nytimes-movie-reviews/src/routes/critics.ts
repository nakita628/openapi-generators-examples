import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CriticSchema } from '../components'

const t = initTRPC.create()

export const criticsRouter = t.router({
  getCriticsResourceTypeJson: t.procedure
    .input(v.object({ 'resource-type': v.string() }))
    .output(
      v.partial(
        v.object({
          copyright: v.string(),
          num_results: v.pipe(v.number(), v.integer()),
          results: v.array(CriticSchema),
          status: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
