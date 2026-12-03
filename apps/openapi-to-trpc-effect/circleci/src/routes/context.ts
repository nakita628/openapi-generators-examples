import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ContextCreatedSchema,
  ContextListSchema,
  ContextProjectRestrictionsListSchema,
  ContextSchema,
  DeleteContextResponseSchema,
  DeleteEnvVarSchema,
  EnvVarListSchema,
  RestrictionCreatedSchema,
  RestrictionDeletedSchema,
  UpdateEnvVarSchema,
} from '../components'

const t = initTRPC.create()

export const contextRouter = t.router({
  getContext: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'owner-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          'owner-slug': Schema.optionalKey(Schema.String),
          'owner-type': Schema.optionalKey(Schema.Literals(['account', 'organization'])),
          'page-token': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContextListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContext: t.procedure
    .input(Schema.toStandardSchemaV1(ContextCreatedSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            id: Schema.String.check(Schema.isUUID()).annotate({
              description: 'The unique ID of the context.',
            }),
            name: Schema.String.annotate({ description: 'The user-defined name of the context.' }),
            created_at: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The date and time the context was created.',
              jsonSchemaExamples: ['2015-09-21T17:29:21.042Z'],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['id', 'name', 'created_at'].includes(key)),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContextContextId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ context_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContextSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContextContextId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ context_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteContextResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContextContextIdEnvironmentVariable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          context_id: Schema.String.check(Schema.isUUID()),
          'page-token': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EnvVarListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putContextContextIdEnvironmentVariableEnvVarName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          context_id: Schema.String.check(Schema.isUUID()),
          env_var_name: Schema.String,
          value: Schema.String.annotate({
            description: 'The value of the environment variable',
            jsonSchemaExamples: ['some-secret-value'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateEnvVarSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContextContextIdEnvironmentVariableEnvVarName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          context_id: Schema.String.check(Schema.isUUID()),
          env_var_name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteEnvVarSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContextContextIdRestrictions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ context_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContextProjectRestrictionsListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContextContextIdRestrictions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          context_id: Schema.String.check(Schema.isUUID()),
          restriction_type: Schema.optionalKey(
            Schema.Literals(['project', 'expression', 'group']).annotate({
              description: 'Type of the restriction.',
            }),
          ),
          restriction_value: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Value used to evaluate the restriction. If the `restriction_type`\nis `project`, this will be the project UUID. If the `restriction_type`\nis `expression`, this will be the expression rule.\n',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RestrictionCreatedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContextContextIdRestrictionsRestrictionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          context_id: Schema.String.check(Schema.isUUID()),
          restriction_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RestrictionDeletedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
