import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  CollectionSchema,
  CompanySchema,
  CreditCastSchema,
  CreditCrewSchema,
  DiscordSettingsSchema,
  DiscoverSliderSchema,
  GenreSchema,
  GotifySettingsSchema,
  IssueCommentSchema,
  IssueSchema,
  JobSchema,
  KeywordSchema,
  LunaSeaSettingsSchema,
  MainSettingsSchema,
  MediaInfoSchema,
  MediaRequestSchema,
  MovieDetailsSchema,
  MovieResultSchema,
  NetworkSchema,
  NotificationAgentTypesSchema,
  NotificationEmailSettingsSchema,
  PageInfoSchema,
  PersonDetailsSchema,
  PersonResultSchema,
  PlexDeviceSchema,
  PlexLibrarySchema,
  PlexSettingsSchema,
  ProductionCompanySchema,
  PublicSettingsSchema,
  PushbulletSettingsSchema,
  PushoverSettingsSchema,
  RadarrSettingsSchema,
  SeasonSchema,
  ServiceProfileSchema,
  SlackSettingsSchema,
  SonarrSeriesSchema,
  SonarrSettingsSchema,
  SpokenLanguageSchema,
  TautulliSettingsSchema,
  TelegramSettingsSchema,
  TvDetailsSchema,
  TvResultSchema,
  UserSchema,
  UserSettingsNotificationsSchema,
  WatchProviderDetailsSchema,
  WatchProviderRegionSchema,
  WebPushSettingsSchema,
  WebhookSettingsSchema,
} from './components'

