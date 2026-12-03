import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AccountSchema } from '../components'

const t = initTRPC.create()

export const accountRouter = t.router({
  getAccount: t.procedure.output(Schema.toStandardSchemaV1(AccountSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
