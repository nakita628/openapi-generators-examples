import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ApiKeyParamSchema, EmailResponseSchema } from '../components'

const t = initTRPC.create()

export const emailsRouter = t.router({
  getEmails: t.procedure
    .input(v.object({ api_key: ApiKeyParamSchema, query: v.string() }))
    .output(EmailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
