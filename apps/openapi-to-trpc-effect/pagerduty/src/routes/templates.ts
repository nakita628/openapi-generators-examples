import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  EditableTemplateSchema,
  PaginationSchema,
  RenderedTemplateSchema,
  StatusUpdateTemplateInputSchema,
  TemplateSchema,
} from '../components'

const t = initTRPC.create()

export const templatesRouter = t.router({
  getTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          total: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          query: Schema.optionalKey(Schema.String),
          template_type: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('status_update')),
          ),
          sort_by: Schema.Literals([
            'name',
            'name:asc',
            'name:desc',
            'created_at',
            'created_at:asc',
            'created_at:desc',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('created_at:asc'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = PaginationSchema
          const M1 = Schema.Struct({ templates: Schema.Array(TemplateSchema) })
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
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplates: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ template: EditableTemplateSchema })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ template: TemplateSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ template: TemplateSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTemplatesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, template: EditableTemplateSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ template: TemplateSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTemplatesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesIdRender: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, body: Schema.Union([StatusUpdateTemplateInputSchema]) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RenderedTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesFields: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.Array(
            Schema.Struct({
              data_type: Schema.optionalKey(
                Schema.Literals([
                  'boolean',
                  'integer',
                  'float',
                  'string',
                  'datetime',
                  'url',
                ]).annotate({
                  description: 'The kind of data the template field is allowed to contain.',
                }),
              ),
              default_value: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'The default value of the template field.',
                }),
              ),
              description: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'A short description of the template field.',
                }),
              ),
              domain_name: Schema.optionalKey(
                Schema.Struct({
                  order: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  summary: Schema.optionalKey(Schema.String),
                }),
              ),
              example: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'An example value for the template field.',
                }),
              ),
              keyword: Schema.optionalKey(Schema.NullOr(Schema.String)),
              summary: Schema.optionalKey(
                Schema.String.annotate({ description: 'A short summary of the template field.' }),
              ),
              type: Schema.optionalKey(
                Schema.Literals(['standard_field', 'custom_field']).annotate({
                  description: 'The type of template field.',
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
