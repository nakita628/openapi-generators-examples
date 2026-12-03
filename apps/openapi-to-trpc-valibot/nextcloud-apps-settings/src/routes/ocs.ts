import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DeclarativeFormSchema, OCSMetaSchema } from '../components'

const t = initTRPC.create()

export const ocsRouter = t.router({
  postOcsV2PhpSettingsApiDeclarativeValue: t.procedure
    .input(
      v.object({
        app: v.pipe(v.string(), v.description('ID of the app')),
        formId: v.pipe(v.string(), v.description('ID of the form')),
        fieldId: v.pipe(v.string(), v.description('ID of the field')),
        value: v.pipe(v.object({}), v.description('Value to be saved')),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpSettingsApiDeclarativeValueSensitive: t.procedure
    .input(
      v.object({
        app: v.pipe(v.string(), v.description('ID of the app')),
        formId: v.pipe(v.string(), v.description('ID of the form')),
        fieldId: v.pipe(v.string(), v.description('ID of the field')),
        value: v.pipe(v.object({}), v.description('Value to be saved')),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpSettingsApiDeclarativeForms: t.procedure
    .output(
      v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(DeclarativeFormSchema) }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
