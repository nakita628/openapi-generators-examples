import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ApiKeyParamSchema, EmailResponseSchema } from '../components'

const t = initTRPC.create()

export const emailsRouter = t.router({
  getEmails: t.procedure
    .input(z.object({ api_key: ApiKeyParamSchema, query: z.string() }))
    .output(EmailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
