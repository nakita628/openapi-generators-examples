import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { MotdMotdSchema } from '../components'

const t = initTRPC.create()

export const motdRouter = t.router({
  getMotd: t.procedure.output(Schema.toStandardSchemaV1(MotdMotdSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
