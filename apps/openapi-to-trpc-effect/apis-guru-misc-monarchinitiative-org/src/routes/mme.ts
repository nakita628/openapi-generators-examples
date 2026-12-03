import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { MmeSchema } from '../components'

const t = initTRPC.create()

export const mmeRouter = t.router({
  postMmeDisease: t.procedure.input(Schema.toStandardSchemaV1(MmeSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMmeFly: t.procedure.input(Schema.toStandardSchemaV1(MmeSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMmeMouse: t.procedure.input(Schema.toStandardSchemaV1(MmeSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMmeNematode: t.procedure.input(Schema.toStandardSchemaV1(MmeSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMmeZebrafish: t.procedure.input(Schema.toStandardSchemaV1(MmeSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
