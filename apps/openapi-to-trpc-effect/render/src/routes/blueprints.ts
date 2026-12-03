import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { BlueprintWithCursorSchema, SyncWithCursorSchema } from '../components'

const t = initTRPC.create()

export const blueprintsRouter = t.router({
  getBlueprints: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ownerId: Schema.optionalKey(Schema.Array(Schema.String)),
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
    .output(Schema.toStandardSchemaV1(Schema.Array(BlueprintWithCursorSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBlueprintsValidate: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          valid: Schema.Boolean.annotate({
            description:
              'If `true`, the Blueprint validated successfully. If `false`, at least one validation error occurred.',
          }),
          errors: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                path: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The path to the field with the error (e.g., `services[0].plan`)',
                  }),
                ),
                error: Schema.String.annotate({ description: 'The error message' }),
                line: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'The line number in the YAML file (1-indexed)',
                  }),
                ),
                column: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'The column number in the YAML file (1-indexed)',
                  }),
                ),
              }),
            ).annotate({
              description: 'A list of validation errors. Only present if `valid` is `false`.',
            }),
          ),
          plan: Schema.optionalKey(
            Schema.Struct({
              services: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'The names of services that would be created as part of the Blueprint.',
                }),
              ),
              databases: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'The names of Render Postgres databases that would be created as part of the Blueprint.',
                }),
              ),
              keyValue: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'The names of Render Key Value instances that would be created as part of the Blueprint.',
                }),
              ),
              envGroups: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'The names of environment groups that would be created as part of the Blueprint.',
                }),
              ),
              workflows: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'The names of workflows that would be created as part of the Blueprint.',
                }),
              ),
              totalActions: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'The total number of actions that would be performed by the Blueprint. In addition to created resources, this includes modifications to individual configuration fields.',
                }),
              ),
            }).annotate({
              description:
                'A summary of the resources that would be created as part of the Blueprint. Only present if `valid` is `true`.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBlueprintsBlueprintId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          blueprintId: Schema.String.check(Schema.isPattern(/^exs-[0-9a-z]{20}$/)).annotate({
            jsonSchemaExamples: ['exs-cph1rs3idesc73a2b2mg'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Paths1blueprints1BlueprintIdParameters0Schema,
          ownerId: Schema.String.annotate({
            description: 'ID of the workspace that owns this Blueprint.',
          }),
          name: Schema.String,
          status: Schema.Literals(['created', 'paused', 'in_sync', 'syncing', 'error']).annotate({
            description: 'A Blueprint has status `created` until its first Sync is approved.',
          }),
          autoSync: Schema.suspend(
            () =>
              Paths1blueprints1BlueprintIdPatchRequestBodyContentApplication1jsonSchemaPropertiesAutoSync,
          ),
          repo: Schema.String,
          branch: Schema.String,
          path: Schema.suspend(
            () =>
              Paths1blueprints1BlueprintIdPatchRequestBodyContentApplication1jsonSchemaPropertiesPath,
          ),
          lastSync: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          resources: Schema.Array(
            Schema.Struct({
              id: Schema.String,
              name: Schema.String,
              type: Schema.Literals([
                'static_site',
                'web_service',
                'private_service',
                'background_worker',
                'cron_job',
                'redis',
                'key_value',
                'postgres',
                'environment_group',
                'build_source',
                'workflow',
              ]).annotate({ description: 'type of the resource (ex. web_service or postgres)' }),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBlueprintsBlueprintId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          blueprintId: Schema.String.check(Schema.isPattern(/^exs-[0-9a-z]{20}$/)).annotate({
            jsonSchemaExamples: ['exs-cph1rs3idesc73a2b2mg'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBlueprintsBlueprintId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          blueprintId: Schema.String.check(Schema.isPattern(/^exs-[0-9a-z]{20}$/)).annotate({
            jsonSchemaExamples: ['exs-cph1rs3idesc73a2b2mg'],
          }),
          name: Schema.optionalKey(Schema.String),
          autoSync: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Configuration value that controls whether or not this blueprint will be re-synced on each git push to the configured branch.\nEven when true, autoSync will not apply when the blueprint has the Created status, which indicates its first sync has not yet been approved.\nOther conditions, such as a locked workspace, can also prevent automatic syncing even when this is true.\n',
            }),
          ),
          path: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Path to the Blueprint file in the repository',
              jsonSchemaExamples: ['render.yaml'],
            }),
          ),
          branch: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description:
                'The Git branch to read the Blueprint file from. Requires Blueprint onboarding early access.\nThe branch must contain a Blueprint file at the configured path.\nUpdating this field does not plan a sync.\n',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Paths1blueprints1BlueprintIdParameters0Schema,
          ownerId: Schema.String.annotate({
            description: 'ID of the workspace that owns this Blueprint.',
          }),
          name: Schema.String,
          status: Schema.suspend(
            () =>
              Paths1blueprints1BlueprintIdGetResponses200ContentApplication1jsonSchemaPropertiesStatus,
          ),
          autoSync: Schema.suspend(
            () =>
              Paths1blueprints1BlueprintIdPatchRequestBodyContentApplication1jsonSchemaPropertiesAutoSync,
          ),
          repo: Schema.String,
          branch: Schema.String,
          path: Schema.suspend(
            () =>
              Paths1blueprints1BlueprintIdPatchRequestBodyContentApplication1jsonSchemaPropertiesPath,
          ),
          lastSync: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBlueprintsBlueprintIdSyncs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
    .output(Schema.toStandardSchemaV1(Schema.Array(SyncWithCursorSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
