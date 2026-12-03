import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeclarativeFormSchema, OCSMetaSchema } from '../components'

const t = initTRPC.create()

export const ocsRouter = t.router({
  postOcsV2PhpSettingsApiDeclarativeValue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app: Schema.String.annotate({ description: 'ID of the app' }),
          formId: Schema.String.annotate({ description: 'ID of the form' }),
          fieldId: Schema.String.annotate({ description: 'ID of the field' }),
          value: Schema.Struct({}).annotate({ description: 'Value to be saved' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpSettingsApiDeclarativeValueSensitive: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app: Schema.String.annotate({ description: 'ID of the app' }),
          formId: Schema.String.annotate({ description: 'ID of the form' }),
          fieldId: Schema.String.annotate({ description: 'ID of the field' }),
          value: Schema.Struct({}).annotate({ description: 'Value to be saved' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpSettingsApiDeclarativeForms: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Array(DeclarativeFormSchema) }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
