import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      alt: v.optional(v.literal('json')),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      userIp: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      ),
      minAccessRole: v.optional(v.picklist(['freeBusyReader', 'owner', 'reader', 'writer'])),
      pageToken: v.optional(v.string()),
      showDeleted: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      showHidden: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      syncToken: v.optional(v.string()),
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
    v.object({
      alt: v.optional(v.literal('json')),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      userIp: v.optional(v.string()),
      colorRgbFormat: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      accessRole: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The effective access role that the authenticated user has on the calendar. Read-only. Possible values are:  \n- "freeBusyReader" - Provides read access to free/busy information. \n- "reader" - Provides read access to the calendar. Private events will appear to users with reader access, but event details will be hidden. \n- "writer" - Provides read and write access to the calendar. Private events will appear to users with writer access, and event details will be visible. \n- "owner" - Provides ownership of the calendar. This role has all of the permissions of the writer role with the additional ability to see and manipulate ACLs.',
          ),
        ),
      ),
      backgroundColor: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The main color of the calendar in the hexadecimal format "#0088aa". This property supersedes the index-based colorId property. To set or change this property, you need to specify colorRgbFormat=true in the parameters of the insert, update and patch methods. Optional.',
          ),
        ),
      ),
      colorId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The color of the calendar. This is an ID referring to an entry in the calendar section of the colors definition (see the colors endpoint). This property is superseded by the backgroundColor and foregroundColor properties and can be ignored when using these properties. Optional.',
          ),
        ),
      ),
      conferenceProperties: v.optional(ConferencePropertiesSchema),
      defaultReminders: v.optional(
        v.pipe(
          v.array(EventReminderSchema),
          v.description('The default reminders that the authenticated user has for this calendar.'),
        ),
      ),
      deleted: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether this calendar list entry has been deleted from the calendar list. Read-only. Optional. The default is False.',
          ),
        ),
      ),
      description: v.optional(
        v.pipe(v.string(), v.description('Description of the calendar. Optional. Read-only.')),
      ),
      etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
      foregroundColor: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The foreground color of the calendar in the hexadecimal format "#ffffff". This property supersedes the index-based colorId property. To set or change this property, you need to specify colorRgbFormat=true in the parameters of the insert, update and patch methods. Optional.',
          ),
        ),
      ),
      hidden: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether the calendar has been hidden from the list. Optional. The attribute is only returned when the calendar is hidden, in which case the value is true.',
          ),
        ),
      ),
      id: v.optional(v.pipe(v.string(), v.description('Identifier of the calendar.'))),
      kind: v.optional(
        v.pipe(
          v.optional(v.string(), 'calendar#calendarListEntry'),
          v.description('Type of the resource ("calendar#calendarListEntry").'),
        ),
      ),
      location: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Geographic location of the calendar as free-form text. Optional. Read-only.',
          ),
        ),
      ),
      notificationSettings: v.optional(
        v.pipe(
          v.partial(
            v.object({
              notifications: v.pipe(
                v.array(CalendarNotificationSchema),
                v.description('The list of notifications set for this calendar.'),
              ),
            }),
          ),
          v.description(
            'The notifications that the authenticated user is receiving for this calendar.',
          ),
        ),
      ),
      primary: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether the calendar is the primary calendar of the authenticated user. Read-only. Optional. The default is False.',
          ),
        ),
      ),
      selected: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether the calendar content shows up in the calendar UI. Optional. The default is False.',
          ),
        ),
      ),
      summary: v.optional(v.pipe(v.string(), v.description('Title of the calendar. Read-only.'))),
      summaryOverride: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The summary that the authenticated user has set for this calendar. Optional.',
          ),
        ),
      ),
      timeZone: v.optional(
        v.pipe(v.string(), v.description('The time zone of the calendar. Optional. Read-only.')),
      ),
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
    v.object({
      alt: v.optional(v.literal('json')),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      userIp: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      ),
      minAccessRole: v.optional(v.picklist(['freeBusyReader', 'owner', 'reader', 'writer'])),
      pageToken: v.optional(v.string()),
      showDeleted: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      showHidden: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      syncToken: v.optional(v.string()),
      address: v.optional(
        v.pipe(
          v.string(),
          v.description('The address where notifications are delivered for this channel.'),
        ),
      ),
      expiration: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Date and time of notification channel expiration, expressed as a Unix timestamp, in milliseconds. Optional.',
          ),
        ),
      ),
      id: v.optional(
        v.pipe(
          v.string(),
          v.description('A UUID or similar unique string that identifies this channel.'),
        ),
      ),
      kind: v.optional(
        v.pipe(
          v.optional(v.string(), 'api#channel'),
          v.description(
            'Identifies this as a notification channel used to watch for changes to a resource, which is "api#channel".',
          ),
        ),
      ),
      params: v.optional(
        v.pipe(
          v.record(
            v.string(),
            v.pipe(v.string(), v.description('Declares a new parameter by name.')),
          ),
          v.description('Additional parameters controlling delivery channel behavior. Optional.'),
        ),
      ),
      payload: v.optional(
        v.pipe(
          v.boolean(),
          v.description('A Boolean value to indicate whether payload is wanted. Optional.'),
        ),
      ),
      resourceId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An opaque ID that identifies the resource being watched on this channel. Stable across different API versions.',
          ),
        ),
      ),
      resourceUri: v.optional(
        v.pipe(
          v.string(),
          v.description('A version-specific identifier for the watched resource.'),
        ),
      ),
      token: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An arbitrary string delivered to the target address with each notification delivered over this channel. Optional.',
          ),
        ),
      ),
      type: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The type of delivery mechanism used for this channel. Valid values are "web_hook" (or "webhook"). Both values refer to a channel where Http requests are used to deliver messages.',
          ),
        ),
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
    v.object({
      calendarId: v.string(),
      alt: v.optional(v.literal('json')),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      userIp: v.optional(v.string()),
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
    v.object({
      calendarId: v.string(),
      alt: v.optional(v.literal('json')),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      userIp: v.optional(v.string()),
      colorRgbFormat: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      accessRole: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The effective access role that the authenticated user has on the calendar. Read-only. Possible values are:  \n- "freeBusyReader" - Provides read access to free/busy information. \n- "reader" - Provides read access to the calendar. Private events will appear to users with reader access, but event details will be hidden. \n- "writer" - Provides read and write access to the calendar. Private events will appear to users with writer access, and event details will be visible. \n- "owner" - Provides ownership of the calendar. This role has all of the permissions of the writer role with the additional ability to see and manipulate ACLs.',
          ),
        ),
      ),
      backgroundColor: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The main color of the calendar in the hexadecimal format "#0088aa". This property supersedes the index-based colorId property. To set or change this property, you need to specify colorRgbFormat=true in the parameters of the insert, update and patch methods. Optional.',
          ),
        ),
      ),
      colorId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The color of the calendar. This is an ID referring to an entry in the calendar section of the colors definition (see the colors endpoint). This property is superseded by the backgroundColor and foregroundColor properties and can be ignored when using these properties. Optional.',
          ),
        ),
      ),
      conferenceProperties: v.optional(ConferencePropertiesSchema),
      defaultReminders: v.optional(
        v.pipe(
          v.array(EventReminderSchema),
          v.description('The default reminders that the authenticated user has for this calendar.'),
        ),
      ),
      deleted: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether this calendar list entry has been deleted from the calendar list. Read-only. Optional. The default is False.',
          ),
        ),
      ),
      description: v.optional(
        v.pipe(v.string(), v.description('Description of the calendar. Optional. Read-only.')),
      ),
      etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
      foregroundColor: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The foreground color of the calendar in the hexadecimal format "#ffffff". This property supersedes the index-based colorId property. To set or change this property, you need to specify colorRgbFormat=true in the parameters of the insert, update and patch methods. Optional.',
          ),
        ),
      ),
      hidden: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether the calendar has been hidden from the list. Optional. The attribute is only returned when the calendar is hidden, in which case the value is true.',
          ),
        ),
      ),
      id: v.optional(v.pipe(v.string(), v.description('Identifier of the calendar.'))),
      kind: v.optional(
        v.pipe(
          v.optional(v.string(), 'calendar#calendarListEntry'),
          v.description('Type of the resource ("calendar#calendarListEntry").'),
        ),
      ),
      location: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Geographic location of the calendar as free-form text. Optional. Read-only.',
          ),
        ),
      ),
      notificationSettings: v.optional(
        v.pipe(
          v.partial(
            v.object({
              notifications: v.pipe(
                v.array(CalendarNotificationSchema),
                v.description('The list of notifications set for this calendar.'),
              ),
            }),
          ),
          v.description(
            'The notifications that the authenticated user is receiving for this calendar.',
          ),
        ),
      ),
      primary: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether the calendar is the primary calendar of the authenticated user. Read-only. Optional. The default is False.',
          ),
        ),
      ),
      selected: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether the calendar content shows up in the calendar UI. Optional. The default is False.',
          ),
        ),
      ),
      summary: v.optional(v.pipe(v.string(), v.description('Title of the calendar. Read-only.'))),
      summaryOverride: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The summary that the authenticated user has set for this calendar. Optional.',
          ),
        ),
      ),
      timeZone: v.optional(
        v.pipe(v.string(), v.description('The time zone of the calendar. Optional. Read-only.')),
      ),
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
    v.object({
      calendarId: v.string(),
      alt: v.optional(v.literal('json')),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      userIp: v.optional(v.string()),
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
    v.object({
      calendarId: v.string(),
      alt: v.optional(v.literal('json')),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      userIp: v.optional(v.string()),
      colorRgbFormat: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      accessRole: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The effective access role that the authenticated user has on the calendar. Read-only. Possible values are:  \n- "freeBusyReader" - Provides read access to free/busy information. \n- "reader" - Provides read access to the calendar. Private events will appear to users with reader access, but event details will be hidden. \n- "writer" - Provides read and write access to the calendar. Private events will appear to users with writer access, and event details will be visible. \n- "owner" - Provides ownership of the calendar. This role has all of the permissions of the writer role with the additional ability to see and manipulate ACLs.',
          ),
        ),
      ),
      backgroundColor: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The main color of the calendar in the hexadecimal format "#0088aa". This property supersedes the index-based colorId property. To set or change this property, you need to specify colorRgbFormat=true in the parameters of the insert, update and patch methods. Optional.',
          ),
        ),
      ),
      colorId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The color of the calendar. This is an ID referring to an entry in the calendar section of the colors definition (see the colors endpoint). This property is superseded by the backgroundColor and foregroundColor properties and can be ignored when using these properties. Optional.',
          ),
        ),
      ),
      conferenceProperties: v.optional(ConferencePropertiesSchema),
      defaultReminders: v.optional(
        v.pipe(
          v.array(EventReminderSchema),
          v.description('The default reminders that the authenticated user has for this calendar.'),
        ),
      ),
      deleted: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether this calendar list entry has been deleted from the calendar list. Read-only. Optional. The default is False.',
          ),
        ),
      ),
      description: v.optional(
        v.pipe(v.string(), v.description('Description of the calendar. Optional. Read-only.')),
      ),
      etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
      foregroundColor: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The foreground color of the calendar in the hexadecimal format "#ffffff". This property supersedes the index-based colorId property. To set or change this property, you need to specify colorRgbFormat=true in the parameters of the insert, update and patch methods. Optional.',
          ),
        ),
      ),
      hidden: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether the calendar has been hidden from the list. Optional. The attribute is only returned when the calendar is hidden, in which case the value is true.',
          ),
        ),
      ),
      id: v.optional(v.pipe(v.string(), v.description('Identifier of the calendar.'))),
      kind: v.optional(
        v.pipe(
          v.optional(v.string(), 'calendar#calendarListEntry'),
          v.description('Type of the resource ("calendar#calendarListEntry").'),
        ),
      ),
      location: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Geographic location of the calendar as free-form text. Optional. Read-only.',
          ),
        ),
      ),
      notificationSettings: v.optional(
        v.pipe(
          v.partial(
            v.object({
              notifications: v.pipe(
                v.array(CalendarNotificationSchema),
                v.description('The list of notifications set for this calendar.'),
              ),
            }),
          ),
          v.description(
            'The notifications that the authenticated user is receiving for this calendar.',
          ),
        ),
      ),
      primary: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether the calendar is the primary calendar of the authenticated user. Read-only. Optional. The default is False.',
          ),
        ),
      ),
      selected: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether the calendar content shows up in the calendar UI. Optional. The default is False.',
          ),
        ),
      ),
      summary: v.optional(v.pipe(v.string(), v.description('Title of the calendar. Read-only.'))),
      summaryOverride: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The summary that the authenticated user has set for this calendar. Optional.',
          ),
        ),
      ),
      timeZone: v.optional(
        v.pipe(v.string(), v.description('The time zone of the calendar. Optional. Read-only.')),
      ),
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
    v.object({
      alt: v.optional(v.literal('json')),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      userIp: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      ),
      pageToken: v.optional(v.string()),
      syncToken: v.optional(v.string()),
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
    v.object({
      alt: v.optional(v.literal('json')),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      userIp: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      ),
      pageToken: v.optional(v.string()),
      syncToken: v.optional(v.string()),
      address: v.optional(
        v.pipe(
          v.string(),
          v.description('The address where notifications are delivered for this channel.'),
        ),
      ),
      expiration: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Date and time of notification channel expiration, expressed as a Unix timestamp, in milliseconds. Optional.',
          ),
        ),
      ),
      id: v.optional(
        v.pipe(
          v.string(),
          v.description('A UUID or similar unique string that identifies this channel.'),
        ),
      ),
      kind: v.optional(
        v.pipe(
          v.optional(v.string(), 'api#channel'),
          v.description(
            'Identifies this as a notification channel used to watch for changes to a resource, which is "api#channel".',
          ),
        ),
      ),
      params: v.optional(
        v.pipe(
          v.record(
            v.string(),
            v.pipe(v.string(), v.description('Declares a new parameter by name.')),
          ),
          v.description('Additional parameters controlling delivery channel behavior. Optional.'),
        ),
      ),
      payload: v.optional(
        v.pipe(
          v.boolean(),
          v.description('A Boolean value to indicate whether payload is wanted. Optional.'),
        ),
      ),
      resourceId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An opaque ID that identifies the resource being watched on this channel. Stable across different API versions.',
          ),
        ),
      ),
      resourceUri: v.optional(
        v.pipe(
          v.string(),
          v.description('A version-specific identifier for the watched resource.'),
        ),
      ),
      token: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An arbitrary string delivered to the target address with each notification delivered over this channel. Optional.',
          ),
        ),
      ),
      type: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The type of delivery mechanism used for this channel. Valid values are "web_hook" (or "webhook"). Both values refer to a channel where Http requests are used to deliver messages.',
          ),
        ),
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
    v.object({
      setting: v.string(),
      alt: v.optional(v.literal('json')),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      userIp: v.optional(v.string()),
    }),
  )
  .output(SettingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
