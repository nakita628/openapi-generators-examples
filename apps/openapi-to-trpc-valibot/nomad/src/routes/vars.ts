import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { VariableMetadataSchema } from '../components'

const t = initTRPC.create()

export const varsRouter = t.router({
  getVars: t.procedure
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
    .output(v.array(VariableMetadataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