export const contract = {
  getStatus: oc
    .route({
      method: 'GET',
      path: '/status',
      tags: ['public'],
      summary: 'Get Overseerr status',
      description: 'Returns the current Overseerr status in a JSON object.',
      successDescription: 'Returned status',
    })
    .output(
      type({
        'version?': 'string',
        'commitTag?': 'string',
        'updateAvailable?': 'boolean',
        'commitsBehind?': 'number',
        'restartRequired?': 'boolean',
      }),
    ),
  getStatusAppdata: oc
    .route({
      method: 'GET',
      path: '/status/appdata',
      tags: ['public'],
      summary: 'Get application data volume status',
      description:
        'For Docker installs, returns whether or not the volume mount was configured properly. Always returns true for non-Docker installs.',
      successDescription: 'Application data volume status and path',
    })
    .output(type({ 'appData?': 'boolean', 'appDataPath?': 'string' })),
  getSettingsMain: oc
    .route({
      method: 'GET',
      path: '/settings/main',
      tags: ['settings'],
      summary: 'Get main settings',
      description: 'Retrieves all main settings in a JSON object.',
    })
    .output(MainSettingsSchema),
  postSettingsMain: oc
    .route({
      method: 'POST',
      path: '/settings/main',
      tags: ['settings'],
      summary: 'Update main settings',
      description: 'Updates main settings with the provided values.',
      successDescription: 'Values were sucessfully updated',
    })
    .input(MainSettingsSchema)
    .output(MainSettingsSchema),
  postSettingsMainRegenerate: oc
    .route({
      method: 'POST',
      path: '/settings/main/regenerate',
      tags: ['settings'],
      summary: 'Get main settings with newly-generated API key',
      description: 'Returns main settings in a JSON object, using the new API key.',
    })
    .output(MainSettingsSchema),
  getSettingsPlex: oc
    .route({
      method: 'GET',
      path: '/settings/plex',
      tags: ['settings'],
      summary: 'Get Plex settings',
      description: 'Retrieves current Plex settings.',
    })
    .output(PlexSettingsSchema),
  postSettingsPlex: oc
    .route({
      method: 'POST',
      path: '/settings/plex',
      tags: ['settings'],
      summary: 'Update Plex settings',
      description: 'Updates Plex settings with the provided values.',
      successDescription: 'Values were successfully updated',
    })
    .input(PlexSettingsSchema)
    .output(PlexSettingsSchema),
  getSettingsPlexLibrary: oc
    .route({
      method: 'GET',
      path: '/settings/plex/library',
      tags: ['settings'],
      summary: 'Get Plex libraries',
      description: 'Returns a list of Plex libraries in a JSON array.',
      successDescription: 'Plex libraries returned',
    })
    .input(type({ 'sync?': type('string | null'), 'enable?': type('string | null') }))
    .output(type(PlexLibrarySchema).array()),
  getSettingsPlexSync: oc
    .route({
      method: 'GET',
      path: '/settings/plex/sync',
      tags: ['settings'],
      summary: 'Get status of full Plex library scan',
      description: 'Returns scan progress in a JSON array.',
      successDescription: 'Status of Plex scan',
    })
    .output(
      type({
        'running?': 'boolean',
        'progress?': 'number',
        'total?': 'number',
        'currentLibrary?': PlexLibrarySchema,
        'libraries?': type(PlexLibrarySchema).array(),
      }),
    ),
  postSettingsPlexSync: oc
    .route({
      method: 'POST',
      path: '/settings/plex/sync',
      tags: ['settings'],
      summary: 'Start full Plex library scan',
      description: 'Runs a full Plex library scan and returns the progress in a JSON array.',
      successDescription: 'Status of Plex scan',
    })
    .input(type({ 'cancel?': 'boolean', 'start?': 'boolean' }))
    .output(
      type({
        'running?': 'boolean',
        'progress?': 'number',
        'total?': 'number',
        'currentLibrary?': PlexLibrarySchema,
        'libraries?': type(PlexLibrarySchema).array(),
      }),
    ),
  getSettingsPlexDevicesServers: oc
    .route({
      method: 'GET',
      path: '/settings/plex/devices/servers',
      tags: ['settings'],
      summary: "Gets the user's available Plex servers",
      description: 'Returns a list of available Plex servers and their connectivity state',
    })
    .output(type(PlexDeviceSchema).array()),
  getSettingsPlexUsers: oc
    .route({
      method: 'GET',
      path: '/settings/plex/users',
      tags: ['settings', 'users'],
      summary: 'Get Plex users',
      description:
        'Returns a list of Plex users in a JSON array.\n\nRequires the `MANAGE_USERS` permission.\n',
      successDescription: 'Plex users',
    })
    .output(
      type(
        type({
          'id?': 'string',
          'title?': 'string',
          'username?': 'string',
          'email?': 'string',
          'thumb?': 'string',
        }),
      ).array(),
    ),
  getSettingsTautulli: oc
    .route({
      method: 'GET',
      path: '/settings/tautulli',
      tags: ['settings'],
      summary: 'Get Tautulli settings',
      description: 'Retrieves current Tautulli settings.',
    })
    .output(TautulliSettingsSchema),
  postSettingsTautulli: oc
    .route({
      method: 'POST',
      path: '/settings/tautulli',
      tags: ['settings'],
      summary: 'Update Tautulli settings',
      description: 'Updates Tautulli settings with the provided values.',
      successDescription: 'Values were successfully updated',
    })
    .input(TautulliSettingsSchema)
    .output(TautulliSettingsSchema),
  getSettingsRadarr: oc
    .route({
      method: 'GET',
      path: '/settings/radarr',
      tags: ['settings'],
      summary: 'Get Radarr settings',
      description: 'Returns all Radarr settings in a JSON array.',
      successDescription: 'Values were returned',
    })
    .output(type(RadarrSettingsSchema).array()),
  postSettingsRadarr: oc
    .route({
      method: 'POST',
      path: '/settings/radarr',
      tags: ['settings'],
      summary: 'Create Radarr instance',
      description: 'Creates a new Radarr instance from the request body.',
      successStatus: 201,
      successDescription: 'New Radarr instance created',
    })
    .input(RadarrSettingsSchema)
    .output(RadarrSettingsSchema),
  postSettingsRadarrTest: oc
    .route({
      method: 'POST',
      path: '/settings/radarr/test',
      tags: ['settings'],
      summary: 'Test Radarr configuration',
      description:
        'Tests if the Radarr configuration is valid. Returns profiles and root folders on success.',
      successDescription: 'Succesfully connected to Radarr instance',
    })
    .input(
      type({
        hostname: 'string',
        port: 'number',
        apiKey: 'string',
        useSsl: 'boolean',
        'baseUrl?': 'string',
      }),
    )
    .output(type({ 'profiles?': type(ServiceProfileSchema).array() })),
  putSettingsRadarrRadarrId: oc
    .route({
      method: 'PUT',
      path: '/settings/radarr/{radarrId}',
      tags: ['settings'],
      summary: 'Update Radarr instance',
      description: 'Updates an existing Radarr instance with the provided values.',
      successDescription: 'Radarr instance updated',
    })
    .input(
      type({
        radarrId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'id?': type('number'),
        name: type('string'),
        hostname: type('string'),
        port: type('number'),
        apiKey: type('string'),
        useSsl: type('boolean'),
        'baseUrl?': type('string'),
        activeProfileId: type('number'),
        activeProfileName: type('string'),
        activeDirectory: type('string'),
        is4k: type('boolean'),
        minimumAvailability: type('string'),
        isDefault: type('boolean'),
        'externalUrl?': type('string'),
        'syncEnabled?': type('boolean'),
        'preventSearch?': type('boolean'),
      }),
    )
    .output(RadarrSettingsSchema),
  deleteSettingsRadarrRadarrId: oc
    .route({
      method: 'DELETE',
      path: '/settings/radarr/{radarrId}',
      tags: ['settings'],
      summary: 'Delete Radarr instance',
      description: 'Deletes an existing Radarr instance based on the radarrId parameter.',
      successDescription: 'Radarr instance updated',
    })
    .input(
      type({
        radarrId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(RadarrSettingsSchema),
  getSettingsRadarrRadarrIdProfiles: oc
    .route({
      method: 'GET',
      path: '/settings/radarr/{radarrId}/profiles',
      tags: ['settings'],
      summary: 'Get available Radarr profiles',
      description:
        'Returns a list of profiles available on the Radarr server instance in a JSON array.',
      successDescription: 'Returned list of profiles',
    })
    .input(
      type({
        radarrId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(ServiceProfileSchema).array()),
  getSettingsSonarr: oc
    .route({
      method: 'GET',
      path: '/settings/sonarr',
      tags: ['settings'],
      summary: 'Get Sonarr settings',
      description: 'Returns all Sonarr settings in a JSON array.',
      successDescription: 'Values were returned',
    })
    .output(type(SonarrSettingsSchema).array()),
  postSettingsSonarr: oc
    .route({
      method: 'POST',
      path: '/settings/sonarr',
      tags: ['settings'],
      summary: 'Create Sonarr instance',
      description: 'Creates a new Sonarr instance from the request body.',
      successStatus: 201,
      successDescription: 'New Sonarr instance created',
    })
    .input(SonarrSettingsSchema)
    .output(SonarrSettingsSchema),
  postSettingsSonarrTest: oc
    .route({
      method: 'POST',
      path: '/settings/sonarr/test',
      tags: ['settings'],
      summary: 'Test Sonarr configuration',
      description:
        'Tests if the Sonarr configuration is valid. Returns profiles and root folders on success.',
      successDescription: 'Succesfully connected to Sonarr instance',
    })
    .input(
      type({
        hostname: 'string',
        port: 'number',
        apiKey: 'string',
        useSsl: 'boolean',
        'baseUrl?': 'string',
      }),
    )
    .output(type({ 'profiles?': type(ServiceProfileSchema).array() })),
  putSettingsSonarrSonarrId: oc
    .route({
      method: 'PUT',
      path: '/settings/sonarr/{sonarrId}',
      tags: ['settings'],
      summary: 'Update Sonarr instance',
      description: 'Updates an existing Sonarr instance with the provided values.',
      successDescription: 'Sonarr instance updated',
    })
    .input(
      type({
        sonarrId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'id?': type('number'),
        name: type('string'),
        hostname: type('string'),
        port: type('number'),
        apiKey: type('string'),
        useSsl: type('boolean'),
        'baseUrl?': type('string'),
        activeProfileId: type('number'),
        activeProfileName: type('string'),
        activeDirectory: type('string'),
        'activeLanguageProfileId?': type('number'),
        'activeAnimeProfileId?': type('number | null'),
        'activeAnimeLanguageProfileId?': type('number | null'),
        'activeAnimeProfileName?': type('string | null'),
        'activeAnimeDirectory?': type('string | null'),
        is4k: type('boolean'),
        enableSeasonFolders: type('boolean'),
        isDefault: type('boolean'),
        'externalUrl?': type('string'),
        'syncEnabled?': type('boolean'),
        'preventSearch?': type('boolean'),
      }),
    )
    .output(SonarrSettingsSchema),
  deleteSettingsSonarrSonarrId: oc
    .route({
      method: 'DELETE',
      path: '/settings/sonarr/{sonarrId}',
      tags: ['settings'],
      summary: 'Delete Sonarr instance',
      description: 'Deletes an existing Sonarr instance based on the sonarrId parameter.',
      successDescription: 'Sonarr instance updated',
    })
    .input(
      type({
        sonarrId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(SonarrSettingsSchema),
  getSettingsPublic: oc
    .route({
      method: 'GET',
      path: '/settings/public',
      tags: ['settings'],
      summary: 'Get public settings',
      description:
        'Returns settings that are not protected or sensitive. Mainly used to determine if the application has been configured for the first time.',
      successDescription: 'Public settings returned',
    })
    .output(PublicSettingsSchema),
  postSettingsInitialize: oc
    .route({
      method: 'POST',
      path: '/settings/initialize',
      tags: ['settings'],
      summary: 'Initialize application',
      description:
        'Sets the app as initialized, allowing the user to navigate to pages other than the setup page.',
      successDescription: 'Public settings returned',
    })
    .output(PublicSettingsSchema),
  getSettingsJobs: oc
    .route({
      method: 'GET',
      path: '/settings/jobs',
      tags: ['settings'],
      summary: 'Get scheduled jobs',
      description:
        'Returns list of all scheduled jobs and details about their next execution time in a JSON array.',
      successDescription: 'Scheduled jobs returned',
    })
    .output(type(JobSchema).array()),
  postSettingsJobsJobIdRun: oc
    .route({
      method: 'POST',
      path: '/settings/jobs/{jobId}/run',
      tags: ['settings'],
      summary: 'Invoke a specific job',
      description: 'Invokes a specific job to run. Will return the new job status in JSON format.',
      successDescription: 'Invoked job returned',
    })
    .input(type({ jobId: type('string') }))
    .output(JobSchema),
  postSettingsJobsJobIdCancel: oc
    .route({
      method: 'POST',
      path: '/settings/jobs/{jobId}/cancel',
      tags: ['settings'],
      summary: 'Cancel a specific job',
      description: 'Cancels a specific job. Will return the new job status in JSON format.',
      successDescription: 'Canceled job returned',
    })
    .input(type({ jobId: type('string') }))
    .output(JobSchema),
  postSettingsJobsJobIdSchedule: oc
    .route({
      method: 'POST',
      path: '/settings/jobs/{jobId}/schedule',
      tags: ['settings'],
      summary: 'Modify job schedule',
      description:
        'Re-registers the job with the schedule specified. Will return the job in JSON format.',
      successDescription: 'Rescheduled job',
    })
    .input(type({ jobId: type('string'), 'schedule?': type('string') }))
    .output(JobSchema),
  getSettingsCache: oc
    .route({
      method: 'GET',
      path: '/settings/cache',
      tags: ['settings'],
      summary: 'Get a list of active caches',
      description: 'Retrieves a list of all active caches and their current stats.',
      successDescription: 'Caches returned',
    })
    .output(
      type({
        'imageCache?': type({ 'tmdb?': type({ 'size?': 'number', 'imageCount?': 'number' }) }),
        'apiCaches?': type(
          type({
            'id?': 'string',
            'name?': 'string',
            'stats?': type({
              'hits?': 'number',
              'misses?': 'number',
              'keys?': 'number',
              'ksize?': 'number',
              'vsize?': 'number',
            }),
          }),
        ).array(),
      }),
    ),
  postSettingsCacheCacheIdFlush: oc
    .route({
      method: 'POST',
      path: '/settings/cache/{cacheId}/flush',
      tags: ['settings'],
      summary: 'Flush a specific cache',
      description: 'Flushes all data from the cache ID provided',
      successStatus: 204,
      successDescription: 'Flushed cache',
    })
    .input(type({ cacheId: type('string') })),
  getSettingsLogs: oc
    .route({
      method: 'GET',
      path: '/settings/logs',
      tags: ['settings'],
      summary: 'Returns logs',
      description: 'Returns list of all log items and details',
      successDescription: 'Server log returned',
    })
    .input(
      type({
        'take?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
          ).or('null'),
        ),
        'skip?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
          ).or('null'),
        ),
        'filter?': type("'debug' | 'info' | 'warn' | 'error' | null"),
        'search?': type('string | null'),
      }),
    )
    .output(
      type(
        type({
          'label?': 'string',
          'level?': 'string',
          'message?': 'string',
          'timestamp?': 'string',
        }),
      ).array(),
    ),
  getSettingsNotificationsEmail: oc
    .route({
      method: 'GET',
      path: '/settings/notifications/email',
      tags: ['settings'],
      summary: 'Get email notification settings',
      description: 'Returns current email notification settings in a JSON object.',
      successDescription: 'Returned email settings',
    })
    .output(NotificationEmailSettingsSchema),
  postSettingsNotificationsEmail: oc
    .route({
      method: 'POST',
      path: '/settings/notifications/email',
      tags: ['settings'],
      summary: 'Update email notification settings',
      description: 'Updates email notification settings with provided values',
      successDescription: 'Values were sucessfully updated',
    })
    .input(NotificationEmailSettingsSchema)
    .output(NotificationEmailSettingsSchema),
  postSettingsNotificationsEmailTest: oc
    .route({
      method: 'POST',
      path: '/settings/notifications/email/test',
      tags: ['settings'],
      summary: 'Test email settings',
      description: 'Sends a test notification to the email agent.',
      successStatus: 204,
      successDescription: 'Test notification attempted',
    })
    .input(NotificationEmailSettingsSchema),
  getSettingsNotificationsDiscord: oc
    .route({
      method: 'GET',
      path: '/settings/notifications/discord',
      tags: ['settings'],
      summary: 'Get Discord notification settings',
      description: 'Returns current Discord notification settings in a JSON object.',
      successDescription: 'Returned Discord settings',
    })
    .output(DiscordSettingsSchema),
  postSettingsNotificationsDiscord: oc
    .route({
      method: 'POST',
      path: '/settings/notifications/discord',
      tags: ['settings'],
      summary: 'Update Discord notification settings',
      description: 'Updates Discord notification settings with the provided values.',
      successDescription: 'Values were sucessfully updated',
    })
    .input(DiscordSettingsSchema)
    .output(DiscordSettingsSchema),
  postSettingsNotificationsDiscordTest: oc
    .route({
      method: 'POST',
      path: '/settings/notifications/discord/test',
      tags: ['settings'],
      summary: 'Test Discord settings',
      description: 'Sends a test notification to the Discord agent.',
      successStatus: 204,
      successDescription: 'Test notification attempted',
    })
    .input(DiscordSettingsSchema),
  getSettingsNotificationsLunasea: oc
    .route({
      method: 'GET',
      path: '/settings/notifications/lunasea',
      tags: ['settings'],
      summary: 'Get LunaSea notification settings',
      description: 'Returns current LunaSea notification settings in a JSON object.',
      successDescription: 'Returned LunaSea settings',
    })
    .output(LunaSeaSettingsSchema),
  postSettingsNotificationsLunasea: oc
    .route({
      method: 'POST',
      path: '/settings/notifications/lunasea',
      tags: ['settings'],
      summary: 'Update LunaSea notification settings',
      description: 'Updates LunaSea notification settings with the provided values.',
      successDescription: 'Values were sucessfully updated',
    })
    .input(LunaSeaSettingsSchema)
    .output(LunaSeaSettingsSchema),
  postSettingsNotificationsLunaseaTest: oc
    .route({
      method: 'POST',
      path: '/settings/notifications/lunasea/test',
      tags: ['settings'],
      summary: 'Test LunaSea settings',
      description: 'Sends a test notification to the LunaSea agent.',
      successStatus: 204,
      successDescription: 'Test notification attempted',
    })
    .input(LunaSeaSettingsSchema),
  getSettingsNotificationsPushbullet: oc
    .route({
      method: 'GET',
      path: '/settings/notifications/pushbullet',
      tags: ['settings'],
      summary: 'Get Pushbullet notification settings',
      description: 'Returns current Pushbullet notification settings in a JSON object.',
      successDescription: 'Returned Pushbullet settings',
    })
    .output(PushbulletSettingsSchema),
  postSettingsNotificationsPushbullet: oc
    .route({
      method: 'POST',
      path: '/settings/notifications/pushbullet',
      tags: ['settings'],
      summary: 'Update Pushbullet notification settings',
      description: 'Update Pushbullet notification settings with the provided values.',
      successDescription: 'Values were sucessfully updated',
    })
    .input(PushbulletSettingsSchema)
    .output(PushbulletSettingsSchema),
  postSettingsNotificationsPushbulletTest: oc
    .route({
      method: 'POST',
      path: '/settings/notifications/pushbullet/test',
      tags: ['settings'],
      summary: 'Test Pushbullet settings',
      description: 'Sends a test notification to the Pushbullet agent.',
      successStatus: 204,
      successDescription: 'Test notification attempted',
    })
    .input(PushbulletSettingsSchema),
  getSettingsNotificationsPushover: oc
    .route({
      method: 'GET',
      path: '/settings/notifications/pushover',
      tags: ['settings'],
      summary: 'Get Pushover notification settings',
      description: 'Returns current Pushover notification settings in a JSON object.',
      successDescription: 'Returned Pushover settings',
    })
    .output(PushoverSettingsSchema),
  postSettingsNotificationsPushover: oc
    .route({
      method: 'POST',
      path: '/settings/notifications/pushover',
      tags: ['settings'],
      summary: 'Update Pushover notification settings',
      description: 'Update Pushover notification settings with the provided values.',
      successDescription: 'Values were sucessfully updated',
    })
    .input(PushoverSettingsSchema)
    .output(PushoverSettingsSchema),
  postSettingsNotificationsPushoverTest: oc
    .route({
      method: 'POST',
      path: '/settings/notifications/pushover/test',
      tags: ['settings'],
      summary: 'Test Pushover settings',
      description: 'Sends a test notification to the Pushover agent.',
      successStatus: 204,
      successDescription: 'Test notification attempted',
    })
    .input(PushoverSettingsSchema),
  getSettingsNotificationsPushoverSounds: oc
    .route({
      method: 'GET',
      path: '/settings/notifications/pushover/sounds',
      tags: ['settings'],
      summary: 'Get Pushover sounds',
      description: 'Returns valid Pushover sound options in a JSON array.',
      successDescription: 'Returned Pushover settings',
    })
    .input(type({ token: type('string') }))
    .output(type(type({ 'name?': 'string', 'description?': 'string' })).array()),
  getSettingsNotificationsGotify: oc
    .route({
      method: 'GET',
      path: '/settings/notifications/gotify',
      tags: ['settings'],
      summary: 'Get Gotify notification settings',
      description: 'Returns current Gotify notification settings in a JSON object.',
      successDescription: 'Returned Gotify settings',
    })
    .output(GotifySettingsSchema),
  postSettingsNotificationsGotify: oc
    .route({
      method: 'POST',
      path: '/settings/notifications/gotify',
      tags: ['settings'],
      summary: 'Update Gotify notification settings',
      description: 'Update Gotify notification settings with the provided values.',
      successDescription: 'Values were sucessfully updated',
    })
    .input(GotifySettingsSchema)
    .output(GotifySettingsSchema),
  postSettingsNotificationsGotifyTest: oc
    .route({
      method: 'POST',
      path: '/settings/notifications/gotify/test',
      tags: ['settings'],
      summary: 'Test Gotify settings',
      description: 'Sends a test notification to the Gotify agent.',
      successStatus: 204,
      successDescription: 'Test notification attempted',
    })
    .input(GotifySettingsSchema),
  getSettingsNotificationsSlack: oc
    .route({
      method: 'GET',
      path: '/settings/notifications/slack',
      tags: ['settings'],
      summary: 'Get Slack notification settings',
      description: 'Returns current Slack notification settings in a JSON object.',
      successDescription: 'Returned slack settings',
    })
    .output(SlackSettingsSchema),
  postSettingsNotificationsSlack: oc
    .route({
      method: 'POST',
      path: '/settings/notifications/slack',
      tags: ['settings'],
      summary: 'Update Slack notification settings',
      description: 'Updates Slack notification settings with the provided values.',
      successDescription: 'Values were sucessfully updated',
    })
    .input(SlackSettingsSchema)
    .output(SlackSettingsSchema),
  postSettingsNotificationsSlackTest: oc
    .route({
      method: 'POST',
      path: '/settings/notifications/slack/test',
      tags: ['settings'],
      summary: 'Test Slack settings',
      description: 'Sends a test notification to the Slack agent.',
      successStatus: 204,
      successDescription: 'Test notification attempted',
    })
    .input(SlackSettingsSchema),
  getSettingsNotificationsTelegram: oc
    .route({
      method: 'GET',
      path: '/settings/notifications/telegram',
      tags: ['settings'],
      summary: 'Get Telegram notification settings',
      description: 'Returns current Telegram notification settings in a JSON object.',
      successDescription: 'Returned Telegram settings',
    })
    .output(TelegramSettingsSchema),
  postSettingsNotificationsTelegram: oc
    .route({
      method: 'POST',
      path: '/settings/notifications/telegram',
      tags: ['settings'],
      summary: 'Update Telegram notification settings',
      description: 'Update Telegram notification settings with the provided values.',
      successDescription: 'Values were sucessfully updated',
    })
    .input(TelegramSettingsSchema)
    .output(TelegramSettingsSchema),
  postSettingsNotificationsTelegramTest: oc
    .route({
      method: 'POST',
      path: '/settings/notifications/telegram/test',
      tags: ['settings'],
      summary: 'Test Telegram settings',
      description: 'Sends a test notification to the Telegram agent.',
      successStatus: 204,
      successDescription: 'Test notification attempted',
    })
    .input(TelegramSettingsSchema),
  getSettingsNotificationsWebpush: oc
    .route({
      method: 'GET',
      path: '/settings/notifications/webpush',
      tags: ['settings'],
      summary: 'Get Web Push notification settings',
      description: 'Returns current Web Push notification settings in a JSON object.',
      successDescription: 'Returned web push settings',
    })
    .output(WebPushSettingsSchema),
  postSettingsNotificationsWebpush: oc
    .route({
      method: 'POST',
      path: '/settings/notifications/webpush',
      tags: ['settings'],
      summary: 'Update Web Push notification settings',
      description: 'Updates Web Push notification settings with the provided values.',
      successDescription: 'Values were sucessfully updated',
    })
    .input(WebPushSettingsSchema)
    .output(WebPushSettingsSchema),
  postSettingsNotificationsWebpushTest: oc
    .route({
      method: 'POST',
      path: '/settings/notifications/webpush/test',
      tags: ['settings'],
      summary: 'Test Web Push settings',
      description: 'Sends a test notification to the Web Push agent.',
      successStatus: 204,
      successDescription: 'Test notification attempted',
    })
    .input(WebPushSettingsSchema),
  getSettingsNotificationsWebhook: oc
    .route({
      method: 'GET',
      path: '/settings/notifications/webhook',
      tags: ['settings'],
      summary: 'Get webhook notification settings',
      description: 'Returns current webhook notification settings in a JSON object.',
      successDescription: 'Returned webhook settings',
    })
    .output(WebhookSettingsSchema),
  postSettingsNotificationsWebhook: oc
    .route({
      method: 'POST',
      path: '/settings/notifications/webhook',
      tags: ['settings'],
      summary: 'Update webhook notification settings',
      description: 'Updates webhook notification settings with the provided values.',
      successDescription: 'Values were sucessfully updated',
    })
    .input(WebhookSettingsSchema)
    .output(WebhookSettingsSchema),
  postSettingsNotificationsWebhookTest: oc
    .route({
      method: 'POST',
      path: '/settings/notifications/webhook/test',
      tags: ['settings'],
      summary: 'Test webhook settings',
      description: 'Sends a test notification to the webhook agent.',
      successStatus: 204,
      successDescription: 'Test notification attempted',
    })
    .input(WebhookSettingsSchema),
  getSettingsDiscover: oc
    .route({
      method: 'GET',
      path: '/settings/discover',
      tags: ['settings'],
      summary: 'Get all discover sliders',
      description: 'Returns all discovery sliders. Built-in and custom made.',
      successDescription: 'Returned all discovery sliders',
    })
    .output(type(DiscoverSliderSchema).array()),
  postSettingsDiscover: oc
    .route({
      method: 'POST',
      path: '/settings/discover',
      tags: ['settings'],
      summary: 'Batch update all sliders.',
      description:
        'Batch update all sliders at once. Should also be used for creation. Will only update sliders provided\nand will not delete any sliders not present in the request. If a slider is missing a required field,\nit will be ignored. Requires the `ADMIN` permission.\n',
      successDescription: 'Returned all newly updated discovery sliders',
    })
    .input(type(DiscoverSliderSchema).array())
    .output(type(DiscoverSliderSchema).array()),
  putSettingsDiscoverSliderId: oc
    .route({
      method: 'PUT',
      path: '/settings/discover/{sliderId}',
      tags: ['settings'],
      summary: 'Update a single slider',
      description:
        'Updates a single slider and return the newly updated slider. Requires the `ADMIN` permission.\n',
      successDescription: 'Returns newly added discovery slider',
    })
    .input(
      type({
        sliderId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'title?': type('string'),
        'type?': type('number'),
        'data?': type('string'),
      }),
    )
    .output(DiscoverSliderSchema),
  deleteSettingsDiscoverSliderId: oc
    .route({
      method: 'DELETE',
      path: '/settings/discover/{sliderId}',
      tags: ['settings'],
      summary: 'Delete slider by ID',
      description:
        'Deletes the slider with the provided sliderId. Requires the `ADMIN` permission.',
      successDescription: 'Slider successfully deleted',
    })
    .input(
      type({
        sliderId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(DiscoverSliderSchema),
  postSettingsDiscoverAdd: oc
    .route({
      method: 'POST',
      path: '/settings/discover/add',
      tags: ['settings'],
      summary: 'Add a new slider',
      description:
        'Add a single slider and return the newly created slider. Requires the `ADMIN` permission.\n',
      successDescription: 'Returns newly added discovery slider',
    })
    .input(type({ 'title?': 'string', 'type?': 'number', 'data?': 'string' }))
    .output(DiscoverSliderSchema),
  getSettingsDiscoverReset: oc.route({
    method: 'GET',
    path: '/settings/discover/reset',
    tags: ['settings'],
    summary: 'Reset all discover sliders',
    description:
      'Resets all discovery sliders to the default values. Requires the `ADMIN` permission.',
    successStatus: 204,
    successDescription: 'All sliders reset to defaults',
  }),
  getSettingsAbout: oc
    .route({
      method: 'GET',
      path: '/settings/about',
      tags: ['settings'],
      summary: 'Get server stats',
      description: 'Returns current server stats in a JSON object.',
      successDescription: 'Returned about settings',
    })
    .output(
      type({
        'version?': 'string',
        'totalRequests?': 'number',
        'totalMediaItems?': 'number',
        'tz?': 'string | null',
        'appDataPath?': 'string',
      }),
    ),
  getAuthMe: oc
    .route({
      method: 'GET',
      path: '/auth/me',
      tags: ['auth', 'users'],
      summary: 'Get logged-in user',
      description: 'Returns the currently logged-in user.',
      successDescription: 'Object containing the logged-in user in JSON',
    })
    .output(UserSchema),
  postAuthPlex: oc
    .route({
      method: 'POST',
      path: '/auth/plex',
      tags: ['auth'],
      summary: 'Sign in using a Plex token',
      description:
        'Takes an `authToken` (Plex token) to log the user in. Generates a session cookie for use in further requests. If the user does not exist, and there are no other users, then a user will be created with full admin privileges. If a user logs in with access to the main Plex server, they will also have an account created, but without any permissions.',
    })
    .input(type({ authToken: 'string' }))
    .output(UserSchema),
  postAuthLocal: oc
    .route({
      method: 'POST',
      path: '/auth/local',
      tags: ['auth'],
      summary: 'Sign in using a local account',
      description:
        'Takes an `email` and a `password` to log the user in. Generates a session cookie for use in further requests.',
    })
    .input(type({ email: 'string', password: 'string' }))
    .output(UserSchema),
  postAuthLogout: oc
    .route({
      method: 'POST',
      path: '/auth/logout',
      tags: ['auth'],
      summary: 'Sign out and clear session cookie',
      description:
        'Completely clear the session cookie and associated values, effectively signing the user out.',
    })
    .output(type({ 'status?': 'string' })),
  postAuthResetPassword: oc
    .route({
      method: 'POST',
      path: '/auth/reset-password',
      tags: ['users'],
      summary: 'Send a reset password email',
      description: 'Sends a reset password email to the email if the user exists',
    })
    .input(type({ email: 'string' }))
    .output(type({ 'status?': 'string' })),
  postAuthResetPasswordGuid: oc
    .route({
      method: 'POST',
      path: '/auth/reset-password/{guid}',
      tags: ['users'],
      summary: 'Reset the password for a user',
      description: 'Resets the password for a user if the given guid is connected to a user',
    })
    .input(type({ guid: type('string'), password: type('string') }))
    .output(type({ 'status?': 'string' })),
  getUser: oc
    .route({
      method: 'GET',
      path: '/user',
      tags: ['users'],
      summary: 'Get all users',
      description: 'Returns all users in a JSON object.',
      successDescription: 'A JSON array of all users',
    })
    .input(
      type({
        'take?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
          ).or('null'),
        ),
        'skip?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
          ).or('null'),
        ),
        'sort?': type("'created' | 'updated' | 'requests' | 'displayname'"),
      }),
    )
    .output(type({ 'pageInfo?': PageInfoSchema, 'results?': type(UserSchema).array() })),
  postUser: oc
    .route({
      method: 'POST',
      path: '/user',
      tags: ['users'],
      summary: 'Create new user',
      description: 'Creates a new user. Requires the `MANAGE_USERS` permission.\n',
      successStatus: 201,
      successDescription: 'The created user',
    })
    .input(type({ 'email?': 'string', 'username?': 'string', 'permissions?': 'number' }))
    .output(UserSchema),
  putUser: oc
    .route({
      method: 'PUT',
      path: '/user',
      tags: ['users'],
      summary: 'Update batch of users',
      description:
        "Update users with given IDs with provided values in request `body.settings`. You cannot update users' Plex tokens through this request.\n\nRequires the `MANAGE_USERS` permission.\n",
      successDescription: 'Successfully updated user details',
    })
    .input(type({ 'ids?': 'number.integer[]', 'permissions?': 'number.integer' }))
    .output(type(UserSchema).array()),
  postUserImportFromPlex: oc
    .route({
      method: 'POST',
      path: '/user/import-from-plex',
      tags: ['users'],
      summary: 'Import all users from Plex',
      description:
        'Fetches and imports users from the Plex server. If a list of Plex IDs is provided in the request body, only the specified users will be imported. Otherwise, all users will be imported.\n\nRequires the `MANAGE_USERS` permission.\n',
      successStatus: 201,
      successDescription: 'A list of the newly created users',
    })
    .input(type({ 'plexIds?': 'string[]' }))
    .output(type(UserSchema).array()),
  postUserRegisterPushSubscription: oc
    .route({
      method: 'POST',
      path: '/user/registerPushSubscription',
      tags: ['users'],
      summary: 'Register a web push /user/registerPushSubscription',
      description: 'Registers a web push subscription for the logged-in user',
      successStatus: 204,
      successDescription: 'Successfully registered push subscription',
    })
    .input(type({ endpoint: 'string', auth: 'string', p256dh: 'string', 'userAgent?': 'string' })),
  getUserUserIdPushSubscriptions: oc
    .route({
      method: 'GET',
      path: '/user/{userId}/pushSubscriptions',
      tags: ['users'],
      summary: 'Get all web push notification settings for a user',
      description: 'Returns all web push notification settings for a user in a JSON object.\n',
      successDescription: 'User web push notification settings in JSON',
    })
    .input(
      type({
        userId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(
      type({
        'endpoint?': 'string',
        'p256dh?': 'string',
        'auth?': 'string',
        'userAgent?': 'string',
      }),
    ),
  getUserUserIdPushSubscriptionEndpoint: oc
    .route({
      method: 'GET',
      path: '/user/{userId}/pushSubscription/{endpoint}',
      tags: ['users'],
      summary: 'Get web push notification settings for a user',
      description: 'Returns web push notification settings for a user in a JSON object.\n',
      successDescription: 'User web push notification settings in JSON',
    })
    .input(
      type({
        userId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        endpoint: type('string'),
      }),
    )
    .output(
      type({
        'endpoint?': 'string',
        'p256dh?': 'string',
        'auth?': 'string',
        'userAgent?': 'string',
      }),
    ),
  deleteUserUserIdPushSubscriptionEndpoint: oc
    .route({
      method: 'DELETE',
      path: '/user/{userId}/pushSubscription/{endpoint}',
      tags: ['users'],
      summary: 'Delete user push subscription by key',
      description: 'Deletes the user push subscription with the provided key.',
      successStatus: 204,
      successDescription: 'Successfully removed user push subscription',
    })
    .input(
      type({
        userId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        endpoint: type('string'),
      }),
    ),
  getUserUserId: oc
    .route({
      method: 'GET',
      path: '/user/{userId}',
      tags: ['users'],
      summary: 'Get user by ID',
      description:
        'Retrieves user details in a JSON object. Requires the `MANAGE_USERS` permission.\n',
      successDescription: 'Users details in JSON',
    })
    .input(
      type({
        userId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(UserSchema),
  putUserUserId: oc
    .route({
      method: 'PUT',
      path: '/user/{userId}',
      tags: ['users'],
      summary: 'Update a user by user ID',
      description:
        "Update a user with the provided values. You cannot update a user's Plex token through this request.\n\nRequires the `MANAGE_USERS` permission.\n",
      successDescription: 'Successfully updated user details',
    })
    .input(
      type({
        userId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        id: type('number.integer'),
        email: type('string'),
        'username?': type('string'),
        'plexToken?': type('string'),
        'plexUsername?': type('string'),
        'userType?': type('number.integer'),
        'permissions?': type('number'),
        'avatar?': type('string'),
        createdAt: type('string'),
        updatedAt: type('string'),
        'requestCount?': type('number'),
      }),
    )
    .output(UserSchema),
  deleteUserUserId: oc
    .route({
      method: 'DELETE',
      path: '/user/{userId}',
      tags: ['users'],
      summary: 'Delete user by ID',
      description:
        'Deletes the user with the provided userId. Requires the `MANAGE_USERS` permission.',
      successDescription: 'User successfully deleted',
    })
    .input(
      type({
        userId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(UserSchema),
  getUserUserIdRequests: oc
    .route({
      method: 'GET',
      path: '/user/{userId}/requests',
      tags: ['users'],
      summary: 'Get requests for a specific user',
      description: "Retrieves a user's requests in a JSON object.\n",
      successDescription: "User's requests returned",
    })
    .input(
      type({
        userId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'take?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
          ).or('null'),
        ),
        'skip?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
          ).or('null'),
        ),
      }),
    )
    .output(type({ 'pageInfo?': PageInfoSchema, 'results?': type(MediaRequestSchema).array() })),
  getUserUserIdQuota: oc
    .route({
      method: 'GET',
      path: '/user/{userId}/quota',
      tags: ['users'],
      summary: 'Get quotas for a specific user',
      description:
        'Returns quota details for a user in a JSON object. Requires `MANAGE_USERS` permission if viewing other users.\n',
      successDescription: 'User quota details in JSON',
    })
    .input(
      type({
        userId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(
      type({
        'movie?': type({
          'days?': 'number',
          'limit?': 'number',
          'used?': 'number',
          'remaining?': 'number',
          'restricted?': 'boolean',
        }),
        'tv?': type({
          'days?': 'number',
          'limit?': 'number',
          'used?': 'number',
          'remaining?': 'number',
          'restricted?': 'boolean',
        }),
      }),
    ),
  getUserUserIdWatchlist: oc
    .route({
      method: 'GET',
      path: '/user/{userId}/watchlist',
      tags: ['users'],
      summary: 'Get the Plex watchlist for a specific user',
      description: "Retrieves a user's Plex Watchlist in a JSON object.\n",
      successDescription: 'Watchlist data returned',
    })
    .input(
      type({
        userId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(
      type({
        'page?': 'number',
        'totalPages?': 'number',
        'totalResults?': 'number',
        'results?': type(
          type({
            'tmdbId?': 'number',
            'ratingKey?': 'string',
            'type?': 'string',
            'title?': 'string',
          }),
        ).array(),
      }),
    ),
  getUserUserIdSettingsMain: oc
    .route({
      method: 'GET',
      path: '/user/{userId}/settings/main',
      tags: ['users'],
      summary: 'Get general settings for a user',
      description:
        'Returns general settings for a specific user. Requires `MANAGE_USERS` permission if viewing other users.',
      successDescription: 'User general settings returned',
    })
    .input(
      type({
        userId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(type({ 'username?': 'string' })),
  postUserUserIdSettingsMain: oc
    .route({
      method: 'POST',
      path: '/user/{userId}/settings/main',
      tags: ['users'],
      summary: 'Update general settings for a user',
      description:
        'Updates and returns general settings for a specific user. Requires `MANAGE_USERS` permission if editing other users.',
      successDescription: 'Updated user general settings returned',
    })
    .input(
      type({
        userId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'username?': type('string | null'),
      }),
    )
    .output(type({ 'username?': 'string' })),
  getUserUserIdSettingsPassword: oc
    .route({
      method: 'GET',
      path: '/user/{userId}/settings/password',
      tags: ['users'],
      summary: 'Get password page informatiom',
      description:
        'Returns important data for the password page to function correctly. Requires `MANAGE_USERS` permission if viewing other users.',
      successDescription: 'User password page information returned',
    })
    .input(
      type({
        userId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(type({ 'hasPassword?': 'boolean' })),
  postUserUserIdSettingsPassword: oc
    .route({
      method: 'POST',
      path: '/user/{userId}/settings/password',
      tags: ['users'],
      summary: 'Update password for a user',
      description:
        "Updates a user's password. Requires `MANAGE_USERS` permission if editing other users.",
      successStatus: 204,
      successDescription: 'User password updated',
    })
    .input(
      type({
        userId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'currentPassword?': type('string | null'),
        newPassword: type('string'),
      }),
    ),
  getUserUserIdSettingsNotifications: oc
    .route({
      method: 'GET',
      path: '/user/{userId}/settings/notifications',
      tags: ['users'],
      summary: 'Get notification settings for a user',
      description:
        'Returns notification settings for a specific user. Requires `MANAGE_USERS` permission if viewing other users.',
      successDescription: 'User notification settings returned',
    })
    .input(
      type({
        userId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(UserSettingsNotificationsSchema),
  postUserUserIdSettingsNotifications: oc
    .route({
      method: 'POST',
      path: '/user/{userId}/settings/notifications',
      tags: ['users'],
      summary: 'Update notification settings for a user',
      description:
        'Updates and returns notification settings for a specific user. Requires `MANAGE_USERS` permission if editing other users.',
      successDescription: 'Updated user notification settings returned',
    })
    .input(
      type({
        userId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'notificationTypes?': NotificationAgentTypesSchema,
        'emailEnabled?': type('boolean'),
        'pgpKey?': type('string | null'),
        'discordEnabled?': type('boolean'),
        'discordEnabledTypes?': type('number | null'),
        'discordId?': type('string | null'),
        'pushbulletAccessToken?': type('string | null'),
        'pushoverApplicationToken?': type('string | null'),
        'pushoverUserKey?': type('string | null'),
        'pushoverSound?': type('string | null'),
        'telegramEnabled?': type('boolean'),
        'telegramBotUsername?': type('string | null'),
        'telegramChatId?': type('string | null'),
        'telegramSendSilently?': type('boolean | null'),
      }),
    )
    .output(UserSettingsNotificationsSchema),
  getUserUserIdSettingsPermissions: oc
    .route({
      method: 'GET',
      path: '/user/{userId}/settings/permissions',
      tags: ['users'],
      summary: 'Get permission settings for a user',
      description:
        'Returns permission settings for a specific user. Requires `MANAGE_USERS` permission if viewing other users.',
      successDescription: 'User permission settings returned',
    })
    .input(
      type({
        userId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(type({ 'permissions?': 'number' })),
  postUserUserIdSettingsPermissions: oc
    .route({
      method: 'POST',
      path: '/user/{userId}/settings/permissions',
      tags: ['users'],
      summary: 'Update permission settings for a user',
      description:
        'Updates and returns permission settings for a specific user. Requires `MANAGE_USERS` permission if editing other users.',
      successDescription: 'Updated user general settings returned',
    })
    .input(
      type({
        userId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        permissions: type('number'),
      }),
    )
    .output(type({ 'permissions?': 'number' })),
  getUserUserIdWatchData: oc
    .route({
      method: 'GET',
      path: '/user/{userId}/watch_data',
      tags: ['users'],
      summary: 'Get watch data',
      description:
        'Returns play count, play duration, and recently watched media.\n\nRequires the `ADMIN` permission to fetch results for other users.\n',
      successDescription: 'Users',
    })
    .input(
      type({
        userId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(type({ 'recentlyWatched?': type(MediaInfoSchema).array(), 'playCount?': 'number' })),
  getSearch: oc
    .route({
      method: 'GET',
      path: '/search',
      tags: ['search'],
      summary: 'Search for movies, TV shows, or people',
      description: 'Returns a list of movies, TV shows, or people a JSON object.',
      successDescription: 'Results',
    })
    .input(
      type({
        query: type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'language?': type('string'),
      }),
    )
    .output(
      type({
        'page?': 'number',
        'totalPages?': 'number',
        'totalResults?': 'number',
        'results?': type(
          type(type(MovieResultSchema).or(TvResultSchema)).or(PersonResultSchema),
        ).array(),
      }),
    ),
  getSearchKeyword: oc
    .route({
      method: 'GET',
      path: '/search/keyword',
      tags: ['search'],
      summary: 'Search for keywords',
      description: 'Returns a list of TMDB keywords matching the search query',
      successDescription: 'Results',
    })
    .input(
      type({
        query: type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(
      type({
        'page?': 'number',
        'totalPages?': 'number',
        'totalResults?': 'number',
        'results?': type(KeywordSchema).array(),
      }),
    ),
  getSearchCompany: oc
    .route({
      method: 'GET',
      path: '/search/company',
      tags: ['search'],
      summary: 'Search for companies',
      description:
        'Returns a list of TMDB companies matching the search query. (Will not return origin country)',
      successDescription: 'Results',
    })
    .input(
      type({
        query: type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(
      type({
        'page?': 'number',
        'totalPages?': 'number',
        'totalResults?': 'number',
        'results?': type(CompanySchema).array(),
      }),
    ),
  getDiscoverMovies: oc
    .route({
      method: 'GET',
      path: '/discover/movies',
      tags: ['search'],
      summary: 'Discover movies',
      description: 'Returns a list of movies in a JSON object.',
      successDescription: 'Results',
    })
    .input(
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'language?': type('string'),
        'genre?': type('string'),
        'studio?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'keywords?': type('string'),
        'sortBy?': type('string'),
        'primaryReleaseDateGte?': type('string'),
        'primaryReleaseDateLte?': type('string'),
        'withRuntimeGte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'withRuntimeLte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'voteAverageGte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'voteAverageLte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'voteCountGte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'voteCountLte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'watchRegion?': type('string'),
        'watchProviders?': type('string'),
      }),
    )
    .output(
      type({
        'page?': 'number',
        'totalPages?': 'number',
        'totalResults?': 'number',
        'results?': type(MovieResultSchema).array(),
      }),
    ),
  getDiscoverMoviesGenreGenreId: oc
    .route({
      method: 'GET',
      path: '/discover/movies/genre/{genreId}',
      tags: ['search'],
      summary: 'Discover movies by genre',
      description: 'Returns a list of movies based on the provided genre ID in a JSON object.',
      successDescription: 'Results',
    })
    .input(
      type({
        genreId: type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'language?': type('string'),
      }),
    )
    .output(
      type({
        'page?': 'number',
        'totalPages?': 'number',
        'totalResults?': 'number',
        'genre?': GenreSchema,
        'results?': type(MovieResultSchema).array(),
      }),
    ),
  getDiscoverMoviesLanguageLanguage: oc
    .route({
      method: 'GET',
      path: '/discover/movies/language/{language}',
      tags: ['search'],
      summary: 'Discover movies by original language',
      description:
        'Returns a list of movies based on the provided ISO 639-1 language code in a JSON object.',
      successDescription: 'Results',
    })
    .input(
      type({
        language: type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(
      type({
        'page?': 'number',
        'totalPages?': 'number',
        'totalResults?': 'number',
        'language?': SpokenLanguageSchema,
        'results?': type(MovieResultSchema).array(),
      }),
    ),
  getDiscoverMoviesStudioStudioId: oc
    .route({
      method: 'GET',
      path: '/discover/movies/studio/{studioId}',
      tags: ['search'],
      summary: 'Discover movies by studio',
      description: 'Returns a list of movies based on the provided studio ID in a JSON object.',
      successDescription: 'Results',
    })
    .input(
      type({
        studioId: type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'language?': type('string'),
      }),
    )
    .output(
      type({
        'page?': 'number',
        'totalPages?': 'number',
        'totalResults?': 'number',
        'studio?': ProductionCompanySchema,
        'results?': type(MovieResultSchema).array(),
      }),
    ),
  getDiscoverMoviesUpcoming: oc
    .route({
      method: 'GET',
      path: '/discover/movies/upcoming',
      tags: ['search'],
      summary: 'Upcoming movies',
      description: 'Returns a list of movies in a JSON object.',
      successDescription: 'Results',
    })
    .input(
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'language?': type('string'),
      }),
    )
    .output(
      type({
        'page?': 'number',
        'totalPages?': 'number',
        'totalResults?': 'number',
        'results?': type(MovieResultSchema).array(),
      }),
    ),
  getDiscoverTv: oc
    .route({
      method: 'GET',
      path: '/discover/tv',
      tags: ['search'],
      summary: 'Discover TV shows',
      description: 'Returns a list of TV shows in a JSON object.',
      successDescription: 'Results',
    })
    .input(
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'language?': type('string'),
        'genre?': type('string'),
        'network?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'keywords?': type('string'),
        'sortBy?': type('string'),
        'firstAirDateGte?': type('string'),
        'firstAirDateLte?': type('string'),
        'withRuntimeGte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'withRuntimeLte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'voteAverageGte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'voteAverageLte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'voteCountGte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'voteCountLte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'watchRegion?': type('string'),
        'watchProviders?': type('string'),
      }),
    )
    .output(
      type({
        'page?': 'number',
        'totalPages?': 'number',
        'totalResults?': 'number',
        'results?': type(TvResultSchema).array(),
      }),
    ),
  getDiscoverTvLanguageLanguage: oc
    .route({
      method: 'GET',
      path: '/discover/tv/language/{language}',
      tags: ['search'],
      summary: 'Discover TV shows by original language',
      description:
        'Returns a list of TV shows based on the provided ISO 639-1 language code in a JSON object.',
      successDescription: 'Results',
    })
    .input(
      type({
        language: type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(
      type({
        'page?': 'number',
        'totalPages?': 'number',
        'totalResults?': 'number',
        'language?': SpokenLanguageSchema,
        'results?': type(TvResultSchema).array(),
      }),
    ),
  getDiscoverTvGenreGenreId: oc
    .route({
      method: 'GET',
      path: '/discover/tv/genre/{genreId}',
      tags: ['search'],
      summary: 'Discover TV shows by genre',
      description: 'Returns a list of TV shows based on the provided genre ID in a JSON object.',
      successDescription: 'Results',
    })
    .input(
      type({
        genreId: type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'language?': type('string'),
      }),
    )
    .output(
      type({
        'page?': 'number',
        'totalPages?': 'number',
        'totalResults?': 'number',
        'genre?': GenreSchema,
        'results?': type(TvResultSchema).array(),
      }),
    ),
  getDiscoverTvNetworkNetworkId: oc
    .route({
      method: 'GET',
      path: '/discover/tv/network/{networkId}',
      tags: ['search'],
      summary: 'Discover TV shows by network',
      description: 'Returns a list of TV shows based on the provided network ID in a JSON object.',
      successDescription: 'Results',
    })
    .input(
      type({
        networkId: type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'language?': type('string'),
      }),
    )
    .output(
      type({
        'page?': 'number',
        'totalPages?': 'number',
        'totalResults?': 'number',
        'network?': NetworkSchema,
        'results?': type(TvResultSchema).array(),
      }),
    ),
  getDiscoverTvUpcoming: oc
    .route({
      method: 'GET',
      path: '/discover/tv/upcoming',
      tags: ['search'],
      summary: 'Discover Upcoming TV shows',
      description: 'Returns a list of upcoming TV shows in a JSON object.',
      successDescription: 'Results',
    })
    .input(
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'language?': type('string'),
      }),
    )
    .output(
      type({
        'page?': 'number',
        'totalPages?': 'number',
        'totalResults?': 'number',
        'results?': type(TvResultSchema).array(),
      }),
    ),
  getDiscoverTrending: oc
    .route({
      method: 'GET',
      path: '/discover/trending',
      tags: ['search'],
      summary: 'Trending movies and TV',
      description: 'Returns a list of movies and TV shows in a JSON object.',
      successDescription: 'Results',
    })
    .input(
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'language?': type('string'),
      }),
    )
    .output(
      type({
        'page?': 'number',
        'totalPages?': 'number',
        'totalResults?': 'number',
        'results?': type(
          type(type(MovieResultSchema).or(TvResultSchema)).or(PersonResultSchema),
        ).array(),
      }),
    ),
  getDiscoverKeywordKeywordIdMovies: oc
    .route({
      method: 'GET',
      path: '/discover/keyword/{keywordId}/movies',
      tags: ['search'],
      summary: 'Get movies from keyword',
      description: 'Returns list of movies based on the provided keyword ID a JSON object.',
      successDescription: 'List of movies',
    })
    .input(
      type({
        keywordId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'language?': type('string'),
      }),
    )
    .output(
      type({
        'page?': 'number',
        'totalPages?': 'number',
        'totalResults?': 'number',
        'results?': type(MovieResultSchema).array(),
      }),
    ),
  getDiscoverGenresliderMovie: oc
    .route({
      method: 'GET',
      path: '/discover/genreslider/movie',
      tags: ['search'],
      summary: 'Get genre slider data for movies',
      description: 'Returns a list of genres with backdrops attached',
      successDescription: 'Genre slider data returned',
    })
    .input(type({ 'language?': type('string') }))
    .output(type(type({ 'id?': 'number', 'backdrops?': 'string[]', 'name?': 'string' })).array()),
  getDiscoverGenresliderTv: oc
    .route({
      method: 'GET',
      path: '/discover/genreslider/tv',
      tags: ['search'],
      summary: 'Get genre slider data for TV series',
      description: 'Returns a list of genres with backdrops attached',
      successDescription: 'Genre slider data returned',
    })
    .input(type({ 'language?': type('string') }))
    .output(type(type({ 'id?': 'number', 'backdrops?': 'string[]', 'name?': 'string' })).array()),
  getDiscoverWatchlist: oc
    .route({
      method: 'GET',
      path: '/discover/watchlist',
      tags: ['search'],
      summary: 'Get the Plex watchlist.',
      successDescription: 'Watchlist data returned',
    })
    .input(
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(
      type({
        'page?': 'number',
        'totalPages?': 'number',
        'totalResults?': 'number',
        'results?': type(
          type({
            'tmdbId?': 'number',
            'ratingKey?': 'string',
            'type?': 'string',
            'title?': 'string',
          }),
        ).array(),
      }),
    ),
  getRequest: oc
    .route({
      method: 'GET',
      path: '/request',
      tags: ['request'],
      summary: 'Get all requests',
      description:
        "Returns all requests if the user has the `ADMIN` or `MANAGE_REQUESTS` permissions. Otherwise, only the logged-in user's requests are returned.\n\nIf the `requestedBy` parameter is specified, only requests from that particular user ID will be returned.\n",
      successDescription: 'Requests returned',
    })
    .input(
      type({
        'take?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
          ).or('null'),
        ),
        'skip?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
          ).or('null'),
        ),
        'filter?': type(
          "'all' | 'approved' | 'available' | 'pending' | 'processing' | 'unavailable' | 'failed' | 'deleted' | 'completed' | null",
        ),
        'sort?': type("'added' | 'modified'"),
        'requestedBy?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
          ).or('null'),
        ),
      }),
    )
    .output(type({ 'pageInfo?': PageInfoSchema, 'results?': type(MediaRequestSchema).array() })),
  postRequest: oc
    .route({
      method: 'POST',
      path: '/request',
      tags: ['request'],
      summary: 'Create new request',
      description:
        'Creates a new request with the provided media ID and type. The `REQUEST` permission is required.\n\nIf the user has the `ADMIN` or `AUTO_APPROVE` permissions, their request will be auomatically approved.\n',
      successStatus: 201,
      successDescription: 'Succesfully created the request',
    })
    .input(
      type({
        mediaType: "'movie' | 'tv'",
        mediaId: 'number',
        'tvdbId?': 'number',
        'seasons?': "number >= 0[] | 'all'",
        'is4k?': 'boolean',
        'serverId?': 'number',
        'profileId?': 'number',
        'rootFolder?': 'string',
        'languageProfileId?': 'number',
        'userId?': 'number | null',
      }),
    )
    .output(MediaRequestSchema),
  getRequestCount: oc
    .route({
      method: 'GET',
      path: '/request/count',
      tags: ['request'],
      summary: 'Gets request counts',
      description: 'Returns the number of pending and approved requests.\n',
      successDescription: 'Request counts returned',
    })
    .output(
      type({
        'total?': 'number',
        'movie?': 'number',
        'tv?': 'number',
        'pending?': 'number',
        'approved?': 'number',
        'declined?': 'number',
        'processing?': 'number',
        'available?': 'number',
      }),
    ),
  getRequestRequestId: oc
    .route({
      method: 'GET',
      path: '/request/{requestId}',
      tags: ['request'],
      summary: 'Get MediaRequest',
      description: 'Returns a specific MediaRequest in a JSON object.',
      successDescription: 'Succesfully returns request',
    })
    .input(type({ requestId: type('string') }))
    .output(MediaRequestSchema),
  putRequestRequestId: oc
    .route({
      method: 'PUT',
      path: '/request/{requestId}',
      tags: ['request'],
      summary: 'Update MediaRequest',
      description:
        'Updates a specific media request and returns the request in a JSON object. Requires the `MANAGE_REQUESTS` permission.',
      successDescription: 'Succesfully updated request',
    })
    .input(
      type({
        requestId: type('string'),
        mediaType: type("'movie' | 'tv'"),
        'seasons?': type('number >= 0[]'),
        'is4k?': type('boolean'),
        'serverId?': type('number'),
        'profileId?': type('number'),
        'rootFolder?': type('string'),
        'languageProfileId?': type('number'),
        'userId?': type('number | null'),
      }),
    )
    .output(MediaRequestSchema),
  deleteRequestRequestId: oc
    .route({
      method: 'DELETE',
      path: '/request/{requestId}',
      tags: ['request'],
      summary: 'Delete request',
      description:
        'Removes a request. If the user has the `MANAGE_REQUESTS` permission, any request can be removed. Otherwise, only pending requests can be removed.',
      successStatus: 204,
      successDescription: 'Succesfully removed request',
    })
    .input(type({ requestId: type('string') })),
  postRequestRequestIdRetry: oc
    .route({
      method: 'POST',
      path: '/request/{requestId}/retry',
      tags: ['request'],
      summary: 'Retry failed request',
      description:
        'Retries a request by resending requests to Sonarr or Radarr.\n\nRequires the `MANAGE_REQUESTS` permission or `ADMIN`.\n',
      successDescription: 'Retry triggered',
    })
    .input(type({ requestId: type('string') }))
    .output(MediaRequestSchema),
  postRequestRequestIdStatus: oc
    .route({
      method: 'POST',
      path: '/request/{requestId}/{status}',
      tags: ['request'],
      summary: "Update a request's status",
      description:
        "Updates a request's status to approved or declined. Also returns the request in a JSON object.\n\nRequires the `MANAGE_REQUESTS` permission or `ADMIN`.\n",
      successDescription: 'Request status changed',
    })
    .input(type({ requestId: type('string'), status: type("'approve' | 'decline'") }))
    .output(MediaRequestSchema),
  getMovieMovieId: oc
    .route({
      method: 'GET',
      path: '/movie/{movieId}',
      tags: ['movies'],
      summary: 'Get movie details',
      description: 'Returns full movie details in a JSON object.',
      successDescription: 'Movie details',
    })
    .input(
      type({
        movieId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'language?': type('string'),
      }),
    )
    .output(MovieDetailsSchema),
  getMovieMovieIdRecommendations: oc
    .route({
      method: 'GET',
      path: '/movie/{movieId}/recommendations',
      tags: ['movies'],
      summary: 'Get recommended movies',
      description:
        'Returns list of recommended movies based on provided movie ID in a JSON object.',
      successDescription: 'List of movies',
    })
    .input(
      type({
        movieId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'language?': type('string'),
      }),
    )
    .output(
      type({
        'page?': 'number',
        'totalPages?': 'number',
        'totalResults?': 'number',
        'results?': type(MovieResultSchema).array(),
      }),
    ),
  getMovieMovieIdSimilar: oc
    .route({
      method: 'GET',
      path: '/movie/{movieId}/similar',
      tags: ['movies'],
      summary: 'Get similar movies',
      description: 'Returns list of similar movies based on the provided movieId in a JSON object.',
      successDescription: 'List of movies',
    })
    .input(
      type({
        movieId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'language?': type('string'),
      }),
    )
    .output(
      type({
        'page?': 'number',
        'totalPages?': 'number',
        'totalResults?': 'number',
        'results?': type(MovieResultSchema).array(),
      }),
    ),
  getMovieMovieIdRatings: oc
    .route({
      method: 'GET',
      path: '/movie/{movieId}/ratings',
      tags: ['movies'],
      summary: 'Get movie ratings',
      description: 'Returns ratings based on the provided movieId in a JSON object.',
      successDescription: 'Ratings returned',
    })
    .input(
      type({
        movieId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(
      type({
        'title?': 'string',
        'year?': 'number',
        'url?': 'string',
        'criticsScore?': 'number',
        'criticsRating?': "'Rotten' | 'Fresh' | 'Certified Fresh'",
        'audienceScore?': 'number',
        'audienceRating?': "'Spilled' | 'Upright'",
      }),
    ),
  getMovieMovieIdRatingscombined: oc
    .route({
      method: 'GET',
      path: '/movie/{movieId}/ratingscombined',
      tags: ['movies'],
      summary: 'Get RT and IMDB movie ratings combined',
      description:
        'Returns ratings from RottenTomatoes and IMDB based on the provided movieId in a JSON object.',
      successDescription: 'Ratings returned',
    })
    .input(
      type({
        movieId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(
      type({
        'rt?': type({
          'title?': 'string',
          'year?': 'number',
          'url?': 'string',
          'criticsScore?': 'number',
          'criticsRating?': "'Rotten' | 'Fresh' | 'Certified Fresh'",
          'audienceScore?': 'number',
          'audienceRating?': "'Spilled' | 'Upright'",
        }),
        'imdb?': type({ 'title?': 'string', 'url?': 'string', 'criticsScore?': 'number' }),
      }),
    ),
  getTvTvId: oc
    .route({
      method: 'GET',
      path: '/tv/{tvId}',
      tags: ['tv'],
      summary: 'Get TV details',
      description: 'Returns full TV details in a JSON object.',
      successDescription: 'TV details',
    })
    .input(
      type({
        tvId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'language?': type('string'),
      }),
    )
    .output(TvDetailsSchema),
  getTvTvIdSeasonSeasonId: oc
    .route({
      method: 'GET',
      path: '/tv/{tvId}/season/{seasonId}',
      tags: ['tv'],
      summary: 'Get season details and episode list',
      description: 'Returns season details with a list of episodes in a JSON object.',
      successDescription: 'TV details',
    })
    .input(
      type({
        tvId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        seasonId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'language?': type('string'),
      }),
    )
    .output(SeasonSchema),
  getTvTvIdRecommendations: oc
    .route({
      method: 'GET',
      path: '/tv/{tvId}/recommendations',
      tags: ['tv'],
      summary: 'Get recommended TV series',
      description:
        'Returns list of recommended TV series based on the provided tvId in a JSON object.',
      successDescription: 'List of TV series',
    })
    .input(
      type({
        tvId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'language?': type('string'),
      }),
    )
    .output(
      type({
        'page?': 'number',
        'totalPages?': 'number',
        'totalResults?': 'number',
        'results?': type(TvResultSchema).array(),
      }),
    ),
  getTvTvIdSimilar: oc
    .route({
      method: 'GET',
      path: '/tv/{tvId}/similar',
      tags: ['tv'],
      summary: 'Get similar TV series',
      description: 'Returns list of similar TV series based on the provided tvId in a JSON object.',
      successDescription: 'List of TV series',
    })
    .input(
      type({
        tvId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'language?': type('string'),
      }),
    )
    .output(
      type({
        'page?': 'number',
        'totalPages?': 'number',
        'totalResults?': 'number',
        'results?': type(TvResultSchema).array(),
      }),
    ),
  getTvTvIdRatings: oc
    .route({
      method: 'GET',
      path: '/tv/{tvId}/ratings',
      tags: ['tv'],
      summary: 'Get TV ratings',
      description: 'Returns ratings based on provided tvId in a JSON object.',
      successDescription: 'Ratings returned',
    })
    .input(
      type({
        tvId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(
      type({
        'title?': 'string',
        'year?': 'number',
        'url?': 'string',
        'criticsScore?': 'number',
        'criticsRating?': "'Rotten' | 'Fresh'",
      }),
    ),
  getPersonPersonId: oc
    .route({
      method: 'GET',
      path: '/person/{personId}',
      tags: ['person'],
      summary: 'Get person details',
      description: 'Returns person details based on provided personId in a JSON object.',
      successDescription: 'Returned person',
    })
    .input(
      type({
        personId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'language?': type('string'),
      }),
    )
    .output(PersonDetailsSchema),
  getPersonPersonIdCombinedCredits: oc
    .route({
      method: 'GET',
      path: '/person/{personId}/combined_credits',
      tags: ['person'],
      summary: 'Get combined credits',
      description:
        "Returns the person's combined credits based on the provided personId in a JSON object.",
      successDescription: 'Returned combined credits',
    })
    .input(
      type({
        personId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'language?': type('string'),
      }),
    )
    .output(
      type({
        'cast?': type(CreditCastSchema).array(),
        'crew?': type(CreditCrewSchema).array(),
        'id?': 'number',
      }),
    ),
  getMedia: oc
    .route({
      method: 'GET',
      path: '/media',
      tags: ['media'],
      summary: 'Get media',
      description: 'Returns all media (can be filtered and limited) in a JSON object.',
      successDescription: 'Returned media',
    })
    .input(
      type({
        'take?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
          ).or('null'),
        ),
        'skip?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
          ).or('null'),
        ),
        'filter?': type(
          "'all' | 'available' | 'partial' | 'allavailable' | 'processing' | 'pending' | 'deleted' | null",
        ),
        'sort?': type("'added' | 'modified' | 'mediaAdded'"),
      }),
    )
    .output(type({ 'pageInfo?': PageInfoSchema, 'results?': type(MediaInfoSchema).array() })),
  deleteMediaMediaId: oc
    .route({
      method: 'DELETE',
      path: '/media/{mediaId}',
      tags: ['media'],
      summary: 'Delete media item',
      description:
        'Removes a media item. The `MANAGE_REQUESTS` permission is required to perform this action.',
      successStatus: 204,
      successDescription: 'Succesfully removed media item',
    })
    .input(type({ mediaId: type('string') })),
  postMediaMediaIdStatus: oc
    .route({
      method: 'POST',
      path: '/media/{mediaId}/{status}',
      tags: ['media'],
      summary: 'Update media status',
      description: "Updates a media item's status and returns the media in JSON format",
      successDescription: 'Returned media',
    })
    .input(
      type({
        mediaId: type('string'),
        status: type("'available' | 'partial' | 'processing' | 'pending' | 'unknown' | 'deleted'"),
        'is4k?': type('boolean'),
      }),
    )
    .output(MediaInfoSchema),
  getMediaMediaIdWatchData: oc
    .route({
      method: 'GET',
      path: '/media/{mediaId}/watch_data',
      tags: ['media'],
      summary: 'Get watch data',
      description:
        'Returns play count, play duration, and users who have watched the media.\n\nRequires the `ADMIN` permission.\n',
      successDescription: 'Users',
    })
    .input(type({ mediaId: type('string') }))
    .output(
      type({
        'data?': type({
          'playCount7Days?': 'number',
          'playCount30Days?': 'number',
          'playCount?': 'number',
          'users?': type(UserSchema).array(),
        }),
        'data4k?': type({
          'playCount7Days?': 'number',
          'playCount30Days?': 'number',
          'playCount?': 'number',
          'users?': type(UserSchema).array(),
        }),
      }),
    ),
  getCollectionCollectionId: oc
    .route({
      method: 'GET',
      path: '/collection/{collectionId}',
      tags: ['collection'],
      summary: 'Get collection details',
      description: 'Returns full collection details in a JSON object.',
      successDescription: 'Collection details',
    })
    .input(
      type({
        collectionId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'language?': type('string'),
      }),
    )
    .output(CollectionSchema),
  getServiceRadarr: oc
    .route({
      method: 'GET',
      path: '/service/radarr',
      tags: ['service'],
      summary: 'Get non-sensitive Radarr server list',
      description: 'Returns a list of Radarr server IDs and names in a JSON object.',
      successDescription: 'Request successful',
    })
    .output(type(RadarrSettingsSchema).array()),
  getServiceRadarrRadarrId: oc
    .route({
      method: 'GET',
      path: '/service/radarr/{radarrId}',
      tags: ['service'],
      summary: 'Get Radarr server quality profiles and root folders',
      description:
        "Returns a Radarr server's quality profile and root folder details in a JSON object.",
      successDescription: 'Request successful',
    })
    .input(
      type({
        radarrId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(type({ 'server?': RadarrSettingsSchema, 'profiles?': ServiceProfileSchema })),
  getServiceSonarr: oc
    .route({
      method: 'GET',
      path: '/service/sonarr',
      tags: ['service'],
      summary: 'Get non-sensitive Sonarr server list',
      description: 'Returns a list of Sonarr server IDs and names in a JSON object.',
      successDescription: 'Request successful',
    })
    .output(type(SonarrSettingsSchema).array()),
  getServiceSonarrSonarrId: oc
    .route({
      method: 'GET',
      path: '/service/sonarr/{sonarrId}',
      tags: ['service'],
      summary: 'Get Sonarr server quality profiles and root folders',
      description:
        "Returns a Sonarr server's quality profile and root folder details in a JSON object.",
      successDescription: 'Request successful',
    })
    .input(
      type({
        sonarrId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(type({ 'server?': SonarrSettingsSchema, 'profiles?': ServiceProfileSchema })),
  getServiceSonarrLookupTmdbId: oc
    .route({
      method: 'GET',
      path: '/service/sonarr/lookup/{tmdbId}',
      tags: ['service'],
      summary: 'Get series from Sonarr',
      description: 'Returns a list of series returned by searching for the name in Sonarr.',
      successDescription: 'Request successful',
    })
    .input(
      type({
        tmdbId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(type(SonarrSeriesSchema).array()),
  getRegions: oc
    .route({
      method: 'GET',
      path: '/regions',
      tags: ['tmdb'],
      summary: 'Regions supported by TMDB',
      description: 'Returns a list of regions in a JSON object.',
      successDescription: 'Results',
    })
    .output(type(type({ 'iso_3166_1?': 'string', 'english_name?': 'string' })).array()),
  getLanguages: oc
    .route({
      method: 'GET',
      path: '/languages',
      tags: ['tmdb'],
      summary: 'Languages supported by TMDB',
      description: 'Returns a list of languages in a JSON object.',
      successDescription: 'Results',
    })
    .output(
      type(type({ 'iso_639_1?': 'string', 'english_name?': 'string', 'name?': 'string' })).array(),
    ),
  getStudioStudioId: oc
    .route({
      method: 'GET',
      path: '/studio/{studioId}',
      tags: ['tmdb'],
      summary: 'Get movie studio details',
      description: 'Returns movie studio details in a JSON object.',
      successDescription: 'Movie studio details',
    })
    .input(
      type({
        studioId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(ProductionCompanySchema),
  getNetworkNetworkId: oc
    .route({
      method: 'GET',
      path: '/network/{networkId}',
      tags: ['tmdb'],
      summary: 'Get TV network details',
      description: 'Returns TV network details in a JSON object.',
      successDescription: 'TV network details',
    })
    .input(
      type({
        networkId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(ProductionCompanySchema),
  getGenresMovie: oc
    .route({
      method: 'GET',
      path: '/genres/movie',
      tags: ['tmdb'],
      summary: 'Get list of official TMDB movie genres',
      description: 'Returns a list of genres in a JSON array.',
      successDescription: 'Results',
    })
    .input(type({ 'language?': type('string') }))
    .output(type(type({ 'id?': 'number', 'name?': 'string' })).array()),
  getGenresTv: oc
    .route({
      method: 'GET',
      path: '/genres/tv',
      tags: ['tmdb'],
      summary: 'Get list of official TMDB movie genres',
      description: 'Returns a list of genres in a JSON array.',
      successDescription: 'Results',
    })
    .input(type({ 'language?': type('string') }))
    .output(type(type({ 'id?': 'number', 'name?': 'string' })).array()),
  getBackdrops: oc
    .route({
      method: 'GET',
      path: '/backdrops',
      tags: ['tmdb'],
      summary: 'Get backdrops of trending items',
      description: 'Returns a list of backdrop image paths in a JSON array.',
      successDescription: 'Results',
    })
    .output(type('string[]')),
  getIssue: oc
    .route({
      method: 'GET',
      path: '/issue',
      tags: ['issue'],
      summary: 'Get all issues',
      description: 'Returns a list of issues in JSON format.\n',
      successDescription: 'Issues returned',
    })
    .input(
      type({
        'take?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
          ).or('null'),
        ),
        'skip?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
          ).or('null'),
        ),
        'sort?': type("'added' | 'modified'"),
        'filter?': type("'all' | 'open' | 'resolved'"),
        'requestedBy?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
          ).or('null'),
        ),
      }),
    )
    .output(type({ 'pageInfo?': PageInfoSchema, 'results?': type(IssueSchema).array() })),
  postIssue: oc
    .route({
      method: 'POST',
      path: '/issue',
      tags: ['issue'],
      summary: 'Create new issue',
      description: 'Creates a new issue\n',
      successStatus: 201,
      successDescription: 'Succesfully created the issue',
    })
    .input(type({ 'issueType?': 'number', 'message?': 'string', 'mediaId?': 'number' }))
    .output(IssueSchema),
  getIssueCount: oc
    .route({
      method: 'GET',
      path: '/issue/count',
      tags: ['issue'],
      summary: 'Gets issue counts',
      description:
        'Returns the number of open and closed issues, as well as the number of issues of each type.\n',
      successDescription: 'Issue counts returned',
    })
    .output(
      type({
        'total?': 'number',
        'video?': 'number',
        'audio?': 'number',
        'subtitles?': 'number',
        'others?': 'number',
        'open?': 'number',
        'closed?': 'number',
      }),
    ),
  getIssueIssueId: oc
    .route({
      method: 'GET',
      path: '/issue/{issueId}',
      tags: ['issue'],
      summary: 'Get issue',
      description: 'Returns a single issue in JSON format.\n',
      successDescription: 'Issues returned',
    })
    .input(
      type({
        issueId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(IssueSchema),
  deleteIssueIssueId: oc
    .route({
      method: 'DELETE',
      path: '/issue/{issueId}',
      tags: ['issue'],
      summary: 'Delete issue',
      description:
        'Removes an issue. If the user has the `MANAGE_ISSUES` permission, any issue can be removed. Otherwise, only a users own issues can be removed.',
      successStatus: 204,
      successDescription: 'Succesfully removed issue',
    })
    .input(type({ issueId: type('string') })),
  postIssueIssueIdComment: oc
    .route({
      method: 'POST',
      path: '/issue/{issueId}/comment',
      tags: ['issue'],
      summary: 'Create a comment',
      description: 'Creates a comment and returns associated issue in JSON format.\n',
      successDescription: 'Issue returned with new comment',
    })
    .input(
      type({
        issueId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        message: type('string'),
      }),
    )
    .output(IssueSchema),
  getIssueCommentCommentId: oc
    .route({
      method: 'GET',
      path: '/issueComment/{commentId}',
      tags: ['issue'],
      summary: 'Get issue comment',
      description: 'Returns a single issue comment in JSON format.\n',
      successDescription: 'Comment returned',
    })
    .input(type({ commentId: type('string') }))
    .output(IssueCommentSchema),
  putIssueCommentCommentId: oc
    .route({
      method: 'PUT',
      path: '/issueComment/{commentId}',
      tags: ['issue'],
      summary: 'Update issue comment',
      description: 'Updates and returns a single issue comment in JSON format.\n',
      successDescription: 'Comment updated',
    })
    .input(type({ commentId: type('string'), 'message?': type('string') }))
    .output(IssueCommentSchema),
  deleteIssueCommentCommentId: oc
    .route({
      method: 'DELETE',
      path: '/issueComment/{commentId}',
      tags: ['issue'],
      summary: 'Delete issue comment',
      description:
        'Deletes an issue comment. Only users with `MANAGE_ISSUES` or the user who created the comment can perform this action.\n',
      successStatus: 204,
      successDescription: 'Succesfully removed issue comment',
    })
    .input(type({ commentId: type('string') })),
  postIssueIssueIdStatus: oc
    .route({
      method: 'POST',
      path: '/issue/{issueId}/{status}',
      tags: ['issue'],
      summary: "Update an issue's status",
      description:
        "Updates an issue's status to approved or declined. Also returns the issue in a JSON object.\n\nRequires the `MANAGE_ISSUES` permission or `ADMIN`.\n",
      successDescription: 'Issue status changed',
    })
    .input(type({ issueId: type('string'), status: type("'open' | 'resolved'") }))
    .output(IssueSchema),
  getKeywordKeywordId: oc
    .route({
      method: 'GET',
      path: '/keyword/{keywordId}',
      tags: ['other'],
      summary: 'Get keyword',
      description: 'Returns a single keyword in JSON format.\n',
      successDescription: 'Keyword returned',
    })
    .input(
      type({
        keywordId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(KeywordSchema),
  getWatchprovidersRegions: oc
    .route({
      method: 'GET',
      path: '/watchproviders/regions',
      tags: ['other'],
      summary: 'Get watch provider regions',
      description: 'Returns a list of all available watch provider regions.\n',
      successDescription: 'Watch provider regions returned',
    })
    .output(type(WatchProviderRegionSchema).array()),
  getWatchprovidersMovies: oc
    .route({
      method: 'GET',
      path: '/watchproviders/movies',
      tags: ['other'],
      summary: 'Get watch provider movies',
      description: 'Returns a list of all available watch providers for movies.\n',
      successDescription: 'Watch providers for movies returned',
    })
    .input(type({ watchRegion: type('string') }))
    .output(type(WatchProviderDetailsSchema).array()),
  getWatchprovidersTv: oc
    .route({
      method: 'GET',
      path: '/watchproviders/tv',
      tags: ['other'],
      summary: 'Get watch provider series',
      description: 'Returns a list of all available watch providers for series.\n',
      successDescription: 'Watch providers for series returned',
    })
    .input(type({ watchRegion: type('string') }))
    .output(type(WatchProviderDetailsSchema).array()),
}
