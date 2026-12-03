import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  AddUpdateEnvVarInputSchema,
  EnvGroupMetaSchema,
  EnvGroupPOSTInputSchema,
  EnvGroupSchema,
  EnvVarSchema,
  SecretFileSchema,
} from '../components'

const t = initTRPC.create()

export const envGroupsRouter = t.router({
  getEnvGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.Array(Schema.String)),
          createdBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          createdAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          updatedBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          updatedAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          ownerId: Schema.optionalKey(Schema.Array(Schema.String)),
          environmentId: Schema.optionalKey(Schema.Array(Schema.String)),
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(20)))
            .annotate({ description: 'Defaults to 20' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(EnvGroupMetaSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnvGroups: t.procedure
    .input(Schema.toStandardSchemaV1(EnvGroupPOSTInputSchema))
    .output(Schema.toStandardSchemaV1(EnvGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnvGroupsEnvGroupId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ envGroupId: Schema.String })))
    .output(Schema.toStandardSchemaV1(EnvGroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEnvGroupsEnvGroupId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ envGroupId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEnvGroupsEnvGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ envGroupId: Schema.String, name: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(EnvGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnvGroupsEnvGroupIdServicesServiceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ envGroupId: Schema.String, serviceId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EnvGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEnvGroupsEnvGroupIdServicesServiceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ envGroupId: Schema.String, serviceId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnvGroupsEnvGroupIdEnvVarsEnvVarKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ envGroupId: Schema.String, envVarKey: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EnvVarSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEnvGroupsEnvGroupIdEnvVarsEnvVarKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          envGroupId: Schema.String,
          envVarKey: Schema.String,
          body: AddUpdateEnvVarInputSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EnvGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEnvGroupsEnvGroupIdEnvVarsEnvVarKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ envGroupId: Schema.String, envVarKey: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnvGroupsEnvGroupIdSecretFilesEnvVarKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ envGroupId: Schema.String, envVarKey: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SecretFileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEnvGroupsEnvGroupIdSecretFilesEnvVarKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          envGroupId: Schema.String,
          envVarKey: Schema.String,
          content: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EnvGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEnvGroupsEnvGroupIdSecretFilesEnvVarKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ envGroupId: Schema.String, envVarKey: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
