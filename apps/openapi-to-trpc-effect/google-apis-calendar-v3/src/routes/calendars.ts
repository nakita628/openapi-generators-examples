import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  AclRuleSchema,
  AclSchema,
  CalendarSchema,
  ChannelSchema,
  ConferenceDataSchema,
  ConferencePropertiesSchema,
  EventAttachmentSchema,
  EventAttendeeSchema,
  EventDateTimeSchema,
  EventFocusTimePropertiesSchema,
  EventOutOfOfficePropertiesSchema,
  EventReminderSchema,
  EventSchema,
  EventWorkingLocationPropertiesSchema,
  EventsSchema,
} from '../components'

const t = initTRPC.create()

export const calendarsRouter = t.router({
  postCalendars: t.procedure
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
          conferenceProperties: Schema.optionalKey(
            ConferencePropertiesSchema.annotate({
              description:
                'Conferencing properties for this calendar, for example what types of conferences are allowed.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Description of the calendar. Optional.' }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'ETag of the resource.' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifier of the calendar. To retrieve IDs call the calendarList.list() method.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('calendar#calendar')),
          ).annotate({ description: 'Type of the resource ("calendar#calendar").' }),
          location: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Geographic location of the calendar as free-form text. Optional.',
            }),
          ),
          summary: Schema.optionalKey(
            Schema.String.annotate({ description: 'Title of the calendar.' }),
          ),
          timeZone: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The time zone of the calendar. (Formatted as an IANA Time Zone Database name, e.g. "Europe/Zurich".) Optional.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CalendarSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCalendarsCalendarId: t.procedure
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
    .output(Schema.toStandardSchemaV1(CalendarSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCalendarsCalendarId: t.procedure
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
          conferenceProperties: Schema.optionalKey(
            ConferencePropertiesSchema.annotate({
              description:
                'Conferencing properties for this calendar, for example what types of conferences are allowed.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Description of the calendar. Optional.' }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'ETag of the resource.' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifier of the calendar. To retrieve IDs call the calendarList.list() method.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('calendar#calendar')),
          ).annotate({ description: 'Type of the resource ("calendar#calendar").' }),
          location: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Geographic location of the calendar as free-form text. Optional.',
            }),
          ),
          summary: Schema.optionalKey(
            Schema.String.annotate({ description: 'Title of the calendar.' }),
          ),
          timeZone: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The time zone of the calendar. (Formatted as an IANA Time Zone Database name, e.g. "Europe/Zurich".) Optional.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CalendarSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCalendarsCalendarId: t.procedure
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
  patchCalendarsCalendarId: t.procedure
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
          conferenceProperties: Schema.optionalKey(
            ConferencePropertiesSchema.annotate({
              description:
                'Conferencing properties for this calendar, for example what types of conferences are allowed.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Description of the calendar. Optional.' }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'ETag of the resource.' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifier of the calendar. To retrieve IDs call the calendarList.list() method.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('calendar#calendar')),
          ).annotate({ description: 'Type of the resource ("calendar#calendar").' }),
          location: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Geographic location of the calendar as free-form text. Optional.',
            }),
          ),
          summary: Schema.optionalKey(
            Schema.String.annotate({ description: 'Title of the calendar.' }),
          ),
          timeZone: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The time zone of the calendar. (Formatted as an IANA Time Zone Database name, e.g. "Europe/Zurich".) Optional.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CalendarSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCalendarsCalendarIdAcl: t.procedure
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
          maxResults: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          showDeleted: Schema.optionalKey(Schema.Boolean),
          syncToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AclSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCalendarsCalendarIdAcl: t.procedure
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
          sendNotifications: Schema.optionalKey(Schema.Boolean),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'ETag of the resource.' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifier of the Access Control List (ACL) rule. See Sharing calendars.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('calendar#aclRule')),
          ).annotate({ description: 'Type of the resource ("calendar#aclRule").' }),
          role: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The role assigned to the scope. Possible values are:  \n- "none" - Provides no access. \n- "freeBusyReader" - Provides read access to free/busy information. \n- "reader" - Provides read access to the calendar. Private events will appear to users with reader access, but event details will be hidden. \n- "writer" - Provides read and write access to the calendar. Private events will appear to users with writer access, and event details will be visible. \n- "owner" - Provides ownership of the calendar. This role has all of the permissions of the writer role with the additional ability to see and manipulate ACLs.',
            }),
          ),
          scope: Schema.optionalKey(
            Schema.Struct({
              type: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The type of the scope. Possible values are:  \n- "default" - The public scope. This is the default value. \n- "user" - Limits the scope to a single user. \n- "group" - Limits the scope to a group. \n- "domain" - Limits the scope to a domain.  Note: The permissions granted to the "default", or public, scope apply to any user, authenticated or not.',
                }),
              ),
              value: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The email address of a user or group, or the name of a domain, depending on the scope type. Omitted for type "default".',
                }),
              ),
            }).annotate({
              description: 'The extent to which calendar access is granted by this ACL rule.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AclRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCalendarsCalendarIdAclWatch: t.procedure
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
          maxResults: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          showDeleted: Schema.optionalKey(Schema.Boolean),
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
  getCalendarsCalendarIdAclRuleId: t.procedure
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
          ruleId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AclRuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCalendarsCalendarIdAclRuleId: t.procedure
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
          ruleId: Schema.String,
          sendNotifications: Schema.optionalKey(Schema.Boolean),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'ETag of the resource.' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifier of the Access Control List (ACL) rule. See Sharing calendars.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('calendar#aclRule')),
          ).annotate({ description: 'Type of the resource ("calendar#aclRule").' }),
          role: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The role assigned to the scope. Possible values are:  \n- "none" - Provides no access. \n- "freeBusyReader" - Provides read access to free/busy information. \n- "reader" - Provides read access to the calendar. Private events will appear to users with reader access, but event details will be hidden. \n- "writer" - Provides read and write access to the calendar. Private events will appear to users with writer access, and event details will be visible. \n- "owner" - Provides ownership of the calendar. This role has all of the permissions of the writer role with the additional ability to see and manipulate ACLs.',
            }),
          ),
          scope: Schema.optionalKey(
            Schema.Struct({
              type: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The type of the scope. Possible values are:  \n- "default" - The public scope. This is the default value. \n- "user" - Limits the scope to a single user. \n- "group" - Limits the scope to a group. \n- "domain" - Limits the scope to a domain.  Note: The permissions granted to the "default", or public, scope apply to any user, authenticated or not.',
                }),
              ),
              value: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The email address of a user or group, or the name of a domain, depending on the scope type. Omitted for type "default".',
                }),
              ),
            }).annotate({
              description: 'The extent to which calendar access is granted by this ACL rule.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AclRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCalendarsCalendarIdAclRuleId: t.procedure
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
          ruleId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCalendarsCalendarIdAclRuleId: t.procedure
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
          ruleId: Schema.String,
          sendNotifications: Schema.optionalKey(Schema.Boolean),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'ETag of the resource.' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifier of the Access Control List (ACL) rule. See Sharing calendars.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('calendar#aclRule')),
          ).annotate({ description: 'Type of the resource ("calendar#aclRule").' }),
          role: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The role assigned to the scope. Possible values are:  \n- "none" - Provides no access. \n- "freeBusyReader" - Provides read access to free/busy information. \n- "reader" - Provides read access to the calendar. Private events will appear to users with reader access, but event details will be hidden. \n- "writer" - Provides read and write access to the calendar. Private events will appear to users with writer access, and event details will be visible. \n- "owner" - Provides ownership of the calendar. This role has all of the permissions of the writer role with the additional ability to see and manipulate ACLs.',
            }),
          ),
          scope: Schema.optionalKey(
            Schema.Struct({
              type: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The type of the scope. Possible values are:  \n- "default" - The public scope. This is the default value. \n- "user" - Limits the scope to a single user. \n- "group" - Limits the scope to a group. \n- "domain" - Limits the scope to a domain.  Note: The permissions granted to the "default", or public, scope apply to any user, authenticated or not.',
                }),
              ),
              value: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The email address of a user or group, or the name of a domain, depending on the scope type. Omitted for type "default".',
                }),
              ),
            }).annotate({
              description: 'The extent to which calendar access is granted by this ACL rule.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AclRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCalendarsCalendarIdClear: t.procedure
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
  getCalendarsCalendarIdEvents: t.procedure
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
          alwaysIncludeEmail: Schema.optionalKey(Schema.Boolean),
          eventTypes: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['default', 'focusTime', 'outOfOffice', 'workingLocation']),
            ),
          ),
          iCalUID: Schema.optionalKey(Schema.String),
          maxAttendees: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          maxResults: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          orderBy: Schema.optionalKey(Schema.Literals(['startTime', 'updated'])),
          pageToken: Schema.optionalKey(Schema.String),
          privateExtendedProperty: Schema.optionalKey(Schema.Array(Schema.String)),
          q: Schema.optionalKey(Schema.String),
          sharedExtendedProperty: Schema.optionalKey(Schema.Array(Schema.String)),
          showDeleted: Schema.optionalKey(Schema.Boolean),
          showHiddenInvitations: Schema.optionalKey(Schema.Boolean),
          singleEvents: Schema.optionalKey(Schema.Boolean),
          syncToken: Schema.optionalKey(Schema.String),
          timeMax: Schema.optionalKey(Schema.String),
          timeMin: Schema.optionalKey(Schema.String),
          timeZone: Schema.optionalKey(Schema.String),
          updatedMin: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCalendarsCalendarIdEvents: t.procedure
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
          conferenceDataVersion: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            ),
          ),
          maxAttendees: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          sendNotifications: Schema.optionalKey(Schema.Boolean),
          sendUpdates: Schema.optionalKey(Schema.Literals(['all', 'externalOnly', 'none'])),
          supportsAttachments: Schema.optionalKey(Schema.Boolean),
          anyoneCanAddSelf: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Whether anyone can invite themselves to the event (deprecated). Optional. The default is False.',
          }),
          attachments: Schema.optionalKey(
            Schema.Array(EventAttachmentSchema).annotate({
              description:
                'File attachments for the event.\nIn order to modify attachments the supportsAttachments request parameter should be set to true.\nThere can be at most 25 attachments per event,',
            }),
          ),
          attendees: Schema.optionalKey(
            Schema.Array(EventAttendeeSchema).annotate({
              description:
                'The attendees of the event. See the Events with attendees guide for more information on scheduling events with other calendar users. Service accounts need to use domain-wide delegation of authority to populate the attendee list.',
            }),
          ),
          attendeesOmitted: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              "Whether attendees may have been omitted from the event's representation. When retrieving an event, this may be due to a restriction specified by the maxAttendee query parameter. When updating an event, this can be used to only update the participant's response. Optional. The default is False.",
          }),
          colorId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The color of the event. This is an ID referring to an entry in the event section of the colors definition (see the  colors endpoint). Optional.',
            }),
          ),
          conferenceData: Schema.optionalKey(
            ConferenceDataSchema.annotate({
              description:
                'The conference-related information, such as details of a Google Meet conference. To create new conference details use the createRequest field. To persist your changes, remember to set the conferenceDataVersion request parameter to 1 for all event modification requests.',
            }),
          ),
          created: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Creation time of the event (as a RFC3339 timestamp). Read-only.',
            }),
          ),
          creator: Schema.Struct({
            displayName: Schema.optionalKey(
              Schema.String.annotate({ description: "The creator's name, if available." }),
            ),
            email: Schema.optionalKey(
              Schema.String.annotate({ description: "The creator's email address, if available." }),
            ),
            id: Schema.optionalKey(
              Schema.String.annotate({ description: "The creator's Profile ID, if available." }),
            ),
            self: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
              description:
                'Whether the creator corresponds to the calendar on which this copy of the event appears. Read-only. The default is False.',
            }),
          }).annotate({ description: 'The creator of the event. Read-only.' }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Description of the event. Can contain HTML. Optional.',
            }),
          ),
          end: Schema.optionalKey(
            EventDateTimeSchema.annotate({
              description:
                'The (exclusive) end time of the event. For a recurring event, this is the end time of the first instance.',
            }),
          ),
          endTimeUnspecified: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Whether the end time is actually unspecified. An end time is still provided for compatibility reasons, even if this attribute is set to True. The default is False.',
          }),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'ETag of the resource.' }),
          ),
          eventType: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('default')),
          ).annotate({
            description:
              'Specific type of the event. This cannot be modified after the event is created. Possible values are:  \n- "default" - A regular event or not further specified. \n- "outOfOffice" - An out-of-office event. \n- "focusTime" - A focus-time event. \n- "workingLocation" - A working location event.  Currently, only "default " and "workingLocation" events can be created using the API. Extended support for other event types will be made available in later releases.',
          }),
          extendedProperties: Schema.optionalKey(
            Schema.Struct({
              private: Schema.optionalKey(
                Schema.Record(
                  Schema.String,
                  Schema.String.annotate({
                    description: 'The name of the private property and the corresponding value.',
                  }),
                ).annotate({
                  description:
                    'Properties that are private to the copy of the event that appears on this calendar.',
                }),
              ),
              shared: Schema.optionalKey(
                Schema.Record(
                  Schema.String,
                  Schema.String.annotate({
                    description: 'The name of the shared property and the corresponding value.',
                  }),
                ).annotate({
                  description:
                    "Properties that are shared between copies of the event on other attendees' calendars.",
                }),
              ),
            }).annotate({ description: 'Extended properties of the event.' }),
          ),
          focusTimeProperties: Schema.optionalKey(
            EventFocusTimePropertiesSchema.annotate({
              description: 'Focus Time event data. Used if eventType is focusTime.',
            }),
          ),
          gadget: Schema.optionalKey(
            Schema.Struct({
              display: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The gadget\'s display mode. Deprecated. Possible values are:  \n- "icon" - The gadget displays next to the event\'s title in the calendar view. \n- "chip" - The gadget displays when the event is clicked.',
                }),
              ),
              height: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description:
                    "The gadget's height in pixels. The height must be an integer greater than 0. Optional. Deprecated.",
                }),
              ),
              iconLink: Schema.optionalKey(
                Schema.String.annotate({
                  description: "The gadget's icon URL. The URL scheme must be HTTPS. Deprecated.",
                }),
              ),
              link: Schema.optionalKey(
                Schema.String.annotate({
                  description: "The gadget's URL. The URL scheme must be HTTPS. Deprecated.",
                }),
              ),
              preferences: Schema.optionalKey(
                Schema.Record(
                  Schema.String,
                  Schema.String.annotate({
                    description: 'The preference name and corresponding value.',
                  }),
                ).annotate({ description: 'Preferences.' }),
              ),
              title: Schema.optionalKey(
                Schema.String.annotate({ description: "The gadget's title. Deprecated." }),
              ),
              type: Schema.optionalKey(
                Schema.String.annotate({ description: "The gadget's type. Deprecated." }),
              ),
              width: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description:
                    "The gadget's width in pixels. The width must be an integer greater than 0. Optional. Deprecated.",
                }),
              ),
            }).annotate({
              description:
                'A gadget that extends this event. Gadgets are deprecated; this structure is instead only used for returning birthday calendar metadata.',
            }),
          ),
          guestsCanInviteOthers: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'Whether attendees other than the organizer can invite others to the event. Optional. The default is True.',
          }),
          guestsCanModify: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Whether attendees other than the organizer can modify the event. Optional. The default is False.',
          }),
          guestsCanSeeOtherGuests: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              "Whether attendees other than the organizer can see who the event's attendees are. Optional. The default is True.",
          }),
          hangoutLink: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An absolute link to the Google Hangout associated with this event. Read-only.',
            }),
          ),
          htmlLink: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An absolute link to this event in the Google Calendar Web UI. Read-only.',
            }),
          ),
          iCalUID: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Event unique identifier as defined in RFC5545. It is used to uniquely identify events accross calendaring systems and must be supplied when importing events via the import method.\nNote that the iCalUID and the id are not identical and only one of them should be supplied at event creation time. One difference in their semantics is that in recurring events, all occurrences of one event have different ids while they all share the same iCalUIDs. To retrieve an event using its iCalUID, call the events.list method using the iCalUID parameter. To retrieve an event using its id, call the events.get method.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Opaque identifier of the event. When creating new single or recurring events, you can specify their IDs. Provided IDs must follow these rules:  \n- characters allowed in the ID are those used in base32hex encoding, i.e. lowercase letters a-v and digits 0-9, see section 3.1.2 in RFC2938 \n- the length of the ID must be between 5 and 1024 characters \n- the ID must be unique per calendar  Due to the globally distributed nature of the system, we cannot guarantee that ID collisions will be detected at event creation time. To minimize the risk of collisions we recommend using an established UUID algorithm such as one described in RFC4122.\nIf you do not specify an ID, it will be automatically generated by the server.\nNote that the icalUID and the id are not identical and only one of them should be supplied at event creation time. One difference in their semantics is that in recurring events, all occurrences of one event have different ids while they all share the same icalUIDs.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('calendar#event')),
          ).annotate({ description: 'Type of the resource ("calendar#event").' }),
          location: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Geographic location of the event as free-form text. Optional.',
            }),
          ),
          locked: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'Whether this is a locked event copy where no changes can be made to the main event fields "summary", "description", "location", "start", "end" or "recurrence". The default is False. Read-Only.',
          }),
          organizer: Schema.Struct({
            displayName: Schema.optionalKey(
              Schema.String.annotate({ description: "The organizer's name, if available." }),
            ),
            email: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "The organizer's email address, if available. It must be a valid email address as per RFC5322.",
              }),
            ),
            id: Schema.optionalKey(
              Schema.String.annotate({ description: "The organizer's Profile ID, if available." }),
            ),
            self: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
              description:
                'Whether the organizer corresponds to the calendar on which this copy of the event appears. Read-only. The default is False.',
            }),
          }).annotate({
            description:
              'The organizer of the event. If the organizer is also an attendee, this is indicated with a separate entry in attendees with the organizer field set to True. To change the organizer, use the move operation. Read-only, except when importing an event.',
          }),
          originalStartTime: Schema.optionalKey(
            EventDateTimeSchema.annotate({
              description:
                'For an instance of a recurring event, this is the time at which this event would start according to the recurrence data in the recurring event identified by recurringEventId. It uniquely identifies the instance within the recurring event series even if the instance was moved to a different time. Immutable.',
            }),
          ),
          outOfOfficeProperties: Schema.optionalKey(
            EventOutOfOfficePropertiesSchema.annotate({
              description: 'Out of office event data. Used if eventType is outOfOffice.',
            }),
          ),
          privateCopy: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'If set to True, Event propagation is disabled. Note that it is not the same thing as Private event properties. Optional. Immutable. The default is False.',
          }),
          recurrence: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'List of RRULE, EXRULE, RDATE and EXDATE lines for a recurring event, as specified in RFC5545. Note that DTSTART and DTEND lines are not allowed in this field; event start and end times are specified in the start and end fields. This field is omitted for single events or instances of recurring events.',
            }),
          ),
          recurringEventId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'For an instance of a recurring event, this is the id of the recurring event to which this instance belongs. Immutable.',
            }),
          ),
          reminders: Schema.optionalKey(
            Schema.Struct({
              overrides: Schema.optionalKey(
                Schema.Array(EventReminderSchema).annotate({
                  description:
                    "If the event doesn't use the default reminders, this lists the reminders specific to the event, or, if not set, indicates that no reminders are set for this event. The maximum number of override reminders is 5.",
                }),
              ),
              useDefault: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether the default reminders of the calendar apply to the event.',
                }),
              ),
            }).annotate({
              description: "Information about the event's reminders for the authenticated user.",
            }),
          ),
          sequence: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Sequence number as per iCalendar.',
            }),
          ),
          source: Schema.optionalKey(
            Schema.Struct({
              title: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Title of the source; for example a title of a web page or an email subject.',
                }),
              ),
              url: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'URL of the source pointing to a resource. The URL scheme must be HTTP or HTTPS.',
                }),
              ),
            }).annotate({
              description:
                'Source from which the event was created. For example, a web page, an email message or any document identifiable by an URL with HTTP or HTTPS scheme. Can only be seen or modified by the creator of the event.',
            }),
          ),
          start: Schema.optionalKey(
            EventDateTimeSchema.annotate({
              description:
                'The (inclusive) start time of the event. For a recurring event, this is the start time of the first instance.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Status of the event. Optional. Possible values are:  \n- "confirmed" - The event is confirmed. This is the default status. \n- "tentative" - The event is tentatively confirmed. \n- "cancelled" - The event is cancelled (deleted). The list method returns cancelled events only on incremental sync (when syncToken or updatedMin are specified) or if the showDeleted flag is set to true. The get method always returns them.\nA cancelled status represents two different states depending on the event type:  \n- Cancelled exceptions of an uncancelled recurring event indicate that this instance should no longer be presented to the user. Clients should store these events for the lifetime of the parent recurring event.\nCancelled exceptions are only guaranteed to have values for the id, recurringEventId and originalStartTime fields populated. The other fields might be empty.  \n- All other cancelled events represent deleted events. Clients should remove their locally synced copies. Such cancelled events will eventually disappear, so do not rely on them being available indefinitely.\nDeleted events are only guaranteed to have the id field populated.   On the organizer\'s calendar, cancelled events continue to expose event details (summary, location, etc.) so that they can be restored (undeleted). Similarly, the events to which the user was invited and that they manually removed continue to provide details. However, incremental sync requests with showDeleted set to false will not return these details.\nIf an event changes its organizer (for example via the move operation) and the original organizer is not on the attendee list, it will leave behind a cancelled event where only the id field is guaranteed to be populated.',
            }),
          ),
          summary: Schema.optionalKey(
            Schema.String.annotate({ description: 'Title of the event.' }),
          ),
          transparency: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('opaque')),
          ).annotate({
            description:
              'Whether the event blocks time on the calendar. Optional. Possible values are:  \n- "opaque" - Default value. The event does block time on the calendar. This is equivalent to setting Show me as to Busy in the Calendar UI. \n- "transparent" - The event does not block time on the calendar. This is equivalent to setting Show me as to Available in the Calendar UI.',
          }),
          updated: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'Last modification time of the event (as a RFC3339 timestamp). Read-only.',
            }),
          ),
          visibility: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('default')),
          ).annotate({
            description:
              'Visibility of the event. Optional. Possible values are:  \n- "default" - Uses the default visibility for events on the calendar. This is the default value. \n- "public" - The event is public and event details are visible to all readers of the calendar. \n- "private" - The event is private and only event attendees may view event details. \n- "confidential" - The event is private. This value is provided for compatibility reasons.',
          }),
          workingLocationProperties: Schema.optionalKey(
            EventWorkingLocationPropertiesSchema.annotate({
              description: 'Working location event data.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCalendarsCalendarIdEventsImport: t.procedure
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
          conferenceDataVersion: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            ),
          ),
          supportsAttachments: Schema.optionalKey(Schema.Boolean),
          anyoneCanAddSelf: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Whether anyone can invite themselves to the event (deprecated). Optional. The default is False.',
          }),
          attachments: Schema.optionalKey(
            Schema.Array(EventAttachmentSchema).annotate({
              description:
                'File attachments for the event.\nIn order to modify attachments the supportsAttachments request parameter should be set to true.\nThere can be at most 25 attachments per event,',
            }),
          ),
          attendees: Schema.optionalKey(
            Schema.Array(EventAttendeeSchema).annotate({
              description:
                'The attendees of the event. See the Events with attendees guide for more information on scheduling events with other calendar users. Service accounts need to use domain-wide delegation of authority to populate the attendee list.',
            }),
          ),
          attendeesOmitted: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              "Whether attendees may have been omitted from the event's representation. When retrieving an event, this may be due to a restriction specified by the maxAttendee query parameter. When updating an event, this can be used to only update the participant's response. Optional. The default is False.",
          }),
          colorId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The color of the event. This is an ID referring to an entry in the event section of the colors definition (see the  colors endpoint). Optional.',
            }),
          ),
          conferenceData: Schema.optionalKey(
            ConferenceDataSchema.annotate({
              description:
                'The conference-related information, such as details of a Google Meet conference. To create new conference details use the createRequest field. To persist your changes, remember to set the conferenceDataVersion request parameter to 1 for all event modification requests.',
            }),
          ),
          created: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Creation time of the event (as a RFC3339 timestamp). Read-only.',
            }),
          ),
          creator: Schema.Struct({
            displayName: Schema.optionalKey(
              Schema.String.annotate({ description: "The creator's name, if available." }),
            ),
            email: Schema.optionalKey(
              Schema.String.annotate({ description: "The creator's email address, if available." }),
            ),
            id: Schema.optionalKey(
              Schema.String.annotate({ description: "The creator's Profile ID, if available." }),
            ),
            self: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
              description:
                'Whether the creator corresponds to the calendar on which this copy of the event appears. Read-only. The default is False.',
            }),
          }).annotate({ description: 'The creator of the event. Read-only.' }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Description of the event. Can contain HTML. Optional.',
            }),
          ),
          end: Schema.optionalKey(
            EventDateTimeSchema.annotate({
              description:
                'The (exclusive) end time of the event. For a recurring event, this is the end time of the first instance.',
            }),
          ),
          endTimeUnspecified: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Whether the end time is actually unspecified. An end time is still provided for compatibility reasons, even if this attribute is set to True. The default is False.',
          }),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'ETag of the resource.' }),
          ),
          eventType: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('default')),
          ).annotate({
            description:
              'Specific type of the event. This cannot be modified after the event is created. Possible values are:  \n- "default" - A regular event or not further specified. \n- "outOfOffice" - An out-of-office event. \n- "focusTime" - A focus-time event. \n- "workingLocation" - A working location event.  Currently, only "default " and "workingLocation" events can be created using the API. Extended support for other event types will be made available in later releases.',
          }),
          extendedProperties: Schema.optionalKey(
            Schema.Struct({
              private: Schema.optionalKey(
                Schema.Record(
                  Schema.String,
                  Schema.String.annotate({
                    description: 'The name of the private property and the corresponding value.',
                  }),
                ).annotate({
                  description:
                    'Properties that are private to the copy of the event that appears on this calendar.',
                }),
              ),
              shared: Schema.optionalKey(
                Schema.Record(
                  Schema.String,
                  Schema.String.annotate({
                    description: 'The name of the shared property and the corresponding value.',
                  }),
                ).annotate({
                  description:
                    "Properties that are shared between copies of the event on other attendees' calendars.",
                }),
              ),
            }).annotate({ description: 'Extended properties of the event.' }),
          ),
          focusTimeProperties: Schema.optionalKey(
            EventFocusTimePropertiesSchema.annotate({
              description: 'Focus Time event data. Used if eventType is focusTime.',
            }),
          ),
          gadget: Schema.optionalKey(
            Schema.Struct({
              display: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The gadget\'s display mode. Deprecated. Possible values are:  \n- "icon" - The gadget displays next to the event\'s title in the calendar view. \n- "chip" - The gadget displays when the event is clicked.',
                }),
              ),
              height: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description:
                    "The gadget's height in pixels. The height must be an integer greater than 0. Optional. Deprecated.",
                }),
              ),
              iconLink: Schema.optionalKey(
                Schema.String.annotate({
                  description: "The gadget's icon URL. The URL scheme must be HTTPS. Deprecated.",
                }),
              ),
              link: Schema.optionalKey(
                Schema.String.annotate({
                  description: "The gadget's URL. The URL scheme must be HTTPS. Deprecated.",
                }),
              ),
              preferences: Schema.optionalKey(
                Schema.Record(
                  Schema.String,
                  Schema.String.annotate({
                    description: 'The preference name and corresponding value.',
                  }),
                ).annotate({ description: 'Preferences.' }),
              ),
              title: Schema.optionalKey(
                Schema.String.annotate({ description: "The gadget's title. Deprecated." }),
              ),
              type: Schema.optionalKey(
                Schema.String.annotate({ description: "The gadget's type. Deprecated." }),
              ),
              width: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description:
                    "The gadget's width in pixels. The width must be an integer greater than 0. Optional. Deprecated.",
                }),
              ),
            }).annotate({
              description:
                'A gadget that extends this event. Gadgets are deprecated; this structure is instead only used for returning birthday calendar metadata.',
            }),
          ),
          guestsCanInviteOthers: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'Whether attendees other than the organizer can invite others to the event. Optional. The default is True.',
          }),
          guestsCanModify: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Whether attendees other than the organizer can modify the event. Optional. The default is False.',
          }),
          guestsCanSeeOtherGuests: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              "Whether attendees other than the organizer can see who the event's attendees are. Optional. The default is True.",
          }),
          hangoutLink: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An absolute link to the Google Hangout associated with this event. Read-only.',
            }),
          ),
          htmlLink: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An absolute link to this event in the Google Calendar Web UI. Read-only.',
            }),
          ),
          iCalUID: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Event unique identifier as defined in RFC5545. It is used to uniquely identify events accross calendaring systems and must be supplied when importing events via the import method.\nNote that the iCalUID and the id are not identical and only one of them should be supplied at event creation time. One difference in their semantics is that in recurring events, all occurrences of one event have different ids while they all share the same iCalUIDs. To retrieve an event using its iCalUID, call the events.list method using the iCalUID parameter. To retrieve an event using its id, call the events.get method.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Opaque identifier of the event. When creating new single or recurring events, you can specify their IDs. Provided IDs must follow these rules:  \n- characters allowed in the ID are those used in base32hex encoding, i.e. lowercase letters a-v and digits 0-9, see section 3.1.2 in RFC2938 \n- the length of the ID must be between 5 and 1024 characters \n- the ID must be unique per calendar  Due to the globally distributed nature of the system, we cannot guarantee that ID collisions will be detected at event creation time. To minimize the risk of collisions we recommend using an established UUID algorithm such as one described in RFC4122.\nIf you do not specify an ID, it will be automatically generated by the server.\nNote that the icalUID and the id are not identical and only one of them should be supplied at event creation time. One difference in their semantics is that in recurring events, all occurrences of one event have different ids while they all share the same icalUIDs.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('calendar#event')),
          ).annotate({ description: 'Type of the resource ("calendar#event").' }),
          location: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Geographic location of the event as free-form text. Optional.',
            }),
          ),
          locked: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'Whether this is a locked event copy where no changes can be made to the main event fields "summary", "description", "location", "start", "end" or "recurrence". The default is False. Read-Only.',
          }),
          organizer: Schema.Struct({
            displayName: Schema.optionalKey(
              Schema.String.annotate({ description: "The organizer's name, if available." }),
            ),
            email: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "The organizer's email address, if available. It must be a valid email address as per RFC5322.",
              }),
            ),
            id: Schema.optionalKey(
              Schema.String.annotate({ description: "The organizer's Profile ID, if available." }),
            ),
            self: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
              description:
                'Whether the organizer corresponds to the calendar on which this copy of the event appears. Read-only. The default is False.',
            }),
          }).annotate({
            description:
              'The organizer of the event. If the organizer is also an attendee, this is indicated with a separate entry in attendees with the organizer field set to True. To change the organizer, use the move operation. Read-only, except when importing an event.',
          }),
          originalStartTime: Schema.optionalKey(
            EventDateTimeSchema.annotate({
              description:
                'For an instance of a recurring event, this is the time at which this event would start according to the recurrence data in the recurring event identified by recurringEventId. It uniquely identifies the instance within the recurring event series even if the instance was moved to a different time. Immutable.',
            }),
          ),
          outOfOfficeProperties: Schema.optionalKey(
            EventOutOfOfficePropertiesSchema.annotate({
              description: 'Out of office event data. Used if eventType is outOfOffice.',
            }),
          ),
          privateCopy: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'If set to True, Event propagation is disabled. Note that it is not the same thing as Private event properties. Optional. Immutable. The default is False.',
          }),
          recurrence: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'List of RRULE, EXRULE, RDATE and EXDATE lines for a recurring event, as specified in RFC5545. Note that DTSTART and DTEND lines are not allowed in this field; event start and end times are specified in the start and end fields. This field is omitted for single events or instances of recurring events.',
            }),
          ),
          recurringEventId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'For an instance of a recurring event, this is the id of the recurring event to which this instance belongs. Immutable.',
            }),
          ),
          reminders: Schema.optionalKey(
            Schema.Struct({
              overrides: Schema.optionalKey(
                Schema.Array(EventReminderSchema).annotate({
                  description:
                    "If the event doesn't use the default reminders, this lists the reminders specific to the event, or, if not set, indicates that no reminders are set for this event. The maximum number of override reminders is 5.",
                }),
              ),
              useDefault: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether the default reminders of the calendar apply to the event.',
                }),
              ),
            }).annotate({
              description: "Information about the event's reminders for the authenticated user.",
            }),
          ),
          sequence: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Sequence number as per iCalendar.',
            }),
          ),
          source: Schema.optionalKey(
            Schema.Struct({
              title: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Title of the source; for example a title of a web page or an email subject.',
                }),
              ),
              url: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'URL of the source pointing to a resource. The URL scheme must be HTTP or HTTPS.',
                }),
              ),
            }).annotate({
              description:
                'Source from which the event was created. For example, a web page, an email message or any document identifiable by an URL with HTTP or HTTPS scheme. Can only be seen or modified by the creator of the event.',
            }),
          ),
          start: Schema.optionalKey(
            EventDateTimeSchema.annotate({
              description:
                'The (inclusive) start time of the event. For a recurring event, this is the start time of the first instance.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Status of the event. Optional. Possible values are:  \n- "confirmed" - The event is confirmed. This is the default status. \n- "tentative" - The event is tentatively confirmed. \n- "cancelled" - The event is cancelled (deleted). The list method returns cancelled events only on incremental sync (when syncToken or updatedMin are specified) or if the showDeleted flag is set to true. The get method always returns them.\nA cancelled status represents two different states depending on the event type:  \n- Cancelled exceptions of an uncancelled recurring event indicate that this instance should no longer be presented to the user. Clients should store these events for the lifetime of the parent recurring event.\nCancelled exceptions are only guaranteed to have values for the id, recurringEventId and originalStartTime fields populated. The other fields might be empty.  \n- All other cancelled events represent deleted events. Clients should remove their locally synced copies. Such cancelled events will eventually disappear, so do not rely on them being available indefinitely.\nDeleted events are only guaranteed to have the id field populated.   On the organizer\'s calendar, cancelled events continue to expose event details (summary, location, etc.) so that they can be restored (undeleted). Similarly, the events to which the user was invited and that they manually removed continue to provide details. However, incremental sync requests with showDeleted set to false will not return these details.\nIf an event changes its organizer (for example via the move operation) and the original organizer is not on the attendee list, it will leave behind a cancelled event where only the id field is guaranteed to be populated.',
            }),
          ),
          summary: Schema.optionalKey(
            Schema.String.annotate({ description: 'Title of the event.' }),
          ),
          transparency: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('opaque')),
          ).annotate({
            description:
              'Whether the event blocks time on the calendar. Optional. Possible values are:  \n- "opaque" - Default value. The event does block time on the calendar. This is equivalent to setting Show me as to Busy in the Calendar UI. \n- "transparent" - The event does not block time on the calendar. This is equivalent to setting Show me as to Available in the Calendar UI.',
          }),
          updated: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'Last modification time of the event (as a RFC3339 timestamp). Read-only.',
            }),
          ),
          visibility: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('default')),
          ).annotate({
            description:
              'Visibility of the event. Optional. Possible values are:  \n- "default" - Uses the default visibility for events on the calendar. This is the default value. \n- "public" - The event is public and event details are visible to all readers of the calendar. \n- "private" - The event is private and only event attendees may view event details. \n- "confidential" - The event is private. This value is provided for compatibility reasons.',
          }),
          workingLocationProperties: Schema.optionalKey(
            EventWorkingLocationPropertiesSchema.annotate({
              description: 'Working location event data.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCalendarsCalendarIdEventsQuickAdd: t.procedure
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
          text: Schema.String,
          sendNotifications: Schema.optionalKey(Schema.Boolean),
          sendUpdates: Schema.optionalKey(Schema.Literals(['all', 'externalOnly', 'none'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCalendarsCalendarIdEventsWatch: t.procedure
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
          alwaysIncludeEmail: Schema.optionalKey(Schema.Boolean),
          eventTypes: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['default', 'focusTime', 'outOfOffice', 'workingLocation']),
            ),
          ),
          iCalUID: Schema.optionalKey(Schema.String),
          maxAttendees: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          maxResults: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          orderBy: Schema.optionalKey(Schema.Literals(['startTime', 'updated'])),
          pageToken: Schema.optionalKey(Schema.String),
          privateExtendedProperty: Schema.optionalKey(Schema.Array(Schema.String)),
          q: Schema.optionalKey(Schema.String),
          sharedExtendedProperty: Schema.optionalKey(Schema.Array(Schema.String)),
          showDeleted: Schema.optionalKey(Schema.Boolean),
          showHiddenInvitations: Schema.optionalKey(Schema.Boolean),
          singleEvents: Schema.optionalKey(Schema.Boolean),
          syncToken: Schema.optionalKey(Schema.String),
          timeMax: Schema.optionalKey(Schema.String),
          timeMin: Schema.optionalKey(Schema.String),
          timeZone: Schema.optionalKey(Schema.String),
          updatedMin: Schema.optionalKey(Schema.String),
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
  getCalendarsCalendarIdEventsEventId: t.procedure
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
          eventId: Schema.String,
          alwaysIncludeEmail: Schema.optionalKey(Schema.Boolean),
          maxAttendees: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          timeZone: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCalendarsCalendarIdEventsEventId: t.procedure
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
          eventId: Schema.String,
          alwaysIncludeEmail: Schema.optionalKey(Schema.Boolean),
          conferenceDataVersion: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            ),
          ),
          maxAttendees: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          sendNotifications: Schema.optionalKey(Schema.Boolean),
          sendUpdates: Schema.optionalKey(Schema.Literals(['all', 'externalOnly', 'none'])),
          supportsAttachments: Schema.optionalKey(Schema.Boolean),
          anyoneCanAddSelf: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Whether anyone can invite themselves to the event (deprecated). Optional. The default is False.',
          }),
          attachments: Schema.optionalKey(
            Schema.Array(EventAttachmentSchema).annotate({
              description:
                'File attachments for the event.\nIn order to modify attachments the supportsAttachments request parameter should be set to true.\nThere can be at most 25 attachments per event,',
            }),
          ),
          attendees: Schema.optionalKey(
            Schema.Array(EventAttendeeSchema).annotate({
              description:
                'The attendees of the event. See the Events with attendees guide for more information on scheduling events with other calendar users. Service accounts need to use domain-wide delegation of authority to populate the attendee list.',
            }),
          ),
          attendeesOmitted: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              "Whether attendees may have been omitted from the event's representation. When retrieving an event, this may be due to a restriction specified by the maxAttendee query parameter. When updating an event, this can be used to only update the participant's response. Optional. The default is False.",
          }),
          colorId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The color of the event. This is an ID referring to an entry in the event section of the colors definition (see the  colors endpoint). Optional.',
            }),
          ),
          conferenceData: Schema.optionalKey(
            ConferenceDataSchema.annotate({
              description:
                'The conference-related information, such as details of a Google Meet conference. To create new conference details use the createRequest field. To persist your changes, remember to set the conferenceDataVersion request parameter to 1 for all event modification requests.',
            }),
          ),
          created: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Creation time of the event (as a RFC3339 timestamp). Read-only.',
            }),
          ),
          creator: Schema.Struct({
            displayName: Schema.optionalKey(
              Schema.String.annotate({ description: "The creator's name, if available." }),
            ),
            email: Schema.optionalKey(
              Schema.String.annotate({ description: "The creator's email address, if available." }),
            ),
            id: Schema.optionalKey(
              Schema.String.annotate({ description: "The creator's Profile ID, if available." }),
            ),
            self: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
              description:
                'Whether the creator corresponds to the calendar on which this copy of the event appears. Read-only. The default is False.',
            }),
          }).annotate({ description: 'The creator of the event. Read-only.' }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Description of the event. Can contain HTML. Optional.',
            }),
          ),
          end: Schema.optionalKey(
            EventDateTimeSchema.annotate({
              description:
                'The (exclusive) end time of the event. For a recurring event, this is the end time of the first instance.',
            }),
          ),
          endTimeUnspecified: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Whether the end time is actually unspecified. An end time is still provided for compatibility reasons, even if this attribute is set to True. The default is False.',
          }),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'ETag of the resource.' }),
          ),
          eventType: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('default')),
          ).annotate({
            description:
              'Specific type of the event. This cannot be modified after the event is created. Possible values are:  \n- "default" - A regular event or not further specified. \n- "outOfOffice" - An out-of-office event. \n- "focusTime" - A focus-time event. \n- "workingLocation" - A working location event.  Currently, only "default " and "workingLocation" events can be created using the API. Extended support for other event types will be made available in later releases.',
          }),
          extendedProperties: Schema.optionalKey(
            Schema.Struct({
              private: Schema.optionalKey(
                Schema.Record(
                  Schema.String,
                  Schema.String.annotate({
                    description: 'The name of the private property and the corresponding value.',
                  }),
                ).annotate({
                  description:
                    'Properties that are private to the copy of the event that appears on this calendar.',
                }),
              ),
              shared: Schema.optionalKey(
                Schema.Record(
                  Schema.String,
                  Schema.String.annotate({
                    description: 'The name of the shared property and the corresponding value.',
                  }),
                ).annotate({
                  description:
                    "Properties that are shared between copies of the event on other attendees' calendars.",
                }),
              ),
            }).annotate({ description: 'Extended properties of the event.' }),
          ),
          focusTimeProperties: Schema.optionalKey(
            EventFocusTimePropertiesSchema.annotate({
              description: 'Focus Time event data. Used if eventType is focusTime.',
            }),
          ),
          gadget: Schema.optionalKey(
            Schema.Struct({
              display: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The gadget\'s display mode. Deprecated. Possible values are:  \n- "icon" - The gadget displays next to the event\'s title in the calendar view. \n- "chip" - The gadget displays when the event is clicked.',
                }),
              ),
              height: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description:
                    "The gadget's height in pixels. The height must be an integer greater than 0. Optional. Deprecated.",
                }),
              ),
              iconLink: Schema.optionalKey(
                Schema.String.annotate({
                  description: "The gadget's icon URL. The URL scheme must be HTTPS. Deprecated.",
                }),
              ),
              link: Schema.optionalKey(
                Schema.String.annotate({
                  description: "The gadget's URL. The URL scheme must be HTTPS. Deprecated.",
                }),
              ),
              preferences: Schema.optionalKey(
                Schema.Record(
                  Schema.String,
                  Schema.String.annotate({
                    description: 'The preference name and corresponding value.',
                  }),
                ).annotate({ description: 'Preferences.' }),
              ),
              title: Schema.optionalKey(
                Schema.String.annotate({ description: "The gadget's title. Deprecated." }),
              ),
              type: Schema.optionalKey(
                Schema.String.annotate({ description: "The gadget's type. Deprecated." }),
              ),
              width: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description:
                    "The gadget's width in pixels. The width must be an integer greater than 0. Optional. Deprecated.",
                }),
              ),
            }).annotate({
              description:
                'A gadget that extends this event. Gadgets are deprecated; this structure is instead only used for returning birthday calendar metadata.',
            }),
          ),
          guestsCanInviteOthers: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'Whether attendees other than the organizer can invite others to the event. Optional. The default is True.',
          }),
          guestsCanModify: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Whether attendees other than the organizer can modify the event. Optional. The default is False.',
          }),
          guestsCanSeeOtherGuests: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              "Whether attendees other than the organizer can see who the event's attendees are. Optional. The default is True.",
          }),
          hangoutLink: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An absolute link to the Google Hangout associated with this event. Read-only.',
            }),
          ),
          htmlLink: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An absolute link to this event in the Google Calendar Web UI. Read-only.',
            }),
          ),
          iCalUID: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Event unique identifier as defined in RFC5545. It is used to uniquely identify events accross calendaring systems and must be supplied when importing events via the import method.\nNote that the iCalUID and the id are not identical and only one of them should be supplied at event creation time. One difference in their semantics is that in recurring events, all occurrences of one event have different ids while they all share the same iCalUIDs. To retrieve an event using its iCalUID, call the events.list method using the iCalUID parameter. To retrieve an event using its id, call the events.get method.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Opaque identifier of the event. When creating new single or recurring events, you can specify their IDs. Provided IDs must follow these rules:  \n- characters allowed in the ID are those used in base32hex encoding, i.e. lowercase letters a-v and digits 0-9, see section 3.1.2 in RFC2938 \n- the length of the ID must be between 5 and 1024 characters \n- the ID must be unique per calendar  Due to the globally distributed nature of the system, we cannot guarantee that ID collisions will be detected at event creation time. To minimize the risk of collisions we recommend using an established UUID algorithm such as one described in RFC4122.\nIf you do not specify an ID, it will be automatically generated by the server.\nNote that the icalUID and the id are not identical and only one of them should be supplied at event creation time. One difference in their semantics is that in recurring events, all occurrences of one event have different ids while they all share the same icalUIDs.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('calendar#event')),
          ).annotate({ description: 'Type of the resource ("calendar#event").' }),
          location: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Geographic location of the event as free-form text. Optional.',
            }),
          ),
          locked: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'Whether this is a locked event copy where no changes can be made to the main event fields "summary", "description", "location", "start", "end" or "recurrence". The default is False. Read-Only.',
          }),
          organizer: Schema.Struct({
            displayName: Schema.optionalKey(
              Schema.String.annotate({ description: "The organizer's name, if available." }),
            ),
            email: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "The organizer's email address, if available. It must be a valid email address as per RFC5322.",
              }),
            ),
            id: Schema.optionalKey(
              Schema.String.annotate({ description: "The organizer's Profile ID, if available." }),
            ),
            self: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
              description:
                'Whether the organizer corresponds to the calendar on which this copy of the event appears. Read-only. The default is False.',
            }),
          }).annotate({
            description:
              'The organizer of the event. If the organizer is also an attendee, this is indicated with a separate entry in attendees with the organizer field set to True. To change the organizer, use the move operation. Read-only, except when importing an event.',
          }),
          originalStartTime: Schema.optionalKey(
            EventDateTimeSchema.annotate({
              description:
                'For an instance of a recurring event, this is the time at which this event would start according to the recurrence data in the recurring event identified by recurringEventId. It uniquely identifies the instance within the recurring event series even if the instance was moved to a different time. Immutable.',
            }),
          ),
          outOfOfficeProperties: Schema.optionalKey(
            EventOutOfOfficePropertiesSchema.annotate({
              description: 'Out of office event data. Used if eventType is outOfOffice.',
            }),
          ),
          privateCopy: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'If set to True, Event propagation is disabled. Note that it is not the same thing as Private event properties. Optional. Immutable. The default is False.',
          }),
          recurrence: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'List of RRULE, EXRULE, RDATE and EXDATE lines for a recurring event, as specified in RFC5545. Note that DTSTART and DTEND lines are not allowed in this field; event start and end times are specified in the start and end fields. This field is omitted for single events or instances of recurring events.',
            }),
          ),
          recurringEventId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'For an instance of a recurring event, this is the id of the recurring event to which this instance belongs. Immutable.',
            }),
          ),
          reminders: Schema.optionalKey(
            Schema.Struct({
              overrides: Schema.optionalKey(
                Schema.Array(EventReminderSchema).annotate({
                  description:
                    "If the event doesn't use the default reminders, this lists the reminders specific to the event, or, if not set, indicates that no reminders are set for this event. The maximum number of override reminders is 5.",
                }),
              ),
              useDefault: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether the default reminders of the calendar apply to the event.',
                }),
              ),
            }).annotate({
              description: "Information about the event's reminders for the authenticated user.",
            }),
          ),
          sequence: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Sequence number as per iCalendar.',
            }),
          ),
          source: Schema.optionalKey(
            Schema.Struct({
              title: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Title of the source; for example a title of a web page or an email subject.',
                }),
              ),
              url: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'URL of the source pointing to a resource. The URL scheme must be HTTP or HTTPS.',
                }),
              ),
            }).annotate({
              description:
                'Source from which the event was created. For example, a web page, an email message or any document identifiable by an URL with HTTP or HTTPS scheme. Can only be seen or modified by the creator of the event.',
            }),
          ),
          start: Schema.optionalKey(
            EventDateTimeSchema.annotate({
              description:
                'The (inclusive) start time of the event. For a recurring event, this is the start time of the first instance.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Status of the event. Optional. Possible values are:  \n- "confirmed" - The event is confirmed. This is the default status. \n- "tentative" - The event is tentatively confirmed. \n- "cancelled" - The event is cancelled (deleted). The list method returns cancelled events only on incremental sync (when syncToken or updatedMin are specified) or if the showDeleted flag is set to true. The get method always returns them.\nA cancelled status represents two different states depending on the event type:  \n- Cancelled exceptions of an uncancelled recurring event indicate that this instance should no longer be presented to the user. Clients should store these events for the lifetime of the parent recurring event.\nCancelled exceptions are only guaranteed to have values for the id, recurringEventId and originalStartTime fields populated. The other fields might be empty.  \n- All other cancelled events represent deleted events. Clients should remove their locally synced copies. Such cancelled events will eventually disappear, so do not rely on them being available indefinitely.\nDeleted events are only guaranteed to have the id field populated.   On the organizer\'s calendar, cancelled events continue to expose event details (summary, location, etc.) so that they can be restored (undeleted). Similarly, the events to which the user was invited and that they manually removed continue to provide details. However, incremental sync requests with showDeleted set to false will not return these details.\nIf an event changes its organizer (for example via the move operation) and the original organizer is not on the attendee list, it will leave behind a cancelled event where only the id field is guaranteed to be populated.',
            }),
          ),
          summary: Schema.optionalKey(
            Schema.String.annotate({ description: 'Title of the event.' }),
          ),
          transparency: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('opaque')),
          ).annotate({
            description:
              'Whether the event blocks time on the calendar. Optional. Possible values are:  \n- "opaque" - Default value. The event does block time on the calendar. This is equivalent to setting Show me as to Busy in the Calendar UI. \n- "transparent" - The event does not block time on the calendar. This is equivalent to setting Show me as to Available in the Calendar UI.',
          }),
          updated: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'Last modification time of the event (as a RFC3339 timestamp). Read-only.',
            }),
          ),
          visibility: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('default')),
          ).annotate({
            description:
              'Visibility of the event. Optional. Possible values are:  \n- "default" - Uses the default visibility for events on the calendar. This is the default value. \n- "public" - The event is public and event details are visible to all readers of the calendar. \n- "private" - The event is private and only event attendees may view event details. \n- "confidential" - The event is private. This value is provided for compatibility reasons.',
          }),
          workingLocationProperties: Schema.optionalKey(
            EventWorkingLocationPropertiesSchema.annotate({
              description: 'Working location event data.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCalendarsCalendarIdEventsEventId: t.procedure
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
          eventId: Schema.String,
          sendNotifications: Schema.optionalKey(Schema.Boolean),
          sendUpdates: Schema.optionalKey(Schema.Literals(['all', 'externalOnly', 'none'])),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCalendarsCalendarIdEventsEventId: t.procedure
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
          eventId: Schema.String,
          alwaysIncludeEmail: Schema.optionalKey(Schema.Boolean),
          conferenceDataVersion: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            ),
          ),
          maxAttendees: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          sendNotifications: Schema.optionalKey(Schema.Boolean),
          sendUpdates: Schema.optionalKey(Schema.Literals(['all', 'externalOnly', 'none'])),
          supportsAttachments: Schema.optionalKey(Schema.Boolean),
          anyoneCanAddSelf: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Whether anyone can invite themselves to the event (deprecated). Optional. The default is False.',
          }),
          attachments: Schema.optionalKey(
            Schema.Array(EventAttachmentSchema).annotate({
              description:
                'File attachments for the event.\nIn order to modify attachments the supportsAttachments request parameter should be set to true.\nThere can be at most 25 attachments per event,',
            }),
          ),
          attendees: Schema.optionalKey(
            Schema.Array(EventAttendeeSchema).annotate({
              description:
                'The attendees of the event. See the Events with attendees guide for more information on scheduling events with other calendar users. Service accounts need to use domain-wide delegation of authority to populate the attendee list.',
            }),
          ),
          attendeesOmitted: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              "Whether attendees may have been omitted from the event's representation. When retrieving an event, this may be due to a restriction specified by the maxAttendee query parameter. When updating an event, this can be used to only update the participant's response. Optional. The default is False.",
          }),
          colorId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The color of the event. This is an ID referring to an entry in the event section of the colors definition (see the  colors endpoint). Optional.',
            }),
          ),
          conferenceData: Schema.optionalKey(
            ConferenceDataSchema.annotate({
              description:
                'The conference-related information, such as details of a Google Meet conference. To create new conference details use the createRequest field. To persist your changes, remember to set the conferenceDataVersion request parameter to 1 for all event modification requests.',
            }),
          ),
          created: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Creation time of the event (as a RFC3339 timestamp). Read-only.',
            }),
          ),
          creator: Schema.Struct({
            displayName: Schema.optionalKey(
              Schema.String.annotate({ description: "The creator's name, if available." }),
            ),
            email: Schema.optionalKey(
              Schema.String.annotate({ description: "The creator's email address, if available." }),
            ),
            id: Schema.optionalKey(
              Schema.String.annotate({ description: "The creator's Profile ID, if available." }),
            ),
            self: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
              description:
                'Whether the creator corresponds to the calendar on which this copy of the event appears. Read-only. The default is False.',
            }),
          }).annotate({ description: 'The creator of the event. Read-only.' }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Description of the event. Can contain HTML. Optional.',
            }),
          ),
          end: Schema.optionalKey(
            EventDateTimeSchema.annotate({
              description:
                'The (exclusive) end time of the event. For a recurring event, this is the end time of the first instance.',
            }),
          ),
          endTimeUnspecified: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Whether the end time is actually unspecified. An end time is still provided for compatibility reasons, even if this attribute is set to True. The default is False.',
          }),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'ETag of the resource.' }),
          ),
          eventType: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('default')),
          ).annotate({
            description:
              'Specific type of the event. This cannot be modified after the event is created. Possible values are:  \n- "default" - A regular event or not further specified. \n- "outOfOffice" - An out-of-office event. \n- "focusTime" - A focus-time event. \n- "workingLocation" - A working location event.  Currently, only "default " and "workingLocation" events can be created using the API. Extended support for other event types will be made available in later releases.',
          }),
          extendedProperties: Schema.optionalKey(
            Schema.Struct({
              private: Schema.optionalKey(
                Schema.Record(
                  Schema.String,
                  Schema.String.annotate({
                    description: 'The name of the private property and the corresponding value.',
                  }),
                ).annotate({
                  description:
                    'Properties that are private to the copy of the event that appears on this calendar.',
                }),
              ),
              shared: Schema.optionalKey(
                Schema.Record(
                  Schema.String,
                  Schema.String.annotate({
                    description: 'The name of the shared property and the corresponding value.',
                  }),
                ).annotate({
                  description:
                    "Properties that are shared between copies of the event on other attendees' calendars.",
                }),
              ),
            }).annotate({ description: 'Extended properties of the event.' }),
          ),
          focusTimeProperties: Schema.optionalKey(
            EventFocusTimePropertiesSchema.annotate({
              description: 'Focus Time event data. Used if eventType is focusTime.',
            }),
          ),
          gadget: Schema.optionalKey(
            Schema.Struct({
              display: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The gadget\'s display mode. Deprecated. Possible values are:  \n- "icon" - The gadget displays next to the event\'s title in the calendar view. \n- "chip" - The gadget displays when the event is clicked.',
                }),
              ),
              height: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description:
                    "The gadget's height in pixels. The height must be an integer greater than 0. Optional. Deprecated.",
                }),
              ),
              iconLink: Schema.optionalKey(
                Schema.String.annotate({
                  description: "The gadget's icon URL. The URL scheme must be HTTPS. Deprecated.",
                }),
              ),
              link: Schema.optionalKey(
                Schema.String.annotate({
                  description: "The gadget's URL. The URL scheme must be HTTPS. Deprecated.",
                }),
              ),
              preferences: Schema.optionalKey(
                Schema.Record(
                  Schema.String,
                  Schema.String.annotate({
                    description: 'The preference name and corresponding value.',
                  }),
                ).annotate({ description: 'Preferences.' }),
              ),
              title: Schema.optionalKey(
                Schema.String.annotate({ description: "The gadget's title. Deprecated." }),
              ),
              type: Schema.optionalKey(
                Schema.String.annotate({ description: "The gadget's type. Deprecated." }),
              ),
              width: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description:
                    "The gadget's width in pixels. The width must be an integer greater than 0. Optional. Deprecated.",
                }),
              ),
            }).annotate({
              description:
                'A gadget that extends this event. Gadgets are deprecated; this structure is instead only used for returning birthday calendar metadata.',
            }),
          ),
          guestsCanInviteOthers: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'Whether attendees other than the organizer can invite others to the event. Optional. The default is True.',
          }),
          guestsCanModify: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Whether attendees other than the organizer can modify the event. Optional. The default is False.',
          }),
          guestsCanSeeOtherGuests: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              "Whether attendees other than the organizer can see who the event's attendees are. Optional. The default is True.",
          }),
          hangoutLink: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An absolute link to the Google Hangout associated with this event. Read-only.',
            }),
          ),
          htmlLink: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An absolute link to this event in the Google Calendar Web UI. Read-only.',
            }),
          ),
          iCalUID: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Event unique identifier as defined in RFC5545. It is used to uniquely identify events accross calendaring systems and must be supplied when importing events via the import method.\nNote that the iCalUID and the id are not identical and only one of them should be supplied at event creation time. One difference in their semantics is that in recurring events, all occurrences of one event have different ids while they all share the same iCalUIDs. To retrieve an event using its iCalUID, call the events.list method using the iCalUID parameter. To retrieve an event using its id, call the events.get method.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Opaque identifier of the event. When creating new single or recurring events, you can specify their IDs. Provided IDs must follow these rules:  \n- characters allowed in the ID are those used in base32hex encoding, i.e. lowercase letters a-v and digits 0-9, see section 3.1.2 in RFC2938 \n- the length of the ID must be between 5 and 1024 characters \n- the ID must be unique per calendar  Due to the globally distributed nature of the system, we cannot guarantee that ID collisions will be detected at event creation time. To minimize the risk of collisions we recommend using an established UUID algorithm such as one described in RFC4122.\nIf you do not specify an ID, it will be automatically generated by the server.\nNote that the icalUID and the id are not identical and only one of them should be supplied at event creation time. One difference in their semantics is that in recurring events, all occurrences of one event have different ids while they all share the same icalUIDs.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('calendar#event')),
          ).annotate({ description: 'Type of the resource ("calendar#event").' }),
          location: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Geographic location of the event as free-form text. Optional.',
            }),
          ),
          locked: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'Whether this is a locked event copy where no changes can be made to the main event fields "summary", "description", "location", "start", "end" or "recurrence". The default is False. Read-Only.',
          }),
          organizer: Schema.Struct({
            displayName: Schema.optionalKey(
              Schema.String.annotate({ description: "The organizer's name, if available." }),
            ),
            email: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "The organizer's email address, if available. It must be a valid email address as per RFC5322.",
              }),
            ),
            id: Schema.optionalKey(
              Schema.String.annotate({ description: "The organizer's Profile ID, if available." }),
            ),
            self: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
              description:
                'Whether the organizer corresponds to the calendar on which this copy of the event appears. Read-only. The default is False.',
            }),
          }).annotate({
            description:
              'The organizer of the event. If the organizer is also an attendee, this is indicated with a separate entry in attendees with the organizer field set to True. To change the organizer, use the move operation. Read-only, except when importing an event.',
          }),
          originalStartTime: Schema.optionalKey(
            EventDateTimeSchema.annotate({
              description:
                'For an instance of a recurring event, this is the time at which this event would start according to the recurrence data in the recurring event identified by recurringEventId. It uniquely identifies the instance within the recurring event series even if the instance was moved to a different time. Immutable.',
            }),
          ),
          outOfOfficeProperties: Schema.optionalKey(
            EventOutOfOfficePropertiesSchema.annotate({
              description: 'Out of office event data. Used if eventType is outOfOffice.',
            }),
          ),
          privateCopy: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'If set to True, Event propagation is disabled. Note that it is not the same thing as Private event properties. Optional. Immutable. The default is False.',
          }),
          recurrence: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'List of RRULE, EXRULE, RDATE and EXDATE lines for a recurring event, as specified in RFC5545. Note that DTSTART and DTEND lines are not allowed in this field; event start and end times are specified in the start and end fields. This field is omitted for single events or instances of recurring events.',
            }),
          ),
          recurringEventId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'For an instance of a recurring event, this is the id of the recurring event to which this instance belongs. Immutable.',
            }),
          ),
          reminders: Schema.optionalKey(
            Schema.Struct({
              overrides: Schema.optionalKey(
                Schema.Array(EventReminderSchema).annotate({
                  description:
                    "If the event doesn't use the default reminders, this lists the reminders specific to the event, or, if not set, indicates that no reminders are set for this event. The maximum number of override reminders is 5.",
                }),
              ),
              useDefault: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether the default reminders of the calendar apply to the event.',
                }),
              ),
            }).annotate({
              description: "Information about the event's reminders for the authenticated user.",
            }),
          ),
          sequence: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Sequence number as per iCalendar.',
            }),
          ),
          source: Schema.optionalKey(
            Schema.Struct({
              title: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Title of the source; for example a title of a web page or an email subject.',
                }),
              ),
              url: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'URL of the source pointing to a resource. The URL scheme must be HTTP or HTTPS.',
                }),
              ),
            }).annotate({
              description:
                'Source from which the event was created. For example, a web page, an email message or any document identifiable by an URL with HTTP or HTTPS scheme. Can only be seen or modified by the creator of the event.',
            }),
          ),
          start: Schema.optionalKey(
            EventDateTimeSchema.annotate({
              description:
                'The (inclusive) start time of the event. For a recurring event, this is the start time of the first instance.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Status of the event. Optional. Possible values are:  \n- "confirmed" - The event is confirmed. This is the default status. \n- "tentative" - The event is tentatively confirmed. \n- "cancelled" - The event is cancelled (deleted). The list method returns cancelled events only on incremental sync (when syncToken or updatedMin are specified) or if the showDeleted flag is set to true. The get method always returns them.\nA cancelled status represents two different states depending on the event type:  \n- Cancelled exceptions of an uncancelled recurring event indicate that this instance should no longer be presented to the user. Clients should store these events for the lifetime of the parent recurring event.\nCancelled exceptions are only guaranteed to have values for the id, recurringEventId and originalStartTime fields populated. The other fields might be empty.  \n- All other cancelled events represent deleted events. Clients should remove their locally synced copies. Such cancelled events will eventually disappear, so do not rely on them being available indefinitely.\nDeleted events are only guaranteed to have the id field populated.   On the organizer\'s calendar, cancelled events continue to expose event details (summary, location, etc.) so that they can be restored (undeleted). Similarly, the events to which the user was invited and that they manually removed continue to provide details. However, incremental sync requests with showDeleted set to false will not return these details.\nIf an event changes its organizer (for example via the move operation) and the original organizer is not on the attendee list, it will leave behind a cancelled event where only the id field is guaranteed to be populated.',
            }),
          ),
          summary: Schema.optionalKey(
            Schema.String.annotate({ description: 'Title of the event.' }),
          ),
          transparency: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('opaque')),
          ).annotate({
            description:
              'Whether the event blocks time on the calendar. Optional. Possible values are:  \n- "opaque" - Default value. The event does block time on the calendar. This is equivalent to setting Show me as to Busy in the Calendar UI. \n- "transparent" - The event does not block time on the calendar. This is equivalent to setting Show me as to Available in the Calendar UI.',
          }),
          updated: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'Last modification time of the event (as a RFC3339 timestamp). Read-only.',
            }),
          ),
          visibility: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('default')),
          ).annotate({
            description:
              'Visibility of the event. Optional. Possible values are:  \n- "default" - Uses the default visibility for events on the calendar. This is the default value. \n- "public" - The event is public and event details are visible to all readers of the calendar. \n- "private" - The event is private and only event attendees may view event details. \n- "confidential" - The event is private. This value is provided for compatibility reasons.',
          }),
          workingLocationProperties: Schema.optionalKey(
            EventWorkingLocationPropertiesSchema.annotate({
              description: 'Working location event data.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCalendarsCalendarIdEventsEventIdInstances: t.procedure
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
          eventId: Schema.String,
          alwaysIncludeEmail: Schema.optionalKey(Schema.Boolean),
          maxAttendees: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          maxResults: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          originalStart: Schema.optionalKey(Schema.String),
          pageToken: Schema.optionalKey(Schema.String),
          showDeleted: Schema.optionalKey(Schema.Boolean),
          timeMax: Schema.optionalKey(Schema.String),
          timeMin: Schema.optionalKey(Schema.String),
          timeZone: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCalendarsCalendarIdEventsEventIdMove: t.procedure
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
          eventId: Schema.String,
          destination: Schema.String,
          sendNotifications: Schema.optionalKey(Schema.Boolean),
          sendUpdates: Schema.optionalKey(Schema.Literals(['all', 'externalOnly', 'none'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
