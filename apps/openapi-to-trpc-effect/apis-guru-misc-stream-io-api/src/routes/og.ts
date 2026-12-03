import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetOGResponseSchema } from '../components'

const t = initTRPC.create()

export const ogRouter = t.router({
  getOg: t.procedure.output(Schema.toStandardSchemaV1(GetOGResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
