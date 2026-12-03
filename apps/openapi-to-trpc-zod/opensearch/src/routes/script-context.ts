import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CommonStringOrStringArraySchema, CoreGetScriptContextContextSchema } from '../components'

const t = initTRPC.create()

export const scriptContextRouter = t.router({
  getScriptContext: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.object({ contexts: z.array(CoreGetScriptContextContextSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
