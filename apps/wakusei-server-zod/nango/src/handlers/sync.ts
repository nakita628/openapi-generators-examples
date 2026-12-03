import { os } from '@orpc/server'
import * as z from 'zod'

export const postSyncTrigger = os
  .route({
    method: 'POST',
    path: '/sync/trigger',
    summary: 'Trigger a sync',
    description:
      'Triggers an additional, one-off execution of specified sync(s) (for a given connection or all applicable connections if no connection is specified).',
    successDescription: 'Successfully triggered the sync',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSyncStart = os
  .route({
    method: 'POST',
    path: '/sync/start',
    summary: 'Start a sync',
    description:
      'Starts the schedule of specified sync(s) for a given connection or all applicable connections if no connection is specified. Upon starting the schedule, the sync will execute immediately and then continue to run at the specified frequency. If the schedule was already started, this will have no effect.',
    successDescription: 'Successfully started the sync',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSyncPause = os
  .route({
    method: 'POST',
    path: '/sync/pause',
    summary: 'Pause a sync',
    description:
      'Pauses the schedule of specified sync(s) for a given connection or all applicable connections if no connection is specified.',
    successDescription: 'Successfully paused the sync',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSyncStatus = os
  .route({
    method: 'GET',
    path: '/sync/status',
    summary: 'Get sync status',
    description:
      'Get the status of specified sync(s) (for a given connection or all applicable connections if no connection is specified)',
    successDescription: 'Successfully returned a list of syncs and their status',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSyncNameVariantVariant = os
  .route({
    method: 'POST',
    path: '/sync/{name}/variant/{variant}',
    summary: 'Create sync variant',
    description: 'Creates a new sync variant for a specific connection',
    successDescription: 'Successfully created the sync variant',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSyncNameVariantVariant = os
  .route({
    method: 'DELETE',
    path: '/sync/{name}/variant/{variant}',
    summary: 'Delete sync variant',
    description: 'Deletes a sync variant for a specific connection',
    successDescription: 'Successfully deleted the sync variant',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSyncUpdateConnectionFrequency = os
  .route({
    method: 'PUT',
    path: '/sync/update-connection-frequency',
    summary: 'Update sync frequency',
    description:
      "Override a sync's default frequency for a specific connection, or revert to the default frequency.",
    successDescription: 'Successfully updated the frequency',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
