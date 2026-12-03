import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const syncRouter = t.router({
  postSyncTrigger: t.procedure
    .input(
      v.object({
        provider_config_key: v.pipe(
          v.string(),
          v.description('The ID of the integration that you established within Nango.'),
        ),
        connection_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the connection. If omitted, the syncs will be triggered for all relevant connections.',
            ),
          ),
        ),
        syncs: v.union([
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.description('Sync name'),
                v.metadata({ examples: ['github-issues'] }),
              ),
            ),
            v.description(
              'A list of sync names that you wish to pause. If empty, all syncs are triggered',
            ),
          ),
          v.pipe(
            v.array(
              v.pipe(
                v.object({
                  name: v.pipe(v.string(), v.description('The name of the sync')),
                  variant: v.optional(v.pipe(v.string(), v.description('The variant name'))),
                }),
                v.metadata({ examples: [{ name: 'github-issues', variant: 'custom-variant' }] }),
              ),
            ),
            v.description(
              'A list of sync object (with a name and variant properties) that you wish to trigger. If empty, all syncs are triggered',
            ),
          ),
        ]),
        opts: v.optional(
          v.pipe(
            v.partial(
              v.object({
                reset: v.pipe(
                  v.boolean(),
                  v.description(
                    'If true, clears the checkpoint and lastSyncDate before triggering the sync, causing it to start fresh.',
                  ),
                ),
                emptyCache: v.pipe(
                  v.boolean(),
                  v.description(
                    'If true, deletes all cached records associated with the sync before triggering. Must be used with reset=true.',
                  ),
                ),
              }),
            ),
            v.description('Options for triggering the sync.'),
          ),
        ),
      }),
    )
    .output(v.object({ success: v.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncStart: t.procedure
    .input(
      v.object({
        provider_config_key: v.pipe(
          v.string(),
          v.description('The ID of the integration that you established within Nango.'),
        ),
        connection_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the connection. If omitted, the syncs will be started for all relevant connections.',
            ),
          ),
        ),
        syncs: v.union([
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.description('Sync name'),
                v.metadata({ examples: ['github-issues'] }),
              ),
            ),
            v.description(
              'A list of sync names that you wish to start. If empty, all syncs are triggered',
            ),
          ),
          v.pipe(
            v.array(
              v.pipe(
                v.object({
                  name: v.pipe(v.string(), v.description('The name of the sync')),
                  variant: v.optional(v.pipe(v.string(), v.description('The variant name'))),
                }),
                v.metadata({ examples: [{ name: 'github-issues', variant: 'custom-variant' }] }),
              ),
            ),
            v.description(
              'A list of sync object (with a name and variant properties) that you wish to start.',
            ),
          ),
        ]),
      }),
    )
    .output(v.object({ success: v.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPause: t.procedure
    .input(
      v.object({
        provider_config_key: v.pipe(
          v.string(),
          v.description('The ID of the integration that you established within Nango.'),
        ),
        connection_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the connection. If omitted, the syncs will be paused for all relevant connections.',
            ),
          ),
        ),
        syncs: v.union([
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.description('Sync name'),
                v.metadata({ examples: ['github-issues'] }),
              ),
            ),
            v.description(
              'A list of sync names that you wish to pause. If empty, all syncs are triggered',
            ),
          ),
          v.pipe(
            v.array(
              v.pipe(
                v.object({
                  name: v.pipe(v.string(), v.description('The name of the sync')),
                  variant: v.optional(v.pipe(v.string(), v.description('The variant name'))),
                }),
                v.metadata({ examples: [{ name: 'github-issues', variant: 'custom-variant' }] }),
              ),
            ),
            v.description(
              'A list of sync object (with a name and variant properties) that you wish to start.',
            ),
          ),
        ]),
      }),
    )
    .output(v.object({ success: v.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSyncStatus: t.procedure
    .input(
      v.object({
        provider_config_key: v.string(),
        syncs: v.string(),
        connection_id: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          syncs: v.array(
            v.partial(
              v.object({
                id: v.pipe(v.string(), v.description('The unique identifier for the sync.')),
                connection_id: v.pipe(v.string(), v.description('The ID of the connection')),
                name: v.pipe(v.string(), v.description('The name of the sync.')),
                variant: v.pipe(v.string(), v.description('The variant of the sync.')),
                status: v.pipe(
                  v.picklist(['RUNNING', 'PAUSED', 'STOPPED', 'SUCCESS', 'ERROR']),
                  v.description('The current status of the sync.'),
                ),
                type: v.pipe(
                  v.picklist(['INCREMENTAL', 'INITIAL']),
                  v.description('The most recent sync type completed'),
                  v.metadata({ deprecated: true }),
                ),
                finishedAt: v.pipe(
                  v.string(),
                  v.description('ISO string of the most recently completed sync'),
                ),
                nextScheduledSyncAt: v.pipe(
                  v.string(),
                  v.description('ISO string of the next scheduled sync time'),
                ),
                frequency: v.pipe(v.string(), v.description('The execution frequency of the sync')),
                latestResult: v.pipe(
                  v.object({}),
                  v.description(
                    'Additional information regarding the latest result of the sync. Contains a model name with added, updated and deleted records',
                  ),
                ),
                recordCount: v.pipe(
                  v.object({}),
                  v.description('Total count of records for each model synced by the sync'),
                ),
                checkpoint: v.pipe(
                  v.union([v.object({}), v.null()]),
                  v.description(
                    'Last checkpoint saved during sync execution. Null if no checkpoint exists.',
                  ),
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
      v.object({
        name: v.string(),
        variant: v.string(),
        provider_config_key: v.pipe(
          v.string(),
          v.description('The integration ID used when creating the connection'),
        ),
        connection_id: v.pipe(
          v.string(),
          v.description('The ID of the connection to create the sync variant for'),
        ),
      }),
    )
    .output(
      v.object({
        id: v.pipe(v.string(), v.description('The unique identifier for the created sync variant')),
        name: v.pipe(v.string(), v.description('The name of the sync')),
        variant: v.pipe(v.string(), v.description('The name of the variant')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSyncNameVariantVariant: t.procedure
    .input(
      v.object({
        name: v.string(),
        variant: v.string(),
        provider_config_key: v.pipe(
          v.string(),
          v.description('The integration ID used when creating the connection'),
        ),
        connection_id: v.pipe(
          v.string(),
          v.description('The ID of the connection the sync variant belongs to'),
        ),
      }),
    )
    .output(
      v.object({
        success: v.pipe(v.boolean(), v.description('Indicates if the deletion was successful')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSyncUpdateConnectionFrequency: t.procedure
    .input(
      v.object({
        provider_config_key: v.pipe(
          v.string(),
          v.description('The ID of the integration you established within Nango'),
        ),
        connection_id: v.pipe(v.string(), v.description('The ID of the connection')),
        sync_name: v.pipe(v.string(), v.description('The name of the sync you want to update')),
        sync_variant: v.optional(
          v.pipe(v.string(), v.description('The variant of the sync you want to update')),
        ),
        frequency: v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            "The frequency you want to set (ex: 'every hour'). Set null to revert to the default frequency. Uses the https://github.com/vercel/ms notations. Min frequency: 30 seconds.",
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({ frequency: v.pipe(v.string(), v.description('The updated frequency value')) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
