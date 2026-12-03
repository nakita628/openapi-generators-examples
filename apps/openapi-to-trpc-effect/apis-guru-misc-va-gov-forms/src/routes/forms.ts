import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { FormShowSchema, FormsIndexSchema } from '../components'

const t = initTRPC.create()

export const formsRouter = t.router({
  getForms: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.Array(FormsIndexSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormsFormName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ form_name: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: FormShowSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
