import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GenericResponseSchema } from '../components'

const t = initTRPC.create()

export const reindexRouter = t.router({
  putReindex: t.procedure.output(Schema.toStandardSchemaV1(GenericResponseSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
