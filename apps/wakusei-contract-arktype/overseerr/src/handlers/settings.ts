import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSettingsMain = os.getSettingsMain.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSettingsMain = os.postSettingsMain.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSettingsMainRegenerate = os.postSettingsMainRegenerate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSettingsPlex = os.getSettingsPlex.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSettingsPlex = os.postSettingsPlex.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSettingsPlexLibrary = os.getSettingsPlexLibrary.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSettingsPlexSync = os.getSettingsPlexSync.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSettingsPlexSync = os.postSettingsPlexSync.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSettingsPlexDevicesServers = os.getSettingsPlexDevicesServers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSettingsPlexUsers = os.getSettingsPlexUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSettingsTautulli = os.getSettingsTautulli.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSettingsTautulli = os.postSettingsTautulli.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSettingsRadarr = os.getSettingsRadarr.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSettingsRadarr = os.postSettingsRadarr.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSettingsRadarrTest = os.postSettingsRadarrTest.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSettingsRadarrRadarrId = os.putSettingsRadarrRadarrId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSettingsRadarrRadarrId = os.deleteSettingsRadarrRadarrId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSettingsRadarrRadarrIdProfiles = os.getSettingsRadarrRadarrIdProfiles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSettingsSonarr = os.getSettingsSonarr.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSettingsSonarr = os.postSettingsSonarr.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSettingsSonarrTest = os.postSettingsSonarrTest.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSettingsSonarrSonarrId = os.putSettingsSonarrSonarrId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSettingsSonarrSonarrId = os.deleteSettingsSonarrSonarrId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSettingsPublic = os.getSettingsPublic.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSettingsInitialize = os.postSettingsInitialize.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSettingsJobs = os.getSettingsJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSettingsJobsJobIdRun = os.postSettingsJobsJobIdRun.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSettingsJobsJobIdCancel = os.postSettingsJobsJobIdCancel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSettingsJobsJobIdSchedule = os.postSettingsJobsJobIdSchedule.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSettingsCache = os.getSettingsCache.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSettingsCacheCacheIdFlush = os.postSettingsCacheCacheIdFlush.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSettingsLogs = os.getSettingsLogs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSettingsNotificationsEmail = os.getSettingsNotificationsEmail.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSettingsNotificationsEmail = os.postSettingsNotificationsEmail.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSettingsNotificationsEmailTest = os.postSettingsNotificationsEmailTest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSettingsNotificationsDiscord = os.getSettingsNotificationsDiscord.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSettingsNotificationsDiscord = os.postSettingsNotificationsDiscord.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSettingsNotificationsDiscordTest = os.postSettingsNotificationsDiscordTest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSettingsNotificationsLunasea = os.getSettingsNotificationsLunasea.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSettingsNotificationsLunasea = os.postSettingsNotificationsLunasea.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSettingsNotificationsLunaseaTest = os.postSettingsNotificationsLunaseaTest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSettingsNotificationsPushbullet = os.getSettingsNotificationsPushbullet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSettingsNotificationsPushbullet = os.postSettingsNotificationsPushbullet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSettingsNotificationsPushbulletTest =
  os.postSettingsNotificationsPushbulletTest.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSettingsNotificationsPushover = os.getSettingsNotificationsPushover.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSettingsNotificationsPushover = os.postSettingsNotificationsPushover.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSettingsNotificationsPushoverTest =
  os.postSettingsNotificationsPushoverTest.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSettingsNotificationsPushoverSounds =
  os.getSettingsNotificationsPushoverSounds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSettingsNotificationsGotify = os.getSettingsNotificationsGotify.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSettingsNotificationsGotify = os.postSettingsNotificationsGotify.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSettingsNotificationsGotifyTest = os.postSettingsNotificationsGotifyTest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSettingsNotificationsSlack = os.getSettingsNotificationsSlack.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSettingsNotificationsSlack = os.postSettingsNotificationsSlack.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSettingsNotificationsSlackTest = os.postSettingsNotificationsSlackTest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSettingsNotificationsTelegram = os.getSettingsNotificationsTelegram.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSettingsNotificationsTelegram = os.postSettingsNotificationsTelegram.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSettingsNotificationsTelegramTest =
  os.postSettingsNotificationsTelegramTest.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSettingsNotificationsWebpush = os.getSettingsNotificationsWebpush.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSettingsNotificationsWebpush = os.postSettingsNotificationsWebpush.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSettingsNotificationsWebpushTest = os.postSettingsNotificationsWebpushTest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSettingsNotificationsWebhook = os.getSettingsNotificationsWebhook.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSettingsNotificationsWebhook = os.postSettingsNotificationsWebhook.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSettingsNotificationsWebhookTest = os.postSettingsNotificationsWebhookTest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSettingsDiscover = os.getSettingsDiscover.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSettingsDiscover = os.postSettingsDiscover.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSettingsDiscoverSliderId = os.putSettingsDiscoverSliderId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSettingsDiscoverSliderId = os.deleteSettingsDiscoverSliderId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSettingsDiscoverAdd = os.postSettingsDiscoverAdd.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSettingsDiscoverReset = os.getSettingsDiscoverReset.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSettingsAbout = os.getSettingsAbout.handler(async ({ input }) => { throw new Error('Not implemented') })
