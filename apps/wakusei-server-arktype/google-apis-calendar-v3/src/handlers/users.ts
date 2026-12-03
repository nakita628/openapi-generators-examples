import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CalendarListEntrySchema,
  CalendarListSchema,
  CalendarNotificationSchema,
  ChannelSchema,
  ConferencePropertiesSchema,
  EventReminderSchema,
  SettingSchema,
  SettingsSchema,
} from '../components'

export const getUsersMeCalendarList = os
  .route({
    method: 'GET',
    path: '/users/me/calendarList',
    tags: ['calendarList'],
    description: "Returns the calendars on the user's calendar list.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'minAccessRole?': type("'freeBusyReader' | 'owner' | 'reader' | 'writer'"),
      'pageToken?': type('string'),
      'showDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'showHidden?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'syncToken?': type('string'),
    }),
  )
  .output(CalendarListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersMeCalendarList = os
  .route({
    method: 'POST',
    path: '/users/me/calendarList',
    tags: ['calendarList'],
    description: "Inserts an existing calendar into the user's calendar list.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      'colorRgbFormat?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'accessRole?': type('string').describe(
        'The effective access role that the authenticated user has on the calendar. Read-only. Possible values are:  \n- "freeBusyReader" - Provides read access to free/busy information. \n- "reader" - Provides read access to the calendar. Private events will appear to users with reader access, but event details will be hidden. \n- "writer" - Provides read and write access to the calendar. Private events will appear to users with writer access, and event details will be visible. \n- "owner" - Provides ownership of the calendar. This role has all of the permissions of the writer role with the additional ability to see and manipulate ACLs.',
      ),
      'backgroundColor?': type('string').describe(
        'The main color of the calendar in the hexadecimal format "#0088aa". This property supersedes the index-based colorId property. To set or change this property, you need to specify colorRgbFormat=true in the parameters of the insert, update and patch methods. Optional.',
      ),
      'colorId?': type('string').describe(
        'The color of the calendar. This is an ID referring to an entry in the calendar section of the colors definition (see the colors endpoint). This property is superseded by the backgroundColor and foregroundColor properties and can be ignored when using these properties. Optional.',
      ),
      'conferenceProperties?': ConferencePropertiesSchema,
      'defaultReminders?': type(EventReminderSchema)
        .array()
        .describe('The default reminders that the authenticated user has for this calendar.'),
      'deleted?': type('boolean').describe(
        'Whether this calendar list entry has been deleted from the calendar list. Read-only. Optional. The default is False.',
      ),
      'description?': type('string').describe('Description of the calendar. Optional. Read-only.'),
      'etag?': type('string').describe('ETag of the resource.'),
      'foregroundColor?': type('string').describe(
        'The foreground color of the calendar in the hexadecimal format "#ffffff". This property supersedes the index-based colorId property. To set or change this property, you need to specify colorRgbFormat=true in the parameters of the insert, update and patch methods. Optional.',
      ),
      'hidden?': type('boolean').describe(
        'Whether the calendar has been hidden from the list. Optional. The attribute is only returned when the calendar is hidden, in which case the value is true.',
      ),
      'id?': type('string').describe('Identifier of the calendar.'),
      'kind?': type('string').describe('Type of the resource ("calendar#calendarListEntry").'),
      'location?': type('string').describe(
        'Geographic location of the calendar as free-form text. Optional. Read-only.',
      ),
      'notificationSettings?': type({
        'notifications?': type(CalendarNotificationSchema)
          .array()
          .describe('The list of notifications set for this calendar.'),
      }).describe('The notifications that the authenticated user is receiving for this calendar.'),
      'primary?': type('boolean').describe(
        'Whether the calendar is the primary calendar of the authenticated user. Read-only. Optional. The default is False.',
      ),
      'selected?': type('boolean').describe(
        'Whether the calendar content shows up in the calendar UI. Optional. The default is False.',
      ),
      'summary?': type('string').describe('Title of the calendar. Read-only.'),
      'summaryOverride?': type('string').describe(
        'The summary that the authenticated user has set for this calendar. Optional.',
      ),
      'timeZone?': type('string').describe('The time zone of the calendar. Optional. Read-only.'),
    }),
  )
  .output(CalendarListEntrySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersMeCalendarListWatch = os
  .route({
    method: 'POST',
    path: '/users/me/calendarList/watch',
    tags: ['calendarList'],
    description: 'Watch for changes to CalendarList resources.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'minAccessRole?': type("'freeBusyReader' | 'owner' | 'reader' | 'writer'"),
      'pageToken?': type('string'),
      'showDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'showHidden?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'syncToken?': type('string'),
      'address?': type('string').describe(
        'The address where notifications are delivered for this channel.',
      ),
      'expiration?': type('string').describe(
        'Date and time of notification channel expiration, expressed as a Unix timestamp, in milliseconds. Optional.',
      ),
      'id?': type('string').describe(
        'A UUID or similar unique string that identifies this channel.',
      ),
      'kind?': type('string').describe(
        'Identifies this as a notification channel used to watch for changes to a resource, which is "api#channel".',
      ),
      'params?': type({
        '[string]': type('string').describe('Declares a new parameter by name.'),
      }).describe('Additional parameters controlling delivery channel behavior. Optional.'),
      'payload?': type('boolean').describe(
        'A Boolean value to indicate whether payload is wanted. Optional.',
      ),
      'resourceId?': type('string').describe(
        'An opaque ID that identifies the resource being watched on this channel. Stable across different API versions.',
      ),
      'resourceUri?': type('string').describe(
        'A version-specific identifier for the watched resource.',
      ),
      'token?': type('string').describe(
        'An arbitrary string delivered to the target address with each notification delivered over this channel. Optional.',
      ),
      'type?': type('string').describe(
        'The type of delivery mechanism used for this channel. Valid values are "web_hook" (or "webhook"). Both values refer to a channel where Http requests are used to deliver messages.',
      ),
    }),
  )
  .output(ChannelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersMeCalendarListCalendarId = os
  .route({
    method: 'GET',
    path: '/users/me/calendarList/{calendarId}',
    tags: ['calendarList'],
    description: "Returns a calendar from the user's calendar list.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      calendarId: type('string'),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
    }),
  )
  .output(CalendarListEntrySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersMeCalendarListCalendarId = os
  .route({
    method: 'PUT',
    path: '/users/me/calendarList/{calendarId}',
    tags: ['calendarList'],
    description: "Updates an existing calendar on the user's calendar list.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      calendarId: type('string'),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      'colorRgbFormat?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'accessRole?': type('string').describe(
        'The effective access role that the authenticated user has on the calendar. Read-only. Possible values are:  \n- "freeBusyReader" - Provides read access to free/busy information. \n- "reader" - Provides read access to the calendar. Private events will appear to users with reader access, but event details will be hidden. \n- "writer" - Provides read and write access to the calendar. Private events will appear to users with writer access, and event details will be visible. \n- "owner" - Provides ownership of the calendar. This role has all of the permissions of the writer role with the additional ability to see and manipulate ACLs.',
      ),
      'backgroundColor?': type('string').describe(
        'The main color of the calendar in the hexadecimal format "#0088aa". This property supersedes the index-based colorId property. To set or change this property, you need to specify colorRgbFormat=true in the parameters of the insert, update and patch methods. Optional.',
      ),
      'colorId?': type('string').describe(
        'The color of the calendar. This is an ID referring to an entry in the calendar section of the colors definition (see the colors endpoint). This property is superseded by the backgroundColor and foregroundColor properties and can be ignored when using these properties. Optional.',
      ),
      'conferenceProperties?': ConferencePropertiesSchema,
      'defaultReminders?': type(EventReminderSchema)
        .array()
        .describe('The default reminders that the authenticated user has for this calendar.'),
      'deleted?': type('boolean').describe(
        'Whether this calendar list entry has been deleted from the calendar list. Read-only. Optional. The default is False.',
      ),
      'description?': type('string').describe('Description of the calendar. Optional. Read-only.'),
      'etag?': type('string').describe('ETag of the resource.'),
      'foregroundColor?': type('string').describe(
        'The foreground color of the calendar in the hexadecimal format "#ffffff". This property supersedes the index-based colorId property. To set or change this property, you need to specify colorRgbFormat=true in the parameters of the insert, update and patch methods. Optional.',
      ),
      'hidden?': type('boolean').describe(
        'Whether the calendar has been hidden from the list. Optional. The attribute is only returned when the calendar is hidden, in which case the value is true.',
      ),
      'id?': type('string').describe('Identifier of the calendar.'),
      'kind?': type('string').describe('Type of the resource ("calendar#calendarListEntry").'),
      'location?': type('string').describe(
        'Geographic location of the calendar as free-form text. Optional. Read-only.',
      ),
      'notificationSettings?': type({
        'notifications?': type(CalendarNotificationSchema)
          .array()
          .describe('The list of notifications set for this calendar.'),
      }).describe('The notifications that the authenticated user is receiving for this calendar.'),
      'primary?': type('boolean').describe(
        'Whether the calendar is the primary calendar of the authenticated user. Read-only. Optional. The default is False.',
      ),
      'selected?': type('boolean').describe(
        'Whether the calendar content shows up in the calendar UI. Optional. The default is False.',
      ),
      'summary?': type('string').describe('Title of the calendar. Read-only.'),
      'summaryOverride?': type('string').describe(
        'The summary that the authenticated user has set for this calendar. Optional.',
      ),
      'timeZone?': type('string').describe('The time zone of the calendar. Optional. Read-only.'),
    }),
  )
  .output(CalendarListEntrySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersMeCalendarListCalendarId = os
  .route({
    method: 'DELETE',
    path: '/users/me/calendarList/{calendarId}',
    tags: ['calendarList'],
    description: "Removes a calendar from the user's calendar list.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      calendarId: type('string'),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersMeCalendarListCalendarId = os
  .route({
    method: 'PATCH',
    path: '/users/me/calendarList/{calendarId}',
    tags: ['calendarList'],
    description:
      "Updates an existing calendar on the user's calendar list. This method supports patch semantics.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      calendarId: type('string'),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      'colorRgbFormat?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'accessRole?': type('string').describe(
        'The effective access role that the authenticated user has on the calendar. Read-only. Possible values are:  \n- "freeBusyReader" - Provides read access to free/busy information. \n- "reader" - Provides read access to the calendar. Private events will appear to users with reader access, but event details will be hidden. \n- "writer" - Provides read and write access to the calendar. Private events will appear to users with writer access, and event details will be visible. \n- "owner" - Provides ownership of the calendar. This role has all of the permissions of the writer role with the additional ability to see and manipulate ACLs.',
      ),
      'backgroundColor?': type('string').describe(
        'The main color of the calendar in the hexadecimal format "#0088aa". This property supersedes the index-based colorId property. To set or change this property, you need to specify colorRgbFormat=true in the parameters of the insert, update and patch methods. Optional.',
      ),
      'colorId?': type('string').describe(
        'The color of the calendar. This is an ID referring to an entry in the calendar section of the colors definition (see the colors endpoint). This property is superseded by the backgroundColor and foregroundColor properties and can be ignored when using these properties. Optional.',
      ),
      'conferenceProperties?': ConferencePropertiesSchema,
      'defaultReminders?': type(EventReminderSchema)
        .array()
        .describe('The default reminders that the authenticated user has for this calendar.'),
      'deleted?': type('boolean').describe(
        'Whether this calendar list entry has been deleted from the calendar list. Read-only. Optional. The default is False.',
      ),
      'description?': type('string').describe('Description of the calendar. Optional. Read-only.'),
      'etag?': type('string').describe('ETag of the resource.'),
      'foregroundColor?': type('string').describe(
        'The foreground color of the calendar in the hexadecimal format "#ffffff". This property supersedes the index-based colorId property. To set or change this property, you need to specify colorRgbFormat=true in the parameters of the insert, update and patch methods. Optional.',
      ),
      'hidden?': type('boolean').describe(
        'Whether the calendar has been hidden from the list. Optional. The attribute is only returned when the calendar is hidden, in which case the value is true.',
      ),
      'id?': type('string').describe('Identifier of the calendar.'),
      'kind?': type('string').describe('Type of the resource ("calendar#calendarListEntry").'),
      'location?': type('string').describe(
        'Geographic location of the calendar as free-form text. Optional. Read-only.',
      ),
      'notificationSettings?': type({
        'notifications?': type(CalendarNotificationSchema)
          .array()
          .describe('The list of notifications set for this calendar.'),
      }).describe('The notifications that the authenticated user is receiving for this calendar.'),
      'primary?': type('boolean').describe(
        'Whether the calendar is the primary calendar of the authenticated user. Read-only. Optional. The default is False.',
      ),
      'selected?': type('boolean').describe(
        'Whether the calendar content shows up in the calendar UI. Optional. The default is False.',
      ),
      'summary?': type('string').describe('Title of the calendar. Read-only.'),
      'summaryOverride?': type('string').describe(
        'The summary that the authenticated user has set for this calendar. Optional.',
      ),
      'timeZone?': type('string').describe('The time zone of the calendar. Optional. Read-only.'),
    }),
  )
  .output(CalendarListEntrySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersMeSettings = os
  .route({
    method: 'GET',
    path: '/users/me/settings',
    tags: ['settings'],
    description: 'Returns all user settings for the authenticated user.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'pageToken?': type('string'),
      'syncToken?': type('string'),
    }),
  )
  .output(SettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersMeSettingsWatch = os
  .route({
    method: 'POST',
    path: '/users/me/settings/watch',
    tags: ['settings'],
    description: 'Watch for changes to Settings resources.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'pageToken?': type('string'),
      'syncToken?': type('string'),
      'address?': type('string').describe(
        'The address where notifications are delivered for this channel.',
      ),
      'expiration?': type('string').describe(
        'Date and time of notification channel expiration, expressed as a Unix timestamp, in milliseconds. Optional.',
      ),
      'id?': type('string').describe(
        'A UUID or similar unique string that identifies this channel.',
      ),
      'kind?': type('string').describe(
        'Identifies this as a notification channel used to watch for changes to a resource, which is "api#channel".',
      ),
      'params?': type({
        '[string]': type('string').describe('Declares a new parameter by name.'),
      }).describe('Additional parameters controlling delivery channel behavior. Optional.'),
      'payload?': type('boolean').describe(
        'A Boolean value to indicate whether payload is wanted. Optional.',
      ),
      'resourceId?': type('string').describe(
        'An opaque ID that identifies the resource being watched on this channel. Stable across different API versions.',
      ),
      'resourceUri?': type('string').describe(
        'A version-specific identifier for the watched resource.',
      ),
      'token?': type('string').describe(
        'An arbitrary string delivered to the target address with each notification delivered over this channel. Optional.',
      ),
      'type?': type('string').describe(
        'The type of delivery mechanism used for this channel. Valid values are "web_hook" (or "webhook"). Both values refer to a channel where Http requests are used to deliver messages.',
      ),
    }),
  )
  .output(ChannelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersMeSettingsSetting = os
  .route({
    method: 'GET',
    path: '/users/me/settings/{setting}',
    tags: ['settings'],
    description: 'Returns a single user setting.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      setting: type('string'),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
    }),
  )
  .output(SettingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
