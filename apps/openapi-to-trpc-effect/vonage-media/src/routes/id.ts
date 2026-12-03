import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { MediaSchema } from '../components'

const t = initTRPC.create()

export const idRouter = t.router({
  deleteId: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIdInfo: t.procedure.output(Schema.toStandardSchemaV1(MediaSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putIdInfo: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
