import { initTRPC } from '@trpc/server'
import { configureLogsRouter } from './configure-logs'
import { channelRouter } from './channel'
import { sourceLocationRouter } from './source-location'
import { prefetchScheduleRouter } from './prefetch-schedule'
import { playbackConfigurationRouter } from './playback-configuration'
import { alertsResourceArnRouter } from './alerts-resource-arn'
import { channelsRouter } from './channels'
import { playbackConfigurationsRouter } from './playback-configurations'
import { sourceLocationsRouter } from './source-locations'
import { tagsRouter } from './tags'

const t = initTRPC.create()

export const appRouter = t.router({
  configureLogs: configureLogsRouter,
  channel: channelRouter,
  sourceLocation: sourceLocationRouter,
  prefetchSchedule: prefetchScheduleRouter,
  playbackConfiguration: playbackConfigurationRouter,
  alertsResourceArn: alertsResourceArnRouter,
  channels: channelsRouter,
  playbackConfigurations: playbackConfigurationsRouter,
  sourceLocations: sourceLocationsRouter,
  tags: tagsRouter,
})
