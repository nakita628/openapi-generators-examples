import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  ShieldListContentRequestSchema,
  ShieldListSchema,
  ShieldListsCreateSchema,
  ShieldListsSchema,
} from '../components'

const t = initTRPC.create()

export const shieldListsRouter = t.router({
  getShieldLists: t.procedure.output(Schema.toStandardSchemaV1(ShieldListsSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postShieldLists: t.procedure
    .input(Schema.toStandardSchemaV1(ShieldListsCreateSchema))
    .output(Schema.toStandardSchemaV1(ShieldListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShieldListsShieldListId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ shield_list_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ShieldListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putShieldListsShieldListId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shield_list_id: Schema.String,
          name: Schema.String.annotate({
            description: 'The name of the shield list.',
            jsonSchemaExamples: ['My Shield List'],
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional description of Shield List.',
              jsonSchemaExamples: ['A list of things that are shielded'],
            }),
          ),
          content: (() => {
            const M0 = ShieldListContentRequestSchema
            const M1 = Schema.Unknown.annotate({
              description:
                'Specifies the type of elements in this Shield List and includes the elements themselves.\nIt is not possible to update Integration Shield Lists by Public API.',
            })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ShieldListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteShieldListsShieldListId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ shield_list_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
