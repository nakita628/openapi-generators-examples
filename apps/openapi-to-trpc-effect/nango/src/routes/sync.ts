import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const syncRouter = t.router({
  postSyncTrigger: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          provider_config_key: Schema.String.annotate({
            description: 'The ID of the integration that you established within Nango.',
          }),
          connection_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the connection. If omitted, the syncs will be triggered for all relevant connections.',
            }),
          ),
          syncs: Schema.Union([
            Schema.Array(
              Schema.String.annotate({
                description: 'Sync name',
                jsonSchemaExamples: ['github-issues'],
              }),
            ).annotate({
              description:
                'A list of sync names that you wish to pause. If empty, all syncs are triggered',
            }),
            Schema.Array(
              Schema.Struct({
                name: Schema.String.annotate({ description: 'The name of the sync' }),
                variant: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The variant name' }),
                ),
              }).annotate({
                jsonSchemaExamples: [{ name: 'github-issues', variant: 'custom-variant' }],
              }),
            ).annotate({
              description:
                'A list of sync object (with a name and variant properties) that you wish to trigger. If empty, all syncs are triggered',
            }),
          ]),
          opts: Schema.optionalKey(
            Schema.Struct({
              reset: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If true, clears the checkpoint and lastSyncDate before triggering the sync, causing it to start fresh.',
                }),
              ),
              emptyCache: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If true, deletes all cached records associated with the sync before triggering. Must be used with reset=true.',
                }),
              ),
            }).annotate({ description: 'Options for triggering the sync.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.Boolean })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncStart: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          provider_config_key: Schema.String.annotate({
            description: 'The ID of the integration that you established within Nango.',
          }),
          connection_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the connection. If omitted, the syncs will be started for all relevant connections.',
            }),
          ),
          syncs: Schema.Union([
            Schema.Array(
              Schema.String.annotate({
                description: 'Sync name',
                jsonSchemaExamples: ['github-issues'],
              }),
            ).annotate({
              description:
                'A list of sync names that you wish to start. If empty, all syncs are triggered',
            }),
            Schema.Array(
              Schema.Struct({
                name: Schema.String.annotate({ description: 'The name of the sync' }),
                variant: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The variant name' }),
                ),
              }).annotate({
                jsonSchemaExamples: [{ name: 'github-issues', variant: 'custom-variant' }],
              }),
            ).annotate({
              description:
                'A list of sync object (with a name and variant properties) that you wish to start.',
            }),
          ]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.Boolean })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPause: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          provider_config_key: Schema.String.annotate({
            description: 'The ID of the integration that you established within Nango.',
          }),
          connection_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the connection. If omitted, the syncs will be paused for all relevant connections.',
            }),
          ),
          syncs: Schema.Union([
            Schema.Array(
              Schema.String.annotate({
                description: 'Sync name',
                jsonSchemaExamples: ['github-issues'],
              }),
            ).annotate({
              description:
                'A list of sync names that you wish to pause. If empty, all syncs are triggered',
            }),
            Schema.Array(
              Schema.Struct({
                name: Schema.String.annotate({ description: 'The name of the sync' }),
                variant: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The variant name' }),
                ),
              }).annotate({
                jsonSchemaExamples: [{ name: 'github-issues', variant: 'custom-variant' }],
              }),
            ).annotate({
              description:
                'A list of sync object (with a name and variant properties) that you wish to start.',
            }),
          ]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.Boolean })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSyncStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          provider_config_key: Schema.String,
          syncs: Schema.String,
          connection_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          syncs: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The unique identifier for the sync.' }),
                ),
                connection_id: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The ID of the connection' }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The name of the sync.' }),
                ),
                variant: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The variant of the sync.' }),
                ),
                status: Schema.optionalKey(
                  Schema.Literals(['RUNNING', 'PAUSED', 'STOPPED', 'SUCCESS', 'ERROR']).annotate({
                    description: 'The current status of the sync.',
                  }),
                ),
                type: Schema.optionalKey(
                  Schema.Literals(['INCREMENTAL', 'INITIAL']).annotate({
                    description: 'The most recent sync type completed',
                    jsonSchemaDeprecated: true,
                  }),
                ),
                finishedAt: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'ISO string of the most recently completed sync',
                  }),
                ),
                nextScheduledSyncAt: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'ISO string of the next scheduled sync time',
                  }),
                ),
                frequency: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The execution frequency of the sync' }),
                ),
                latestResult: Schema.optionalKey(
                  Schema.Struct({}).annotate({
                    description:
                      'Additional information regarding the latest result of the sync. Contains a model name with added, updated and deleted records',
                  }),
                ),
                recordCount: Schema.optionalKey(
                  Schema.Struct({}).annotate({
                    description: 'Total count of records for each model synced by the sync',
                  }),
                ),
                checkpoint: Schema.optionalKey(
                  Schema.Union([Schema.Struct({}), Schema.Null]).annotate({
                    description:
                      'Last checkpoint saved during sync execution. Null if no checkpoint exists.',
                  }),
                ),
              }),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncNameVariantVariant: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          variant: Schema.String,
          provider_config_key: Schema.String.annotate({
            description: 'The integration ID used when creating the connection',
          }),
          connection_id: Schema.String.annotate({
            description: 'The ID of the connection to create the sync variant for',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            description: 'The unique identifier for the created sync variant',
          }),
          name: Schema.String.annotate({ description: 'The name of the sync' }),
          variant: Schema.String.annotate({ description: 'The name of the variant' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSyncNameVariantVariant: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          variant: Schema.String,
          provider_config_key: Schema.String.annotate({
            description: 'The integration ID used when creating the connection',
          }),
          connection_id: Schema.String.annotate({
            description: 'The ID of the connection the sync variant belongs to',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          success: Schema.Boolean.annotate({
            description: 'Indicates if the deletion was successful',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSyncUpdateConnectionFrequency: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          provider_config_key: Schema.String.annotate({
            description: 'The ID of the integration you established within Nango',
          }),
          connection_id: Schema.String.annotate({ description: 'The ID of the connection' }),
          sync_name: Schema.String.annotate({
            description: 'The name of the sync you want to update',
          }),
          sync_variant: Schema.optionalKey(
            Schema.String.annotate({ description: 'The variant of the sync you want to update' }),
          ),
          frequency: Schema.Union([Schema.String, Schema.Null]).annotate({
            description:
              "The frequency you want to set (ex: 'every hour'). Set null to revert to the default frequency. Uses the https://github.com/vercel/ms notations. Min frequency: 30 seconds.",
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          frequency: Schema.optionalKey(
            Schema.String.annotate({ description: 'The updated frequency value' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
