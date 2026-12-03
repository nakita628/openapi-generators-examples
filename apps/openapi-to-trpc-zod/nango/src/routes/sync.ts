import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const syncRouter = t.router({
  postSyncTrigger: t.procedure
    .input(
      z.object({
        provider_config_key: z
          .string()
          .meta({ description: 'The ID of the integration that you established within Nango.' }),
        connection_id: z
          .string()
          .meta({
            description:
              'The ID of the connection. If omitted, the syncs will be triggered for all relevant connections.',
          })
          .exactOptional(),
        syncs: z.xor([
          z
            .array(z.string().meta({ description: 'Sync name', examples: ['github-issues'] }))
            .meta({
              description:
                'A list of sync names that you wish to pause. If empty, all syncs are triggered',
            }),
          z
            .array(
              z
                .object({
                  name: z.string().meta({ description: 'The name of the sync' }),
                  variant: z.string().meta({ description: 'The variant name' }).exactOptional(),
                })
                .meta({ examples: [{ name: 'github-issues', variant: 'custom-variant' }] }),
            )
            .meta({
              description:
                'A list of sync object (with a name and variant properties) that you wish to trigger. If empty, all syncs are triggered',
            }),
        ]),
        opts: z
          .object({
            reset: z
              .boolean()
              .meta({
                description:
                  'If true, clears the checkpoint and lastSyncDate before triggering the sync, causing it to start fresh.',
              })
              .exactOptional(),
            emptyCache: z
              .boolean()
              .meta({
                description:
                  'If true, deletes all cached records associated with the sync before triggering. Must be used with reset=true.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Options for triggering the sync.' })
          .exactOptional(),
      }),
    )
    .output(z.object({ success: z.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncStart: t.procedure
    .input(
      z.object({
        provider_config_key: z
          .string()
          .meta({ description: 'The ID of the integration that you established within Nango.' }),
        connection_id: z
          .string()
          .meta({
            description:
              'The ID of the connection. If omitted, the syncs will be started for all relevant connections.',
          })
          .exactOptional(),
        syncs: z.xor([
          z
            .array(z.string().meta({ description: 'Sync name', examples: ['github-issues'] }))
            .meta({
              description:
                'A list of sync names that you wish to start. If empty, all syncs are triggered',
            }),
          z
            .array(
              z
                .object({
                  name: z.string().meta({ description: 'The name of the sync' }),
                  variant: z.string().meta({ description: 'The variant name' }).exactOptional(),
                })
                .meta({ examples: [{ name: 'github-issues', variant: 'custom-variant' }] }),
            )
            .meta({
              description:
                'A list of sync object (with a name and variant properties) that you wish to start.',
            }),
        ]),
      }),
    )
    .output(z.object({ success: z.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPause: t.procedure
    .input(
      z.object({
        provider_config_key: z
          .string()
          .meta({ description: 'The ID of the integration that you established within Nango.' }),
        connection_id: z
          .string()
          .meta({
            description:
              'The ID of the connection. If omitted, the syncs will be paused for all relevant connections.',
          })
          .exactOptional(),
        syncs: z.xor([
          z
            .array(z.string().meta({ description: 'Sync name', examples: ['github-issues'] }))
            .meta({
              description:
                'A list of sync names that you wish to pause. If empty, all syncs are triggered',
            }),
          z
            .array(
              z
                .object({
                  name: z.string().meta({ description: 'The name of the sync' }),
                  variant: z.string().meta({ description: 'The variant name' }).exactOptional(),
                })
                .meta({ examples: [{ name: 'github-issues', variant: 'custom-variant' }] }),
            )
            .meta({
              description:
                'A list of sync object (with a name and variant properties) that you wish to start.',
            }),
        ]),
      }),
    )
    .output(z.object({ success: z.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSyncStatus: t.procedure
    .input(
      z.object({
        provider_config_key: z.string(),
        syncs: z.string(),
        connection_id: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        syncs: z
          .array(
            z.object({
              id: z
                .string()
                .meta({ description: 'The unique identifier for the sync.' })
                .exactOptional(),
              connection_id: z
                .string()
                .meta({ description: 'The ID of the connection' })
                .exactOptional(),
              name: z.string().meta({ description: 'The name of the sync.' }).exactOptional(),
              variant: z.string().meta({ description: 'The variant of the sync.' }).exactOptional(),
              status: z
                .enum(['RUNNING', 'PAUSED', 'STOPPED', 'SUCCESS', 'ERROR'])
                .meta({ description: 'The current status of the sync.' })
                .exactOptional(),
              type: z
                .enum(['INCREMENTAL', 'INITIAL'])
                .meta({ description: 'The most recent sync type completed', deprecated: true })
                .exactOptional(),
              finishedAt: z
                .string()
                .meta({ description: 'ISO string of the most recently completed sync' })
                .exactOptional(),
              nextScheduledSyncAt: z
                .string()
                .meta({ description: 'ISO string of the next scheduled sync time' })
                .exactOptional(),
              frequency: z
                .string()
                .meta({ description: 'The execution frequency of the sync' })
                .exactOptional(),
              latestResult: z
                .object({})
                .meta({
                  description:
                    'Additional information regarding the latest result of the sync. Contains a model name with added, updated and deleted records',
                })
                .exactOptional(),
              recordCount: z
                .object({})
                .meta({ description: 'Total count of records for each model synced by the sync' })
                .exactOptional(),
              checkpoint: z
                .union([z.object({}), z.null()])
                .meta({
                  description:
                    'Last checkpoint saved during sync execution. Null if no checkpoint exists.',
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncNameVariantVariant: t.procedure
    .input(
      z.object({
        name: z.string(),
        variant: z.string(),
        provider_config_key: z
          .string()
          .meta({ description: 'The integration ID used when creating the connection' }),
        connection_id: z
          .string()
          .meta({ description: 'The ID of the connection to create the sync variant for' }),
      }),
    )
    .output(
      z.object({
        id: z.string().meta({ description: 'The unique identifier for the created sync variant' }),
        name: z.string().meta({ description: 'The name of the sync' }),
        variant: z.string().meta({ description: 'The name of the variant' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSyncNameVariantVariant: t.procedure
    .input(
      z.object({
        name: z.string(),
        variant: z.string(),
        provider_config_key: z
          .string()
          .meta({ description: 'The integration ID used when creating the connection' }),
        connection_id: z
          .string()
          .meta({ description: 'The ID of the connection the sync variant belongs to' }),
      }),
    )
    .output(
      z.object({
        success: z.boolean().meta({ description: 'Indicates if the deletion was successful' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSyncUpdateConnectionFrequency: t.procedure
    .input(
      z.object({
        provider_config_key: z
          .string()
          .meta({ description: 'The ID of the integration you established within Nango' }),
        connection_id: z.string().meta({ description: 'The ID of the connection' }),
        sync_name: z.string().meta({ description: 'The name of the sync you want to update' }),
        sync_variant: z
          .string()
          .meta({ description: 'The variant of the sync you want to update' })
          .exactOptional(),
        frequency: z
          .union([z.string(), z.null()])
          .meta({
            description:
              "The frequency you want to set (ex: 'every hour'). Set null to revert to the default frequency. Uses the https://github.com/vercel/ms notations. Min frequency: 30 seconds.",
          }),
      }),
    )
    .output(
      z.object({
        frequency: z.string().meta({ description: 'The updated frequency value' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
