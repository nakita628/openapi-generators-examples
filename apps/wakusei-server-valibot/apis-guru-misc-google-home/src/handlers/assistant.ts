import { os } from '@orpc/server'
import {
  AccessibilityRequestSchema,
  AlarmVolumeRequestSchema,
  CheckReadyStatusRequestSchema,
  DeleteAlarmsandTimersRequestSchema,
  Example13Schema,
  Example17Schema,
  Example18Schema,
  Example19Schema,
  GetcurrentstateSchema,
  GetcurrentvaluesSchema,
  GetvolumeSchema,
  NightModesettingsRequestSchema,
} from '../components'

export const postAssistantA11yMode = os
  .route({
    method: 'POST',
    path: '/assistant/a11y_mode',
    tags: ['Assistant'],
    summary: 'Accessibility',
    description:
      "This controls Accessibility sounds. `hotword_enabled` is for 'Play start sound' and `endpoint_enabled` is for 'Play end sound'.  \nSending an empty-body POST request returns the current values.  \nEither of the fields or both can be sent and new values will be saved.",
  })
  .input(AccessibilityRequestSchema)
  .output(GetcurrentvaluesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAssistantAlarms = os
  .route({
    method: 'GET',
    path: '/assistant/alarms',
    tags: ['Assistant'],
    summary: 'Get Alarms and Timers',
    description:
      'This gives a list of all active alarms and timers.\n\nBoth alarms and timers have `id`s which can be used to delete them. (There is no known way of creating/deleting yet). The value of `status` have different meanings for alarms and timers (given below).\n\nAlarms have `date_pattern` and `time_pattern` with day, month, year, hour, minute, second. `fire_time` is the same in unix time (milliseconds, not seconds).  \n`status` is 1 for set up and 2 for ringing.\n\nTimers have `original_duration` is the original duration.  \n`status` is 1 for set up and 3 for ringing.',
  })
  .output(Example18Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAssistantAlarmsDelete = os
  .route({
    method: 'POST',
    path: '/assistant/alarms/delete',
    tags: ['Assistant'],
    summary: 'Delete Alarms and Timers',
    description:
      'This deletes alarms and timers by their id.\n\n`ids` is a list of ids to be deleted. Sending invalid id still returns a 200 OK. The `/` in the ids have to be escaped like `\\/`.',
  })
  .input(DeleteAlarmsandTimersRequestSchema)
  .output(Example19Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAssistantAlarmsVolume = os
  .route({
    method: 'POST',
    path: '/assistant/alarms/volume',
    tags: ['Assistant'],
    summary: 'Alarm Volume',
    description:
      'This gets and sets alarms and timers volume.  \n**Note:** This is not the same as normal volume.\n\nVolume is a float number in [0, 1] where 0 is minimum and 1 is maximum.  \nSending an empty body gets the volume. Sending `volume` sets the volume.',
  })
  .input(AlarmVolumeRequestSchema)
  .output(GetvolumeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAssistantCheckReadyStatus = os
  .route({
    method: 'POST',
    path: '/assistant/check_ready_status',
    tags: ['Device Info'],
    summary: 'Check Ready Status',
    description:
      '**Update:** This seems to have changed now and is no longer possible. The error is also new.\n\nSetting `play_ready_message` to true plays a welcome message on the device saying "Hi, I\'m your Google Assistant. I\'m here to help. To learn a few things you can do, continue in the Google Home app."',
  })
  .input(CheckReadyStatusRequestSchema)
  .output(Example13Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAssistantNotifications = os
  .route({
    method: 'POST',
    path: '/assistant/notifications',
    tags: ['Assistant'],
    summary: 'Do Not Disturb',
    description:
      'This is for the Do Not Disturb option. Sending an empty-body POST returns the current value. Sending a new value changes it.',
  })
  .output(GetcurrentstateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAssistantSetNightModeParams = os
  .route({
    method: 'POST',
    path: '/assistant/set_night_mode_params',
    tags: ['Device Settings'],
    summary: 'Night Mode settings',
    description:
      'This sets night mode options.  \nTo view currently set values, use /setup/eureka_info.  \nIf `enabled` is set to false, night mode is disabled and the other values do not matter.  \n`led_brightness` and `volume` refer to the maximum LED Brightness and Volume that is set during night mode.  \n`demo_to_user` is always set to `true` so change in values will be visible in realtime (like brightness).  \n`windows`: A combination of `length_hours` and `start_hour` is used to define start and end times for night mode. In this example, night mode starts at 10 PM (22) and ends at 6 AM (8 hours later). `windows.days` is an array of days of week when night mode will be enabled. Example: 0->Sunday, 1-> Monday, ..., 6->Saturday.',
  })
  .input(NightModesettingsRequestSchema)
  .output(Example17Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
