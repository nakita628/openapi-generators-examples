import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        maxResults: z.int().min(1).exactOptional(),
        minAccessRole: z.enum(['freeBusyReader', 'owner', 'reader', 'writer']).exactOptional(),
        pageToken: z.string().exactOptional(),
        showDeleted: z.boolean().exactOptional(),
        showHidden: z.boolean().exactOptional(),
        syncToken: z.string().exactOptional(),
      }),
    )
    .output(CalendarListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersMeCalendarList: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        colorRgbFormat: z.boolean().exactOptional(),
        accessRole: z
          .string()
          .meta({
            description:
              'The effective access role that the authenticated user has on the calendar. Read-only. Possible values are:  \n- "freeBusyReader" - Provides read access to free/busy information. \n- "reader" - Provides read access to the calendar. Private events will appear to users with reader access, but event details will be hidden. \n- "writer" - Provides read and write access to the calendar. Private events will appear to users with writer access, and event details will be visible. \n- "owner" - Provides ownership of the calendar. This role has all of the permissions of the writer role with the additional ability to see and manipulate ACLs.',
          })
          .exactOptional(),
        backgroundColor: z
          .string()
          .meta({
            description:
              'The main color of the calendar in the hexadecimal format "#0088aa". This property supersedes the index-based colorId property. To set or change this property, you need to specify colorRgbFormat=true in the parameters of the insert, update and patch methods. Optional.',
          })
          .exactOptional(),
        colorId: z
          .string()
          .meta({
            description:
              'The color of the calendar. This is an ID referring to an entry in the calendar section of the colors definition (see the colors endpoint). This property is superseded by the backgroundColor and foregroundColor properties and can be ignored when using these properties. Optional.',
          })
          .exactOptional(),
        conferenceProperties: ConferencePropertiesSchema.meta({
          description:
            'Conferencing properties for this calendar, for example what types of conferences are allowed.',
        }).exactOptional(),
        defaultReminders: z
          .array(EventReminderSchema)
          .meta({
            description: 'The default reminders that the authenticated user has for this calendar.',
          })
          .exactOptional(),
        deleted: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether this calendar list entry has been deleted from the calendar list. Read-only. Optional. The default is False.',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'Description of the calendar. Optional. Read-only.' })
          .exactOptional(),
        etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
        foregroundColor: z
          .string()
          .meta({
            description:
              'The foreground color of the calendar in the hexadecimal format "#ffffff". This property supersedes the index-based colorId property. To set or change this property, you need to specify colorRgbFormat=true in the parameters of the insert, update and patch methods. Optional.',
          })
          .exactOptional(),
        hidden: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether the calendar has been hidden from the list. Optional. The attribute is only returned when the calendar is hidden, in which case the value is true.',
          })
          .exactOptional(),
        id: z.string().meta({ description: 'Identifier of the calendar.' }).exactOptional(),
        kind: z
          .string()
          .default('calendar#calendarListEntry')
          .meta({ description: 'Type of the resource ("calendar#calendarListEntry").' })
          .exactOptional(),
        location: z
          .string()
          .meta({
            description:
              'Geographic location of the calendar as free-form text. Optional. Read-only.',
          })
          .exactOptional(),
        notificationSettings: z
          .object({
            notifications: z
              .array(CalendarNotificationSchema)
              .meta({ description: 'The list of notifications set for this calendar.' })
              .exactOptional(),
          })
          .meta({
            description:
              'The notifications that the authenticated user is receiving for this calendar.',
          })
          .exactOptional(),
        primary: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether the calendar is the primary calendar of the authenticated user. Read-only. Optional. The default is False.',
          })
          .exactOptional(),
        selected: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether the calendar content shows up in the calendar UI. Optional. The default is False.',
          })
          .exactOptional(),
        summary: z
          .string()
          .meta({ description: 'Title of the calendar. Read-only.' })
          .exactOptional(),
        summaryOverride: z
          .string()
          .meta({
            description:
              'The summary that the authenticated user has set for this calendar. Optional.',
          })
          .exactOptional(),
        timeZone: z
          .string()
          .meta({ description: 'The time zone of the calendar. Optional. Read-only.' })
          .exactOptional(),
      }),
    )
    .output(CalendarListEntrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersMeCalendarListWatch: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        maxResults: z.int().min(1).exactOptional(),
        minAccessRole: z.enum(['freeBusyReader', 'owner', 'reader', 'writer']).exactOptional(),
        pageToken: z.string().exactOptional(),
        showDeleted: z.boolean().exactOptional(),
        showHidden: z.boolean().exactOptional(),
        syncToken: z.string().exactOptional(),
        address: z
          .string()
          .meta({ description: 'The address where notifications are delivered for this channel.' })
          .exactOptional(),
        expiration: z
          .string()
          .meta({
            description:
              'Date and time of notification channel expiration, expressed as a Unix timestamp, in milliseconds. Optional.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'A UUID or similar unique string that identifies this channel.' })
          .exactOptional(),
        kind: z
          .string()
          .default('api#channel')
          .meta({
            description:
              'Identifies this as a notification channel used to watch for changes to a resource, which is "api#channel".',
          })
          .exactOptional(),
        params: z
          .record(z.string(), z.string().meta({ description: 'Declares a new parameter by name.' }))
          .meta({
            description: 'Additional parameters controlling delivery channel behavior. Optional.',
          })
          .exactOptional(),
        payload: z
          .boolean()
          .meta({ description: 'A Boolean value to indicate whether payload is wanted. Optional.' })
          .exactOptional(),
        resourceId: z
          .string()
          .meta({
            description:
              'An opaque ID that identifies the resource being watched on this channel. Stable across different API versions.',
          })
          .exactOptional(),
        resourceUri: z
          .string()
          .meta({ description: 'A version-specific identifier for the watched resource.' })
          .exactOptional(),
        token: z
          .string()
          .meta({
            description:
              'An arbitrary string delivered to the target address with each notification delivered over this channel. Optional.',
          })
          .exactOptional(),
        type: z
          .string()
          .meta({
            description:
              'The type of delivery mechanism used for this channel. Valid values are "web_hook" (or "webhook"). Both values refer to a channel where Http requests are used to deliver messages.',
          })
          .exactOptional(),
      }),
    )
    .output(ChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersMeCalendarListCalendarId: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        calendarId: z.string(),
      }),
    )
    .output(CalendarListEntrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersMeCalendarListCalendarId: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        calendarId: z.string(),
        colorRgbFormat: z.boolean().exactOptional(),
        accessRole: z
          .string()
          .meta({
            description:
              'The effective access role that the authenticated user has on the calendar. Read-only. Possible values are:  \n- "freeBusyReader" - Provides read access to free/busy information. \n- "reader" - Provides read access to the calendar. Private events will appear to users with reader access, but event details will be hidden. \n- "writer" - Provides read and write access to the calendar. Private events will appear to users with writer access, and event details will be visible. \n- "owner" - Provides ownership of the calendar. This role has all of the permissions of the writer role with the additional ability to see and manipulate ACLs.',
          })
          .exactOptional(),
        backgroundColor: z
          .string()
          .meta({
            description:
              'The main color of the calendar in the hexadecimal format "#0088aa". This property supersedes the index-based colorId property. To set or change this property, you need to specify colorRgbFormat=true in the parameters of the insert, update and patch methods. Optional.',
          })
          .exactOptional(),
        colorId: z
          .string()
          .meta({
            description:
              'The color of the calendar. This is an ID referring to an entry in the calendar section of the colors definition (see the colors endpoint). This property is superseded by the backgroundColor and foregroundColor properties and can be ignored when using these properties. Optional.',
          })
          .exactOptional(),
        conferenceProperties: ConferencePropertiesSchema.meta({
          description:
            'Conferencing properties for this calendar, for example what types of conferences are allowed.',
        }).exactOptional(),
        defaultReminders: z
          .array(EventReminderSchema)
          .meta({
            description: 'The default reminders that the authenticated user has for this calendar.',
          })
          .exactOptional(),
        deleted: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether this calendar list entry has been deleted from the calendar list. Read-only. Optional. The default is False.',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'Description of the calendar. Optional. Read-only.' })
          .exactOptional(),
        etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
        foregroundColor: z
          .string()
          .meta({
            description:
              'The foreground color of the calendar in the hexadecimal format "#ffffff". This property supersedes the index-based colorId property. To set or change this property, you need to specify colorRgbFormat=true in the parameters of the insert, update and patch methods. Optional.',
          })
          .exactOptional(),
        hidden: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether the calendar has been hidden from the list. Optional. The attribute is only returned when the calendar is hidden, in which case the value is true.',
          })
          .exactOptional(),
        id: z.string().meta({ description: 'Identifier of the calendar.' }).exactOptional(),
        kind: z
          .string()
          .default('calendar#calendarListEntry')
          .meta({ description: 'Type of the resource ("calendar#calendarListEntry").' })
          .exactOptional(),
        location: z
          .string()
          .meta({
            description:
              'Geographic location of the calendar as free-form text. Optional. Read-only.',
          })
          .exactOptional(),
        notificationSettings: z
          .object({
            notifications: z
              .array(CalendarNotificationSchema)
              .meta({ description: 'The list of notifications set for this calendar.' })
              .exactOptional(),
          })
          .meta({
            description:
              'The notifications that the authenticated user is receiving for this calendar.',
          })
          .exactOptional(),
        primary: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether the calendar is the primary calendar of the authenticated user. Read-only. Optional. The default is False.',
          })
          .exactOptional(),
        selected: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether the calendar content shows up in the calendar UI. Optional. The default is False.',
          })
          .exactOptional(),
        summary: z
          .string()
          .meta({ description: 'Title of the calendar. Read-only.' })
          .exactOptional(),
        summaryOverride: z
          .string()
          .meta({
            description:
              'The summary that the authenticated user has set for this calendar. Optional.',
          })
          .exactOptional(),
        timeZone: z
          .string()
          .meta({ description: 'The time zone of the calendar. Optional. Read-only.' })
          .exactOptional(),
      }),
    )
    .output(CalendarListEntrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersMeCalendarListCalendarId: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        calendarId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersMeCalendarListCalendarId: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        calendarId: z.string(),
        colorRgbFormat: z.boolean().exactOptional(),
        accessRole: z
          .string()
          .meta({
            description:
              'The effective access role that the authenticated user has on the calendar. Read-only. Possible values are:  \n- "freeBusyReader" - Provides read access to free/busy information. \n- "reader" - Provides read access to the calendar. Private events will appear to users with reader access, but event details will be hidden. \n- "writer" - Provides read and write access to the calendar. Private events will appear to users with writer access, and event details will be visible. \n- "owner" - Provides ownership of the calendar. This role has all of the permissions of the writer role with the additional ability to see and manipulate ACLs.',
          })
          .exactOptional(),
        backgroundColor: z
          .string()
          .meta({
            description:
              'The main color of the calendar in the hexadecimal format "#0088aa". This property supersedes the index-based colorId property. To set or change this property, you need to specify colorRgbFormat=true in the parameters of the insert, update and patch methods. Optional.',
          })
          .exactOptional(),
        colorId: z
          .string()
          .meta({
            description:
              'The color of the calendar. This is an ID referring to an entry in the calendar section of the colors definition (see the colors endpoint). This property is superseded by the backgroundColor and foregroundColor properties and can be ignored when using these properties. Optional.',
          })
          .exactOptional(),
        conferenceProperties: ConferencePropertiesSchema.meta({
          description:
            'Conferencing properties for this calendar, for example what types of conferences are allowed.',
        }).exactOptional(),
        defaultReminders: z
          .array(EventReminderSchema)
          .meta({
            description: 'The default reminders that the authenticated user has for this calendar.',
          })
          .exactOptional(),
        deleted: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether this calendar list entry has been deleted from the calendar list. Read-only. Optional. The default is False.',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'Description of the calendar. Optional. Read-only.' })
          .exactOptional(),
        etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
        foregroundColor: z
          .string()
          .meta({
            description:
              'The foreground color of the calendar in the hexadecimal format "#ffffff". This property supersedes the index-based colorId property. To set or change this property, you need to specify colorRgbFormat=true in the parameters of the insert, update and patch methods. Optional.',
          })
          .exactOptional(),
        hidden: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether the calendar has been hidden from the list. Optional. The attribute is only returned when the calendar is hidden, in which case the value is true.',
          })
          .exactOptional(),
        id: z.string().meta({ description: 'Identifier of the calendar.' }).exactOptional(),
        kind: z
          .string()
          .default('calendar#calendarListEntry')
          .meta({ description: 'Type of the resource ("calendar#calendarListEntry").' })
          .exactOptional(),
        location: z
          .string()
          .meta({
            description:
              'Geographic location of the calendar as free-form text. Optional. Read-only.',
          })
          .exactOptional(),
        notificationSettings: z
          .object({
            notifications: z
              .array(CalendarNotificationSchema)
              .meta({ description: 'The list of notifications set for this calendar.' })
              .exactOptional(),
          })
          .meta({
            description:
              'The notifications that the authenticated user is receiving for this calendar.',
          })
          .exactOptional(),
        primary: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether the calendar is the primary calendar of the authenticated user. Read-only. Optional. The default is False.',
          })
          .exactOptional(),
        selected: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether the calendar content shows up in the calendar UI. Optional. The default is False.',
          })
          .exactOptional(),
        summary: z
          .string()
          .meta({ description: 'Title of the calendar. Read-only.' })
          .exactOptional(),
        summaryOverride: z
          .string()
          .meta({
            description:
              'The summary that the authenticated user has set for this calendar. Optional.',
          })
          .exactOptional(),
        timeZone: z
          .string()
          .meta({ description: 'The time zone of the calendar. Optional. Read-only.' })
          .exactOptional(),
      }),
    )
    .output(CalendarListEntrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersMeSettings: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        maxResults: z.int().min(1).exactOptional(),
        pageToken: z.string().exactOptional(),
        syncToken: z.string().exactOptional(),
      }),
    )
    .output(SettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersMeSettingsWatch: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        maxResults: z.int().min(1).exactOptional(),
        pageToken: z.string().exactOptional(),
        syncToken: z.string().exactOptional(),
        address: z
          .string()
          .meta({ description: 'The address where notifications are delivered for this channel.' })
          .exactOptional(),
        expiration: z
          .string()
          .meta({
            description:
              'Date and time of notification channel expiration, expressed as a Unix timestamp, in milliseconds. Optional.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'A UUID or similar unique string that identifies this channel.' })
          .exactOptional(),
        kind: z
          .string()
          .default('api#channel')
          .meta({
            description:
              'Identifies this as a notification channel used to watch for changes to a resource, which is "api#channel".',
          })
          .exactOptional(),
        params: z
          .record(z.string(), z.string().meta({ description: 'Declares a new parameter by name.' }))
          .meta({
            description: 'Additional parameters controlling delivery channel behavior. Optional.',
          })
          .exactOptional(),
        payload: z
          .boolean()
          .meta({ description: 'A Boolean value to indicate whether payload is wanted. Optional.' })
          .exactOptional(),
        resourceId: z
          .string()
          .meta({
            description:
              'An opaque ID that identifies the resource being watched on this channel. Stable across different API versions.',
          })
          .exactOptional(),
        resourceUri: z
          .string()
          .meta({ description: 'A version-specific identifier for the watched resource.' })
          .exactOptional(),
        token: z
          .string()
          .meta({
            description:
              'An arbitrary string delivered to the target address with each notification delivered over this channel. Optional.',
          })
          .exactOptional(),
        type: z
          .string()
          .meta({
            description:
              'The type of delivery mechanism used for this channel. Valid values are "web_hook" (or "webhook"). Both values refer to a channel where Http requests are used to deliver messages.',
          })
          .exactOptional(),
      }),
    )
    .output(ChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersMeSettingsSetting: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        setting: z.string(),
      }),
    )
    .output(SettingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
