import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const seerRouter = t.router({
  getSeerModels: t.procedure
    .output(
      v.pipe(
        v.object({
          models: v.pipe(v.array(v.string()), v.description('Names of the LLM models Seer uses')),
        }),
        v.description('Response containing list of actively used LLM model names from Seer.'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
