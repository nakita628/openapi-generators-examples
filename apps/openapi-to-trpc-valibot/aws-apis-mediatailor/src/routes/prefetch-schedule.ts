import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreatePrefetchScheduleResponseSchema,
  DeletePrefetchScheduleResponseSchema,
  GetPrefetchScheduleResponseSchema,
  ListOfAvailMatchingCriteriaSchema,
  ListPrefetchSchedulesResponseSchema,
  MapOfStringSchema,
  TimestampUnixSchema,
} from '../components'

const t = initTRPC.create()

export const prefetchScheduleRouter = t.router({
  getPrefetchSchedulePlaybackConfigurationNameName: t.procedure
    .input(v.object({ Name: v.string(), PlaybackConfigurationName: v.string() }))
    .output(GetPrefetchScheduleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrefetchSchedulePlaybackConfigurationNameName: t.procedure
    .input(
      v.object({
        Name: v.string(),
        PlaybackConfigurationName: v.string(),
        Consumption: v.pipe(
          v.partial(
            v.object({
              AvailMatchingCriteria: v.intersect([
                ListOfAvailMatchingCriteriaSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'If you only want MediaTailor to insert prefetched ads into avails (ad breaks) that match specific dynamic variables, such as <code>scte.event_id</code>, set the avail matching criteria.',
                  ),
                ),
              ]),
              EndTime: v.intersect([
                TimestampUnixSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "The time when MediaTailor no longer considers the prefetched ads for use in an ad break. MediaTailor automatically deletes prefetch schedules no less than seven days after the end time. If you'd like to manually delete the prefetch schedule, you can call <code>DeletePrefetchSchedule</code>.",
                  ),
                ),
              ]),
              StartTime: v.intersect([
                TimestampUnixSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "The time when prefetched ads are considered for use in an ad break. If you don't specify <code>StartTime</code>, the prefetched ads are available after MediaTailor retrives them from the ad decision server.",
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'A complex type that contains settings that determine how and when that MediaTailor places prefetched ads into upcoming ad breaks.',
          ),
        ),
        Retrieval: v.pipe(
          v.partial(
            v.object({
              DynamicVariables: v.intersect([
                MapOfStringSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>The dynamic variables to use for substitution during prefetch requests to the ad decision server (ADS).</p> <p>You initially configure <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/variables.html">dynamic variables</a> for the ADS URL when you set up your playback configuration. When you specify <code>DynamicVariables</code> for prefetch retrieval, MediaTailor includes the dynamic variables in the request to the ADS.</p>',
                  ),
                ),
              ]),
              EndTime: v.intersect([
                TimestampUnixSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The time when prefetch retrieval ends for the ad break. Prefetching will be attempted for manifest requests that occur at or before this time.',
                  ),
                ),
              ]),
              StartTime: v.intersect([
                TimestampUnixSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The time when prefetch retrievals can start for this break. Ad prefetching will be attempted for manifest requests that occur at or after this time. Defaults to the current time. If not specified, the prefetch retrieval starts as soon as possible.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'A complex type that contains settings governing when MediaTailor prefetches ads, and which dynamic variables that MediaTailor includes in the request to the ad decision server.',
          ),
        ),
        StreamId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An optional stream identifier that MediaTailor uses to prefetch ads for multiple streams that use the same playback configuration. If <code>StreamId</code> is specified, MediaTailor returns all of the prefetch schedules with an exact match on <code>StreamId</code>. If not specified, MediaTailor returns all of the prefetch schedules for the playback configuration, regardless of <code>StreamId</code>.',
            ),
          ),
        ),
      }),
    )
    .output(CreatePrefetchScheduleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePrefetchSchedulePlaybackConfigurationNameName: t.procedure
    .input(v.object({ Name: v.string(), PlaybackConfigurationName: v.string() }))
    .output(DeletePrefetchScheduleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrefetchSchedulePlaybackConfigurationName: t.procedure
    .input(
      v.object({
        PlaybackConfigurationName: v.string(),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        StreamId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An optional filtering parameter whereby MediaTailor filters the prefetch schedules to include only specific streams.',
            ),
          ),
        ),
      }),
    )
    .output(ListPrefetchSchedulesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
