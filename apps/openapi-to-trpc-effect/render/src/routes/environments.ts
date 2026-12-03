import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  CidrBlockAndDescriptionSchema,
  EnvironmentPOSTInputSchema,
  EnvironmentSchema,
  EnvironmentWithCursorSchema,
  NetworkIsolationEnabledSchema,
  ProtectedStatusSchema,
} from '../components'

const t = initTRPC.create()

export const environmentsRouter = t.router({
  getEnvironments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.Array(Schema.String)),
          projectId: Schema.Array(Schema.String),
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
    .output(Schema.toStandardSchemaV1(Schema.Array(EnvironmentWithCursorSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnvironments: t.procedure
    .input(Schema.toStandardSchemaV1(EnvironmentPOSTInputSchema))
    .output(Schema.toStandardSchemaV1(EnvironmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnvironmentsEnvironmentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ environmentId: Schema.String })))
    .output(Schema.toStandardSchemaV1(EnvironmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEnvironmentsEnvironmentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ environmentId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEnvironmentsEnvironmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environmentId: Schema.String,
          name: Schema.optionalKey(Schema.String),
          networkIsolationEnabled: Schema.optionalKey(NetworkIsolationEnabledSchema),
          protectedStatus: Schema.optionalKey(ProtectedStatusSchema),
          ipAllowList: Schema.optionalKey(Schema.Array(CidrBlockAndDescriptionSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EnvironmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnvironmentsEnvironmentIdResources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environmentId: Schema.String,
          resourceIds: Schema.Array(
            Schema.String.annotate({
              description:
                'The ID of an env group, a service, a Postgres database, or a Redis instance',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EnvironmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEnvironmentsEnvironmentIdResources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environmentId: Schema.String,
          resourceIds: Schema.Array(
            Schema.String.annotate({
              description:
                'The ID of an env group, a service, a Postgres database, or a Redis instance',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
