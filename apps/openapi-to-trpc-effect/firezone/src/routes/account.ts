import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AccountResponseSchema } from '../components'

const t = initTRPC.create()

export const accountRouter = t.router({
  getAccount: t.procedure.output(Schema.toStandardSchemaV1(AccountResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
