import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ReadyResponseSchema } from '../components'

const t = initTRPC.create()

export const readyRouter = t.router({
  getReady: t.procedure.output(Schema.toStandardSchemaV1(ReadyResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
