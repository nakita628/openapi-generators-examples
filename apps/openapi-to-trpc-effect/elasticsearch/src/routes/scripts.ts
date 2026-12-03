import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  GlobalScriptsPainlessExecutePainlessContextSchema,
  GlobalScriptsPainlessExecutePainlessContextSetupSchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesDurationSchema,
  TypesIdSchema,
  TypesNameSchema,
  TypesScriptSchema,
  TypesStoredScriptSchema,
} from '../components'

const t = initTRPC.create()

export const scriptsRouter = t.router({
  getScriptsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TypesIdSchema,
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _id: TypesIdSchema,
          found: Schema.Boolean,
          script: Schema.optionalKey(TypesStoredScriptSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putScriptsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TypesIdSchema,
          context: Schema.optionalKey(TypesNameSchema),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          script: TypesStoredScriptSchema.annotate({
            description: 'The script or search template, its parameters, and its language.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScriptsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TypesIdSchema,
          context: Schema.optionalKey(TypesNameSchema),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          script: TypesStoredScriptSchema.annotate({
            description: 'The script or search template, its parameters, and its language.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScriptsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TypesIdSchema,
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putScriptsIdContext: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TypesIdSchema,
          context: TypesNameSchema,
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          script: TypesStoredScriptSchema.annotate({
            description: 'The script or search template, its parameters, and its language.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScriptsIdContext: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TypesIdSchema,
          context: TypesNameSchema,
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          script: TypesStoredScriptSchema.annotate({
            description: 'The script or search template, its parameters, and its language.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScriptsPainlessExecute: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          context: GlobalScriptsPainlessExecutePainlessContextSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('painless_test')),
          ).annotate({
            description:
              'The context that the script should run in.\nNOTE: Result ordering in the field contexts is not guaranteed.',
          }),
          context_setup: Schema.optionalKey(
            GlobalScriptsPainlessExecutePainlessContextSetupSchema.annotate({
              description:
                'Additional parameters for the `context`.\nNOTE: This parameter is required for all contexts except `painless_test`, which is the default if no value is provided for `context`.',
            }),
          ),
          script: Schema.optionalKey(
            TypesScriptSchema.annotate({ description: 'The Painless script to run.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ result: Schema.Struct({}) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScriptsPainlessExecute: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          context: GlobalScriptsPainlessExecutePainlessContextSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('painless_test')),
          ).annotate({
            description:
              'The context that the script should run in.\nNOTE: Result ordering in the field contexts is not guaranteed.',
          }),
          context_setup: Schema.optionalKey(
            GlobalScriptsPainlessExecutePainlessContextSetupSchema.annotate({
              description:
                'Additional parameters for the `context`.\nNOTE: This parameter is required for all contexts except `painless_test`, which is the default if no value is provided for `context`.',
            }),
          ),
          script: Schema.optionalKey(
            TypesScriptSchema.annotate({ description: 'The Painless script to run.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ result: Schema.Struct({}) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
