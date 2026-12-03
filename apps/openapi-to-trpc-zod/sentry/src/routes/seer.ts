import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const seerRouter = t.router({
  getSeerModels: t.procedure
    .output(
      z
        .object({
          models: z.array(z.string()).meta({ description: 'Names of the LLM models Seer uses' }),
        })
        .meta({
          description: 'Response containing list of actively used LLM model names from Seer.',
        }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
