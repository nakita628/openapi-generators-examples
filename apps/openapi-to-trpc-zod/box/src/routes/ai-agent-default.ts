import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AiAgentSchema } from '../components'

const t = initTRPC.create()

export const aiAgentDefaultRouter = t.router({
  getAiAgentDefault: t.procedure
    .input(
      z.object({
        mode: z.enum(['ask', 'text_gen', 'extract', 'extract_structured']),
        language: z.string().exactOptional(),
        model: z.string().exactOptional(),
      }),
    )
    .output(AiAgentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
