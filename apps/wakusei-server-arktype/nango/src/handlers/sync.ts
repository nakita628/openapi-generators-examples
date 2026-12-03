import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      provider_config_key: type('string').describe(
        'The ID of the integration that you established within Nango.',
      ),
      'connection_id?': type('string').describe(
        'The ID of the connection. If omitted, the syncs will be triggered for all relevant connections.',
      ),
      syncs: type(
        type(type('string').describe('Sync name'))
          .array()
          .describe(
            'A list of sync names that you wish to pause. If empty, all syncs are triggered',
          ),
      ).or(
        type(
          type({
            name: type('string').describe('The name of the sync'),
            'variant?': type('string').describe('The variant name'),
          }),
        )
          .array()
          .describe(
            'A list of sync object (with a name and variant properties) that you wish to trigger. If empty, all syncs are triggered',
          ),
      ),
      'opts?': type({
        'reset?': type('boolean').describe(
          'If true, clears the checkpoint and lastSyncDate before triggering the sync, causing it to start fresh.',
        ),
        'emptyCache?': type('boolean').describe(
          'If true, deletes all cached records associated with the sync before triggering. Must be used with reset=true.',
        ),
      }).describe('Options for triggering the sync.'),
    }),
  )
  .output(type({ success: 'boolean' }))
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
    type({
      provider_config_key: type('string').describe(
        'The ID of the integration that you established within Nango.',
      ),
      'connection_id?': type('string').describe(
        'The ID of the connection. If omitted, the syncs will be started for all relevant connections.',
      ),
      syncs: type(
        type(type('string').describe('Sync name'))
          .array()
          .describe(
            'A list of sync names that you wish to start. If empty, all syncs are triggered',
          ),
      ).or(
        type(
          type({
            name: type('string').describe('The name of the sync'),
            'variant?': type('string').describe('The variant name'),
          }),
        )
          .array()
          .describe(
            'A list of sync object (with a name and variant properties) that you wish to start.',
          ),
      ),
    }),
  )
  .output(type({ success: 'boolean' }))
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
    type({
      provider_config_key: type('string').describe(
        'The ID of the integration that you established within Nango.',
      ),
      'connection_id?': type('string').describe(
        'The ID of the connection. If omitted, the syncs will be paused for all relevant connections.',
      ),
      syncs: type(
        type(type('string').describe('Sync name'))
          .array()
          .describe(
            'A list of sync names that you wish to pause. If empty, all syncs are triggered',
          ),
      ).or(
        type(
          type({
            name: type('string').describe('The name of the sync'),
            'variant?': type('string').describe('The variant name'),
          }),
        )
          .array()
          .describe(
            'A list of sync object (with a name and variant properties) that you wish to start.',
          ),
      ),
    }),
  )
  .output(type({ success: 'boolean' }))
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
    type({
      provider_config_key: type('string'),
      syncs: type('string'),
      'connection_id?': type('string'),
    }),
  )
  .output(
    type({
      'syncs?': type(
        type({
          'id?': type('string').describe('The unique identifier for the sync.'),
          'connection_id?': type('string').describe('The ID of the connection'),
          'name?': type('string').describe('The name of the sync.'),
          'variant?': type('string').describe('The variant of the sync.'),
          'status?': type("'RUNNING' | 'PAUSED' | 'STOPPED' | 'SUCCESS' | 'ERROR'").describe(
            'The current status of the sync.',
          ),
          'type?': type("'INCREMENTAL' | 'INITIAL'").describe(
            'The most recent sync type completed',
          ),
          'finishedAt?': type('string').describe('ISO string of the most recently completed sync'),
          'nextScheduledSyncAt?': type('string').describe(
            'ISO string of the next scheduled sync time',
          ),
          'frequency?': type('string').describe('The execution frequency of the sync'),
          'latestResult?': type({}).describe(
            'Additional information regarding the latest result of the sync. Contains a model name with added, updated and deleted records',
          ),
          'recordCount?': type({}).describe(
            'Total count of records for each model synced by the sync',
          ),
          'checkpoint?': type(type({}))
            .or('null')
            .describe('Last checkpoint saved during sync execution. Null if no checkpoint exists.'),
        }),
      ).array(),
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
    type({
      name: type('string'),
      variant: type('string'),
      provider_config_key: type('string').describe(
        'The integration ID used when creating the connection',
      ),
      connection_id: type('string').describe(
        'The ID of the connection to create the sync variant for',
      ),
    }),
  )
  .output(
    type({
      id: type('string').describe('The unique identifier for the created sync variant'),
      name: type('string').describe('The name of the sync'),
      variant: type('string').describe('The name of the variant'),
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
    type({
      name: type('string'),
      variant: type('string'),
      provider_config_key: type('string').describe(
        'The integration ID used when creating the connection',
      ),
      connection_id: type('string').describe(
        'The ID of the connection the sync variant belongs to',
      ),
    }),
  )
  .output(type({ success: type('boolean').describe('Indicates if the deletion was successful') }))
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
    type({
      provider_config_key: type('string').describe(
        'The ID of the integration you established within Nango',
      ),
      connection_id: type('string').describe('The ID of the connection'),
      sync_name: type('string').describe('The name of the sync you want to update'),
      'sync_variant?': type('string').describe('The variant of the sync you want to update'),
      frequency: type('string | null').describe(
        "The frequency you want to set (ex: 'every hour'). Set null to revert to the default frequency. Uses the https://github.com/vercel/ms notations. Min frequency: 30 seconds.",
      ),
    }),
  )
  .output(type({ 'frequency?': type('string').describe('The updated frequency value') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
