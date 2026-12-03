import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ReportSchema } from '../components'

const t = initTRPC.create()

export const checkRouter = t.router({
  postCheck: t.procedure.input(Schema.toStandardSchemaV1(ReportSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
