import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DeclarativeFormSchema, OCSMetaSchema } from '../components'

const t = initTRPC.create()

export const ocsRouter = t.router({
  postOcsV2PhpSettingsApiDeclarativeValue: t.procedure
    .input(
      z.object({
        app: z.string().meta({ description: 'ID of the app' }),
        formId: z.string().meta({ description: 'ID of the form' }),
        fieldId: z.string().meta({ description: 'ID of the field' }),
        value: z.object({}).meta({ description: 'Value to be saved' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpSettingsApiDeclarativeValueSensitive: t.procedure
    .input(
      z.object({
        app: z.string().meta({ description: 'ID of the app' }),
        formId: z.string().meta({ description: 'ID of the form' }),
        fieldId: z.string().meta({ description: 'ID of the field' }),
        value: z.object({}).meta({ description: 'Value to be saved' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpSettingsApiDeclarativeForms: t.procedure
    .output(
      z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(DeclarativeFormSchema) }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
