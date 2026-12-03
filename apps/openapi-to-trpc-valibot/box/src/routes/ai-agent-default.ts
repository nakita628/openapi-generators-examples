import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AiAgentSchema } from '../components'

const t = initTRPC.create()

export const aiAgentDefaultRouter = t.router({
  getAiAgentDefault: t.procedure
    .input(
      v.object({
        mode: v.picklist(['ask', 'text_gen', 'extract', 'extract_structured']),
        language: v.optional(v.string()),
        model: v.optional(v.string()),
      }),
    )
    .output(AiAgentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
