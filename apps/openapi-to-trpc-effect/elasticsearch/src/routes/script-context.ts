import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GlobalGetScriptContextContextSchema } from '../components'

const t = initTRPC.create()

export const scriptContextRouter = t.router({
  getScriptContext: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ contexts: Schema.Array(GlobalGetScriptContextContextSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
