import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          minAccessRole: Schema.optionalKey(
            Schema.Literals(['freeBusyReader', 'owner', 'reader', 'writer']),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          showDeleted: Schema.optionalKey(Schema.Boolean),
          showHidden: Schema.optionalKey(Schema.Boolean),
          syncToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CalendarListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersMeCalendarList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          colorRgbFormat: Schema.optionalKey(Schema.Boolean),
          accessRole: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The effective access role that the authenticated user has on the calendar. Read-only. Possible values are:  \n- "freeBusyReader" - Provides read access to free/busy information. \n- "reader" - Provides read access to the calendar. Private events will appear to users with reader access, but event details will be hidden. \n- "writer" - Provides read and write access to the calendar. Private events will appear to users with writer access, and event details will be visible. \n- "owner" - Provides ownership of the calendar. This role has all of the permissions of the writer role with the additional ability to see and manipulate ACLs.',
            }),
          ),
          backgroundColor: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The main color of the calendar in the hexadecimal format "#0088aa". This property supersedes the index-based colorId property. To set or change this property, you need to specify colorRgbFormat=true in the parameters of the insert, update and patch methods. Optional.',
            }),
          ),
          colorId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The color of the calendar. This is an ID referring to an entry in the calendar section of the colors definition (see the colors endpoint). This property is superseded by the backgroundColor and foregroundColor properties and can be ignored when using these properties. Optional.',
            }),
          ),
          conferenceProperties: Schema.optionalKey(
            ConferencePropertiesSchema.annotate({
              description:
                'Conferencing properties for this calendar, for example what types of conferences are allowed.',
            }),
          ),
          defaultReminders: Schema.optionalKey(
            Schema.Array(EventReminderSchema).annotate({
              description:
                'The default reminders that the authenticated user has for this calendar.',
            }),
          ),
          deleted: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'Whether this calendar list entry has been deleted from the calendar list. Read-only. Optional. The default is False.',
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Description of the calendar. Optional. Read-only.',
            }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'ETag of the resource.' }),
          ),
          foregroundColor: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The foreground color of the calendar in the hexadecimal format "#ffffff". This property supersedes the index-based colorId property. To set or change this property, you need to specify colorRgbFormat=true in the parameters of the insert, update and patch methods. Optional.',
            }),
          ),
          hidden: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'Whether the calendar has been hidden from the list. Optional. The attribute is only returned when the calendar is hidden, in which case the value is true.',
          }),
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'Identifier of the calendar.' }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('calendar#calendarListEntry')),
          ).annotate({ description: 'Type of the resource ("calendar#calendarListEntry").' }),
          location: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Geographic location of the calendar as free-form text. Optional. Read-only.',
            }),
          ),
          notificationSettings: Schema.optionalKey(
            Schema.Struct({
              notifications: Schema.optionalKey(
                Schema.Array(CalendarNotificationSchema).annotate({
                  description: 'The list of notifications set for this calendar.',
                }),
              ),
            }).annotate({
              description:
                'The notifications that the authenticated user is receiving for this calendar.',
            }),
          ),
          primary: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'Whether the calendar is the primary calendar of the authenticated user. Read-only. Optional. The default is False.',
          }),
          selected: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
            {
              description:
                'Whether the calendar content shows up in the calendar UI. Optional. The default is False.',
            },
          ),
          summary: Schema.optionalKey(
            Schema.String.annotate({ description: 'Title of the calendar. Read-only.' }),
          ),
          summaryOverride: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The summary that the authenticated user has set for this calendar. Optional.',
            }),
          ),
          timeZone: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The time zone of the calendar. Optional. Read-only.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CalendarListEntrySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersMeCalendarListWatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          minAccessRole: Schema.optionalKey(
            Schema.Literals(['freeBusyReader', 'owner', 'reader', 'writer']),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          showDeleted: Schema.optionalKey(Schema.Boolean),
          showHidden: Schema.optionalKey(Schema.Boolean),
          syncToken: Schema.optionalKey(Schema.String),
          address: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The address where notifications are delivered for this channel.',
            }),
          ),
          expiration: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Date and time of notification channel expiration, expressed as a Unix timestamp, in milliseconds. Optional.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A UUID or similar unique string that identifies this channel.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('api#channel')),
          ).annotate({
            description:
              'Identifies this as a notification channel used to watch for changes to a resource, which is "api#channel".',
          }),
          params: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.String.annotate({ description: 'Declares a new parameter by name.' }),
            ).annotate({
              description: 'Additional parameters controlling delivery channel behavior. Optional.',
            }),
          ),
          payload: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'A Boolean value to indicate whether payload is wanted. Optional.',
            }),
          ),
          resourceId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An opaque ID that identifies the resource being watched on this channel. Stable across different API versions.',
            }),
          ),
          resourceUri: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A version-specific identifier for the watched resource.',
            }),
          ),
          token: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An arbitrary string delivered to the target address with each notification delivered over this channel. Optional.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The type of delivery mechanism used for this channel. Valid values are "web_hook" (or "webhook"). Both values refer to a channel where Http requests are used to deliver messages.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChannelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersMeCalendarListCalendarId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          calendarId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CalendarListEntrySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersMeCalendarListCalendarId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          calendarId: Schema.String,
          colorRgbFormat: Schema.optionalKey(Schema.Boolean),
          accessRole: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The effective access role that the authenticated user has on the calendar. Read-only. Possible values are:  \n- "freeBusyReader" - Provides read access to free/busy information. \n- "reader" - Provides read access to the calendar. Private events will appear to users with reader access, but event details will be hidden. \n- "writer" - Provides read and write access to the calendar. Private events will appear to users with writer access, and event details will be visible. \n- "owner" - Provides ownership of the calendar. This role has all of the permissions of the writer role with the additional ability to see and manipulate ACLs.',
            }),
          ),
          backgroundColor: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The main color of the calendar in the hexadecimal format "#0088aa". This property supersedes the index-based colorId property. To set or change this property, you need to specify colorRgbFormat=true in the parameters of the insert, update and patch methods. Optional.',
            }),
          ),
          colorId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The color of the calendar. This is an ID referring to an entry in the calendar section of the colors definition (see the colors endpoint). This property is superseded by the backgroundColor and foregroundColor properties and can be ignored when using these properties. Optional.',
            }),
          ),
          conferenceProperties: Schema.optionalKey(
            ConferencePropertiesSchema.annotate({
              description:
                'Conferencing properties for this calendar, for example what types of conferences are allowed.',
            }),
          ),
          defaultReminders: Schema.optionalKey(
            Schema.Array(EventReminderSchema).annotate({
              description:
                'The default reminders that the authenticated user has for this calendar.',
            }),
          ),
          deleted: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'Whether this calendar list entry has been deleted from the calendar list. Read-only. Optional. The default is False.',
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Description of the calendar. Optional. Read-only.',
            }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'ETag of the resource.' }),
          ),
          foregroundColor: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The foreground color of the calendar in the hexadecimal format "#ffffff". This property supersedes the index-based colorId property. To set or change this property, you need to specify colorRgbFormat=true in the parameters of the insert, update and patch methods. Optional.',
            }),
          ),
          hidden: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'Whether the calendar has been hidden from the list. Optional. The attribute is only returned when the calendar is hidden, in which case the value is true.',
          }),
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'Identifier of the calendar.' }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('calendar#calendarListEntry')),
          ).annotate({ description: 'Type of the resource ("calendar#calendarListEntry").' }),
          location: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Geographic location of the calendar as free-form text. Optional. Read-only.',
            }),
          ),
          notificationSettings: Schema.optionalKey(
            Schema.Struct({
              notifications: Schema.optionalKey(
                Schema.Array(CalendarNotificationSchema).annotate({
                  description: 'The list of notifications set for this calendar.',
                }),
              ),
            }).annotate({
              description:
                'The notifications that the authenticated user is receiving for this calendar.',
            }),
          ),
          primary: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'Whether the calendar is the primary calendar of the authenticated user. Read-only. Optional. The default is False.',
          }),
          selected: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
            {
              description:
                'Whether the calendar content shows up in the calendar UI. Optional. The default is False.',
            },
          ),
          summary: Schema.optionalKey(
            Schema.String.annotate({ description: 'Title of the calendar. Read-only.' }),
          ),
          summaryOverride: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The summary that the authenticated user has set for this calendar. Optional.',
            }),
          ),
          timeZone: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The time zone of the calendar. Optional. Read-only.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CalendarListEntrySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersMeCalendarListCalendarId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          calendarId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersMeCalendarListCalendarId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          calendarId: Schema.String,
          colorRgbFormat: Schema.optionalKey(Schema.Boolean),
          accessRole: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The effective access role that the authenticated user has on the calendar. Read-only. Possible values are:  \n- "freeBusyReader" - Provides read access to free/busy information. \n- "reader" - Provides read access to the calendar. Private events will appear to users with reader access, but event details will be hidden. \n- "writer" - Provides read and write access to the calendar. Private events will appear to users with writer access, and event details will be visible. \n- "owner" - Provides ownership of the calendar. This role has all of the permissions of the writer role with the additional ability to see and manipulate ACLs.',
            }),
          ),
          backgroundColor: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The main color of the calendar in the hexadecimal format "#0088aa". This property supersedes the index-based colorId property. To set or change this property, you need to specify colorRgbFormat=true in the parameters of the insert, update and patch methods. Optional.',
            }),
          ),
          colorId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The color of the calendar. This is an ID referring to an entry in the calendar section of the colors definition (see the colors endpoint). This property is superseded by the backgroundColor and foregroundColor properties and can be ignored when using these properties. Optional.',
            }),
          ),
          conferenceProperties: Schema.optionalKey(
            ConferencePropertiesSchema.annotate({
              description:
                'Conferencing properties for this calendar, for example what types of conferences are allowed.',
            }),
          ),
          defaultReminders: Schema.optionalKey(
            Schema.Array(EventReminderSchema).annotate({
              description:
                'The default reminders that the authenticated user has for this calendar.',
            }),
          ),
          deleted: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'Whether this calendar list entry has been deleted from the calendar list. Read-only. Optional. The default is False.',
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Description of the calendar. Optional. Read-only.',
            }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'ETag of the resource.' }),
          ),
          foregroundColor: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The foreground color of the calendar in the hexadecimal format "#ffffff". This property supersedes the index-based colorId property. To set or change this property, you need to specify colorRgbFormat=true in the parameters of the insert, update and patch methods. Optional.',
            }),
          ),
          hidden: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'Whether the calendar has been hidden from the list. Optional. The attribute is only returned when the calendar is hidden, in which case the value is true.',
          }),
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'Identifier of the calendar.' }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('calendar#calendarListEntry')),
          ).annotate({ description: 'Type of the resource ("calendar#calendarListEntry").' }),
          location: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Geographic location of the calendar as free-form text. Optional. Read-only.',
            }),
          ),
          notificationSettings: Schema.optionalKey(
            Schema.Struct({
              notifications: Schema.optionalKey(
                Schema.Array(CalendarNotificationSchema).annotate({
                  description: 'The list of notifications set for this calendar.',
                }),
              ),
            }).annotate({
              description:
                'The notifications that the authenticated user is receiving for this calendar.',
            }),
          ),
          primary: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'Whether the calendar is the primary calendar of the authenticated user. Read-only. Optional. The default is False.',
          }),
          selected: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
            {
              description:
                'Whether the calendar content shows up in the calendar UI. Optional. The default is False.',
            },
          ),
          summary: Schema.optionalKey(
            Schema.String.annotate({ description: 'Title of the calendar. Read-only.' }),
          ),
          summaryOverride: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The summary that the authenticated user has set for this calendar. Optional.',
            }),
          ),
          timeZone: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The time zone of the calendar. Optional. Read-only.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CalendarListEntrySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersMeSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          syncToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersMeSettingsWatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          syncToken: Schema.optionalKey(Schema.String),
          address: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The address where notifications are delivered for this channel.',
            }),
          ),
          expiration: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Date and time of notification channel expiration, expressed as a Unix timestamp, in milliseconds. Optional.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A UUID or similar unique string that identifies this channel.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('api#channel')),
          ).annotate({
            description:
              'Identifies this as a notification channel used to watch for changes to a resource, which is "api#channel".',
          }),
          params: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.String.annotate({ description: 'Declares a new parameter by name.' }),
            ).annotate({
              description: 'Additional parameters controlling delivery channel behavior. Optional.',
            }),
          ),
          payload: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'A Boolean value to indicate whether payload is wanted. Optional.',
            }),
          ),
          resourceId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An opaque ID that identifies the resource being watched on this channel. Stable across different API versions.',
            }),
          ),
          resourceUri: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A version-specific identifier for the watched resource.',
            }),
          ),
          token: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An arbitrary string delivered to the target address with each notification delivered over this channel. Optional.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The type of delivery mechanism used for this channel. Valid values are "web_hook" (or "webhook"). Both values refer to a channel where Http requests are used to deliver messages.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChannelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersMeSettingsSetting: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          setting: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SettingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
