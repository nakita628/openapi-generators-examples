import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  CreateSchemaSchema,
  ListSchemasResponseSchema,
  SchemaInfoSchema,
  SecurablePropertiesMapSchema,
} from '../components'

const t = initTRPC.create()

export const schemasRouter = t.router({
  getSchemas: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          catalog_name: Schema.String,
          max_results: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32(), Schema.isLessThanOrEqualTo(1000)),
          ),
          page_token: Schema.optionalKey(Schema.String),
          include_browse: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListSchemasResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSchemas: t.procedure
    .input(Schema.toStandardSchemaV1(CreateSchemaSchema))
    .output(Schema.toStandardSchemaV1(SchemaInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchemasFullName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          full_name: Schema.String,
          include_browse: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SchemaInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSchemasFullName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ full_name: Schema.String, force: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSchemasFullName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          full_name: Schema.String,
          owner: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Username of the new owner. The user must already exist.',
            }),
          ),
          comment: Schema.optionalKey(
            Schema.String.annotate({ description: 'User-provided free-form text description.' }),
          ),
          properties: Schema.optionalKey(SecurablePropertiesMapSchema),
          new_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'New name for the schema.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SchemaInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
