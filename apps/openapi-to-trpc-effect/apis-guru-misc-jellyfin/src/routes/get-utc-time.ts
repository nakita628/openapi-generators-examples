import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UtcTimeResponseSchema } from '../components'

const t = initTRPC.create()

export const GetUtcTimeRouter = t.router({
  getGetUtcTime: t.procedure.output(Schema.toStandardSchemaV1(UtcTimeResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
