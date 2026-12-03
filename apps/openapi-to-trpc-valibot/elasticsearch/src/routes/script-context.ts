import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GlobalGetScriptContextContextSchema } from '../components'

const t = initTRPC.create()

export const scriptContextRouter = t.router({
  getScriptContext: t.procedure
    .output(v.object({ contexts: v.array(GlobalGetScriptContextContextSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
