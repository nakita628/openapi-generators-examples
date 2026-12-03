import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GlobalGetScriptContextContextSchema } from '../components'

const t = initTRPC.create()

export const scriptContextRouter = t.router({
  getScriptContext: t.procedure
    .output(z.object({ contexts: z.array(GlobalGetScriptContextContextSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
