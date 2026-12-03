import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsersMeCalendarList: t.procedure
    .input(
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          userIp: v.string(),
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1)),
          minAccessRole: v.picklist(['freeBusyReader', 'owner', 'reader', 'writer']),
          pageToken: v.string(),
          showDeleted: v.boolean(),
          showHidden: v.boolean(),
          syncToken: v.string(),
        }),
      ),
    )
    .output(CalendarListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersMeCalendarList: t.procedure
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        colorRgbFormat: v.optional(v.boolean()),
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
        conferenceProperties: v.optional(
          v.pipe(
            ConferencePropertiesSchema,
            v.description(
              'Conferencing properties for this calendar, for example what types of conferences are allowed.',
            ),
          ),
        ),
        defaultReminders: v.optional(
          v.pipe(
            v.array(EventReminderSchema),
            v.description(
              'The default reminders that the authenticated user has for this calendar.',
            ),
          ),
        ),
        deleted: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether this calendar list entry has been deleted from the calendar list. Read-only. Optional. The default is False.',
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
        hidden: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether the calendar has been hidden from the list. Optional. The attribute is only returned when the calendar is hidden, in which case the value is true.',
          ),
        ),
        id: v.optional(v.pipe(v.string(), v.description('Identifier of the calendar.'))),
        kind: v.pipe(
          v.optional(v.string(), 'calendar#calendarListEntry'),
          v.description('Type of the resource ("calendar#calendarListEntry").'),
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
        primary: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether the calendar is the primary calendar of the authenticated user. Read-only. Optional. The default is False.',
          ),
        ),
        selected: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether the calendar content shows up in the calendar UI. Optional. The default is False.',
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersMeCalendarListWatch: t.procedure
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
        minAccessRole: v.optional(v.picklist(['freeBusyReader', 'owner', 'reader', 'writer'])),
        pageToken: v.optional(v.string()),
        showDeleted: v.optional(v.boolean()),
        showHidden: v.optional(v.boolean()),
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
        kind: v.pipe(
          v.optional(v.string(), 'api#channel'),
          v.description(
            'Identifies this as a notification channel used to watch for changes to a resource, which is "api#channel".',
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersMeCalendarListCalendarId: t.procedure
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        calendarId: v.string(),
      }),
    )
    .output(CalendarListEntrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersMeCalendarListCalendarId: t.procedure
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        calendarId: v.string(),
        colorRgbFormat: v.optional(v.boolean()),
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
        conferenceProperties: v.optional(
          v.pipe(
            ConferencePropertiesSchema,
            v.description(
              'Conferencing properties for this calendar, for example what types of conferences are allowed.',
            ),
          ),
        ),
        defaultReminders: v.optional(
          v.pipe(
            v.array(EventReminderSchema),
            v.description(
              'The default reminders that the authenticated user has for this calendar.',
            ),
          ),
        ),
        deleted: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether this calendar list entry has been deleted from the calendar list. Read-only. Optional. The default is False.',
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
        hidden: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether the calendar has been hidden from the list. Optional. The attribute is only returned when the calendar is hidden, in which case the value is true.',
          ),
        ),
        id: v.optional(v.pipe(v.string(), v.description('Identifier of the calendar.'))),
        kind: v.pipe(
          v.optional(v.string(), 'calendar#calendarListEntry'),
          v.description('Type of the resource ("calendar#calendarListEntry").'),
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
        primary: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether the calendar is the primary calendar of the authenticated user. Read-only. Optional. The default is False.',
          ),
        ),
        selected: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether the calendar content shows up in the calendar UI. Optional. The default is False.',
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersMeCalendarListCalendarId: t.procedure
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        calendarId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersMeCalendarListCalendarId: t.procedure
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        calendarId: v.string(),
        colorRgbFormat: v.optional(v.boolean()),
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
        conferenceProperties: v.optional(
          v.pipe(
            ConferencePropertiesSchema,
            v.description(
              'Conferencing properties for this calendar, for example what types of conferences are allowed.',
            ),
          ),
        ),
        defaultReminders: v.optional(
          v.pipe(
            v.array(EventReminderSchema),
            v.description(
              'The default reminders that the authenticated user has for this calendar.',
            ),
          ),
        ),
        deleted: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether this calendar list entry has been deleted from the calendar list. Read-only. Optional. The default is False.',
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
        hidden: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether the calendar has been hidden from the list. Optional. The attribute is only returned when the calendar is hidden, in which case the value is true.',
          ),
        ),
        id: v.optional(v.pipe(v.string(), v.description('Identifier of the calendar.'))),
        kind: v.pipe(
          v.optional(v.string(), 'calendar#calendarListEntry'),
          v.description('Type of the resource ("calendar#calendarListEntry").'),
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
        primary: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether the calendar is the primary calendar of the authenticated user. Read-only. Optional. The default is False.',
          ),
        ),
        selected: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether the calendar content shows up in the calendar UI. Optional. The default is False.',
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersMeSettings: t.procedure
    .input(
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          userIp: v.string(),
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1)),
          pageToken: v.string(),
          syncToken: v.string(),
        }),
      ),
    )
    .output(SettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersMeSettingsWatch: t.procedure
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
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
        kind: v.pipe(
          v.optional(v.string(), 'api#channel'),
          v.description(
            'Identifies this as a notification channel used to watch for changes to a resource, which is "api#channel".',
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersMeSettingsSetting: t.procedure
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        setting: v.string(),
      }),
    )
    .output(SettingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
