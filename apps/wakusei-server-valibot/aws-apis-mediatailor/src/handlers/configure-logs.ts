import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ConfigureLogsForChannelResponseSchema,
  ConfigureLogsForPlaybackConfigurationResponseSchema,
  LogTypeSchema,
} from '../components'

export const putConfigureLogsChannel = os
  .route({
    method: 'PUT',
    path: '/configureLogs/channel',
    description: 'Configures Amazon CloudWatch log settings for a channel.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ChannelName: v.pipe(v.string(), v.description('The name of the channel.')),
      LogTypes: v.pipe(v.array(LogTypeSchema), v.description('The types of logs to collect.')),
    }),
  )
  .output(ConfigureLogsForChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putConfigureLogsPlaybackConfiguration = os
  .route({
    method: 'PUT',
    path: '/configureLogs/playbackConfiguration',
    description: 'Amazon CloudWatch log settings for a playback configuration.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      PercentEnabled: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          '<p>The percentage of session logs that MediaTailor sends to your Cloudwatch Logs account. For example, if your playback configuration has 1000 sessions and percentEnabled is set to <code>60</code>, MediaTailor sends logs for 600 of the sessions to CloudWatch Logs. MediaTailor decides at random which of the playback configuration sessions to send logs for. If you want to view logs for a specific session, you can use the <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/debug-log-mode.html">debug log mode</a>.</p> <p>Valid values: <code>0</code> - <code>100</code> </p>',
        ),
      ),
      PlaybackConfigurationName: v.pipe(
        v.string(),
        v.description('The name of the playback configuration.'),
      ),
    }),
  )
  .output(ConfigureLogsForPlaybackConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
