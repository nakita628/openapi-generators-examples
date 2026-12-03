import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { LabelTemplateSchema } from '../components'

const t = initTRPC.create()

export const labelRouter = t.router({
  getLabelTemplates: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLabelTemplatesName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(LabelTemplateSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
