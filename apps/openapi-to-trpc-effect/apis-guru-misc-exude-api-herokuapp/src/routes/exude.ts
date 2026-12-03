import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ExudeResponseBeanSchema } from '../components'

const t = initTRPC.create()

export const exudeRouter = t.router({
  postExudeTypeData: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String })))
    .output(Schema.toStandardSchemaV1(ExudeResponseBeanSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExudeTypeFile: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String })))
    .output(Schema.toStandardSchemaV1(ExudeResponseBeanSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
