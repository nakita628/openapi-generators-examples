import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AclRuleSchema,
  AclSchema,
  CalendarListEntrySchema,
  CalendarListSchema,
  CalendarNotificationSchema,
  CalendarSchema,
  ChannelSchema,
  ColorsSchema,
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
  FreeBusyRequestItemSchema,
  FreeBusyResponseSchema,
  SettingSchema,
  SettingsSchema,
} from './components'

export const contract = {
  postCalendars: oc
    .route({
      method: 'POST',
      path: '/calendars',
      tags: ['calendars'],
      description: 'Creates a secondary calendar.',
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
        conferenceProperties: v.optional(ConferencePropertiesSchema),
        description: v.optional(
          v.pipe(v.string(), v.description('Description of the calendar. Optional.')),
        ),
        etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifier of the calendar. To retrieve IDs call the calendarList.list() method.',
            ),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'calendar#calendar'),
            v.description('Type of the resource ("calendar#calendar").'),
          ),
        ),
        location: v.optional(
          v.pipe(
            v.string(),
            v.description('Geographic location of the calendar as free-form text. Optional.'),
          ),
        ),
        summary: v.optional(v.pipe(v.string(), v.description('Title of the calendar.'))),
        timeZone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The time zone of the calendar. (Formatted as an IANA Time Zone Database name, e.g. "Europe/Zurich".) Optional.',
            ),
          ),
        ),
      }),
    )
    .output(CalendarSchema),
  getCalendarsCalendarId: oc
    .route({
      method: 'GET',
      path: '/calendars/{calendarId}',
      tags: ['calendars'],
      description: 'Returns metadata for a calendar.',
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
    .output(CalendarSchema),
  putCalendarsCalendarId: oc
    .route({
      method: 'PUT',
      path: '/calendars/{calendarId}',
      tags: ['calendars'],
      description: 'Updates metadata for a calendar.',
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
        conferenceProperties: v.optional(ConferencePropertiesSchema),
        description: v.optional(
          v.pipe(v.string(), v.description('Description of the calendar. Optional.')),
        ),
        etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifier of the calendar. To retrieve IDs call the calendarList.list() method.',
            ),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'calendar#calendar'),
            v.description('Type of the resource ("calendar#calendar").'),
          ),
        ),
        location: v.optional(
          v.pipe(
            v.string(),
            v.description('Geographic location of the calendar as free-form text. Optional.'),
          ),
        ),
        summary: v.optional(v.pipe(v.string(), v.description('Title of the calendar.'))),
        timeZone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The time zone of the calendar. (Formatted as an IANA Time Zone Database name, e.g. "Europe/Zurich".) Optional.',
            ),
          ),
        ),
      }),
    )
    .output(CalendarSchema),
  deleteCalendarsCalendarId: oc
    .route({
      method: 'DELETE',
      path: '/calendars/{calendarId}',
      tags: ['calendars'],
      description:
        'Deletes a secondary calendar. Use calendars.clear for clearing all events on primary calendars.',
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
    ),
  patchCalendarsCalendarId: oc
    .route({
      method: 'PATCH',
      path: '/calendars/{calendarId}',
      tags: ['calendars'],
      description: 'Updates metadata for a calendar. This method supports patch semantics.',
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
        conferenceProperties: v.optional(ConferencePropertiesSchema),
        description: v.optional(
          v.pipe(v.string(), v.description('Description of the calendar. Optional.')),
        ),
        etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifier of the calendar. To retrieve IDs call the calendarList.list() method.',
            ),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'calendar#calendar'),
            v.description('Type of the resource ("calendar#calendar").'),
          ),
        ),
        location: v.optional(
          v.pipe(
            v.string(),
            v.description('Geographic location of the calendar as free-form text. Optional.'),
          ),
        ),
        summary: v.optional(v.pipe(v.string(), v.description('Title of the calendar.'))),
        timeZone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The time zone of the calendar. (Formatted as an IANA Time Zone Database name, e.g. "Europe/Zurich".) Optional.',
            ),
          ),
        ),
      }),
    )
    .output(CalendarSchema),
  getCalendarsCalendarIdAcl: oc
    .route({
      method: 'GET',
      path: '/calendars/{calendarId}/acl',
      tags: ['acl'],
      description: 'Returns the rules in the access control list for the calendar.',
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
        showDeleted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        syncToken: v.optional(v.string()),
      }),
    )
    .output(AclSchema),
  postCalendarsCalendarIdAcl: oc
    .route({
      method: 'POST',
      path: '/calendars/{calendarId}/acl',
      tags: ['acl'],
      description: 'Creates an access control rule.',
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
        sendNotifications: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifier of the Access Control List (ACL) rule. See Sharing calendars.',
            ),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'calendar#aclRule'),
            v.description('Type of the resource ("calendar#aclRule").'),
          ),
        ),
        role: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The role assigned to the scope. Possible values are:  \n- "none" - Provides no access. \n- "freeBusyReader" - Provides read access to free/busy information. \n- "reader" - Provides read access to the calendar. Private events will appear to users with reader access, but event details will be hidden. \n- "writer" - Provides read and write access to the calendar. Private events will appear to users with writer access, and event details will be visible. \n- "owner" - Provides ownership of the calendar. This role has all of the permissions of the writer role with the additional ability to see and manipulate ACLs.',
            ),
          ),
        ),
        scope: v.optional(
          v.pipe(
            v.partial(
              v.object({
                type: v.pipe(
                  v.string(),
                  v.description(
                    'The type of the scope. Possible values are:  \n- "default" - The public scope. This is the default value. \n- "user" - Limits the scope to a single user. \n- "group" - Limits the scope to a group. \n- "domain" - Limits the scope to a domain.  Note: The permissions granted to the "default", or public, scope apply to any user, authenticated or not.',
                  ),
                ),
                value: v.pipe(
                  v.string(),
                  v.description(
                    'The email address of a user or group, or the name of a domain, depending on the scope type. Omitted for type "default".',
                  ),
                ),
              }),
            ),
            v.description('The extent to which calendar access is granted by this ACL rule.'),
          ),
        ),
      }),
    )
    .output(AclRuleSchema),
  postCalendarsCalendarIdAclWatch: oc
    .route({
      method: 'POST',
      path: '/calendars/{calendarId}/acl/watch',
      tags: ['acl'],
      description: 'Watch for changes to ACL resources.',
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
        showDeleted: v.optional(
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
    .output(ChannelSchema),
  getCalendarsCalendarIdAclRuleId: oc
    .route({
      method: 'GET',
      path: '/calendars/{calendarId}/acl/{ruleId}',
      tags: ['acl'],
      description: 'Returns an access control rule.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        calendarId: v.string(),
        ruleId: v.string(),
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
    .output(AclRuleSchema),
  putCalendarsCalendarIdAclRuleId: oc
    .route({
      method: 'PUT',
      path: '/calendars/{calendarId}/acl/{ruleId}',
      tags: ['acl'],
      description: 'Updates an access control rule.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        calendarId: v.string(),
        ruleId: v.string(),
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
        sendNotifications: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifier of the Access Control List (ACL) rule. See Sharing calendars.',
            ),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'calendar#aclRule'),
            v.description('Type of the resource ("calendar#aclRule").'),
          ),
        ),
        role: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The role assigned to the scope. Possible values are:  \n- "none" - Provides no access. \n- "freeBusyReader" - Provides read access to free/busy information. \n- "reader" - Provides read access to the calendar. Private events will appear to users with reader access, but event details will be hidden. \n- "writer" - Provides read and write access to the calendar. Private events will appear to users with writer access, and event details will be visible. \n- "owner" - Provides ownership of the calendar. This role has all of the permissions of the writer role with the additional ability to see and manipulate ACLs.',
            ),
          ),
        ),
        scope: v.optional(
          v.pipe(
            v.partial(
              v.object({
                type: v.pipe(
                  v.string(),
                  v.description(
                    'The type of the scope. Possible values are:  \n- "default" - The public scope. This is the default value. \n- "user" - Limits the scope to a single user. \n- "group" - Limits the scope to a group. \n- "domain" - Limits the scope to a domain.  Note: The permissions granted to the "default", or public, scope apply to any user, authenticated or not.',
                  ),
                ),
                value: v.pipe(
                  v.string(),
                  v.description(
                    'The email address of a user or group, or the name of a domain, depending on the scope type. Omitted for type "default".',
                  ),
                ),
              }),
            ),
            v.description('The extent to which calendar access is granted by this ACL rule.'),
          ),
        ),
      }),
    )
    .output(AclRuleSchema),
  deleteCalendarsCalendarIdAclRuleId: oc
    .route({
      method: 'DELETE',
      path: '/calendars/{calendarId}/acl/{ruleId}',
      tags: ['acl'],
      description: 'Deletes an access control rule.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        calendarId: v.string(),
        ruleId: v.string(),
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
    ),
  patchCalendarsCalendarIdAclRuleId: oc
    .route({
      method: 'PATCH',
      path: '/calendars/{calendarId}/acl/{ruleId}',
      tags: ['acl'],
      description: 'Updates an access control rule. This method supports patch semantics.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        calendarId: v.string(),
        ruleId: v.string(),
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
        sendNotifications: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifier of the Access Control List (ACL) rule. See Sharing calendars.',
            ),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'calendar#aclRule'),
            v.description('Type of the resource ("calendar#aclRule").'),
          ),
        ),
        role: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The role assigned to the scope. Possible values are:  \n- "none" - Provides no access. \n- "freeBusyReader" - Provides read access to free/busy information. \n- "reader" - Provides read access to the calendar. Private events will appear to users with reader access, but event details will be hidden. \n- "writer" - Provides read and write access to the calendar. Private events will appear to users with writer access, and event details will be visible. \n- "owner" - Provides ownership of the calendar. This role has all of the permissions of the writer role with the additional ability to see and manipulate ACLs.',
            ),
          ),
        ),
        scope: v.optional(
          v.pipe(
            v.partial(
              v.object({
                type: v.pipe(
                  v.string(),
                  v.description(
                    'The type of the scope. Possible values are:  \n- "default" - The public scope. This is the default value. \n- "user" - Limits the scope to a single user. \n- "group" - Limits the scope to a group. \n- "domain" - Limits the scope to a domain.  Note: The permissions granted to the "default", or public, scope apply to any user, authenticated or not.',
                  ),
                ),
                value: v.pipe(
                  v.string(),
                  v.description(
                    'The email address of a user or group, or the name of a domain, depending on the scope type. Omitted for type "default".',
                  ),
                ),
              }),
            ),
            v.description('The extent to which calendar access is granted by this ACL rule.'),
          ),
        ),
      }),
    )
    .output(AclRuleSchema),
  postCalendarsCalendarIdClear: oc
    .route({
      method: 'POST',
      path: '/calendars/{calendarId}/clear',
      tags: ['calendars'],
      description:
        'Clears a primary calendar. This operation deletes all events associated with the primary calendar of an account.',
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
    ),
  getCalendarsCalendarIdEvents: oc
    .route({
      method: 'GET',
      path: '/calendars/{calendarId}/events',
      tags: ['events'],
      description: 'Returns events on the specified calendar.',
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
        alwaysIncludeEmail: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        eventTypes: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['default', 'focusTime', 'outOfOffice', 'workingLocation'])),
          ),
        ),
        iCalUID: v.optional(v.string()),
        maxAttendees: v.optional(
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
        orderBy: v.optional(v.picklist(['startTime', 'updated'])),
        pageToken: v.optional(v.string()),
        privateExtendedProperty: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        q: v.optional(v.string()),
        sharedExtendedProperty: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        showDeleted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        showHiddenInvitations: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        singleEvents: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        syncToken: v.optional(v.string()),
        timeMax: v.optional(v.string()),
        timeMin: v.optional(v.string()),
        timeZone: v.optional(v.string()),
        updatedMin: v.optional(v.string()),
      }),
    )
    .output(EventsSchema),
  postCalendarsCalendarIdEvents: oc
    .route({
      method: 'POST',
      path: '/calendars/{calendarId}/events',
      tags: ['events'],
      description: 'Creates an event.',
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
        conferenceDataVersion: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(1),
          ),
        ),
        maxAttendees: v.optional(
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
        sendNotifications: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        sendUpdates: v.optional(v.picklist(['all', 'externalOnly', 'none'])),
        supportsAttachments: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        anyoneCanAddSelf: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'Whether anyone can invite themselves to the event (deprecated). Optional. The default is False.',
            ),
          ),
        ),
        attachments: v.optional(
          v.pipe(
            v.array(EventAttachmentSchema),
            v.description(
              'File attachments for the event.\nIn order to modify attachments the supportsAttachments request parameter should be set to true.\nThere can be at most 25 attachments per event,',
            ),
          ),
        ),
        attendees: v.optional(
          v.pipe(
            v.array(EventAttendeeSchema),
            v.description(
              'The attendees of the event. See the Events with attendees guide for more information on scheduling events with other calendar users. Service accounts need to use domain-wide delegation of authority to populate the attendee list.',
            ),
          ),
        ),
        attendeesOmitted: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              "Whether attendees may have been omitted from the event's representation. When retrieving an event, this may be due to a restriction specified by the maxAttendee query parameter. When updating an event, this can be used to only update the participant's response. Optional. The default is False.",
            ),
          ),
        ),
        colorId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The color of the event. This is an ID referring to an entry in the event section of the colors definition (see the  colors endpoint). Optional.',
            ),
          ),
        ),
        conferenceData: v.optional(ConferenceDataSchema),
        created: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Creation time of the event (as a RFC3339 timestamp). Read-only.'),
          ),
        ),
        creator: v.optional(
          v.pipe(
            v.object({
              displayName: v.optional(
                v.pipe(v.string(), v.description("The creator's name, if available.")),
              ),
              email: v.optional(
                v.pipe(v.string(), v.description("The creator's email address, if available.")),
              ),
              id: v.optional(
                v.pipe(v.string(), v.description("The creator's Profile ID, if available.")),
              ),
              self: v.pipe(
                v.optional(v.boolean(), false),
                v.description(
                  'Whether the creator corresponds to the calendar on which this copy of the event appears. Read-only. The default is False.',
                ),
              ),
            }),
            v.description('The creator of the event. Read-only.'),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Description of the event. Can contain HTML. Optional.'),
          ),
        ),
        end: v.optional(EventDateTimeSchema),
        endTimeUnspecified: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'Whether the end time is actually unspecified. An end time is still provided for compatibility reasons, even if this attribute is set to True. The default is False.',
            ),
          ),
        ),
        etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
        eventType: v.optional(
          v.pipe(
            v.optional(v.string(), 'default'),
            v.description(
              'Specific type of the event. This cannot be modified after the event is created. Possible values are:  \n- "default" - A regular event or not further specified. \n- "outOfOffice" - An out-of-office event. \n- "focusTime" - A focus-time event. \n- "workingLocation" - A working location event.  Currently, only "default " and "workingLocation" events can be created using the API. Extended support for other event types will be made available in later releases.',
            ),
          ),
        ),
        extendedProperties: v.optional(
          v.pipe(
            v.partial(
              v.object({
                private: v.pipe(
                  v.record(
                    v.string(),
                    v.pipe(
                      v.string(),
                      v.description(
                        'The name of the private property and the corresponding value.',
                      ),
                    ),
                  ),
                  v.description(
                    'Properties that are private to the copy of the event that appears on this calendar.',
                  ),
                ),
                shared: v.pipe(
                  v.record(
                    v.string(),
                    v.pipe(
                      v.string(),
                      v.description('The name of the shared property and the corresponding value.'),
                    ),
                  ),
                  v.description(
                    "Properties that are shared between copies of the event on other attendees' calendars.",
                  ),
                ),
              }),
            ),
            v.description('Extended properties of the event.'),
          ),
        ),
        focusTimeProperties: v.optional(EventFocusTimePropertiesSchema),
        gadget: v.optional(
          v.pipe(
            v.partial(
              v.object({
                display: v.pipe(
                  v.string(),
                  v.description(
                    'The gadget\'s display mode. Deprecated. Possible values are:  \n- "icon" - The gadget displays next to the event\'s title in the calendar view. \n- "chip" - The gadget displays when the event is clicked.',
                  ),
                ),
                height: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  v.description(
                    "The gadget's height in pixels. The height must be an integer greater than 0. Optional. Deprecated.",
                  ),
                ),
                iconLink: v.pipe(
                  v.string(),
                  v.description("The gadget's icon URL. The URL scheme must be HTTPS. Deprecated."),
                ),
                link: v.pipe(
                  v.string(),
                  v.description("The gadget's URL. The URL scheme must be HTTPS. Deprecated."),
                ),
                preferences: v.pipe(
                  v.record(
                    v.string(),
                    v.pipe(
                      v.string(),
                      v.description('The preference name and corresponding value.'),
                    ),
                  ),
                  v.description('Preferences.'),
                ),
                title: v.pipe(v.string(), v.description("The gadget's title. Deprecated.")),
                type: v.pipe(v.string(), v.description("The gadget's type. Deprecated.")),
                width: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  v.description(
                    "The gadget's width in pixels. The width must be an integer greater than 0. Optional. Deprecated.",
                  ),
                ),
              }),
            ),
            v.description(
              'A gadget that extends this event. Gadgets are deprecated; this structure is instead only used for returning birthday calendar metadata.',
            ),
          ),
        ),
        guestsCanInviteOthers: v.optional(
          v.pipe(
            v.optional(v.boolean(), true),
            v.description(
              'Whether attendees other than the organizer can invite others to the event. Optional. The default is True.',
            ),
          ),
        ),
        guestsCanModify: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'Whether attendees other than the organizer can modify the event. Optional. The default is False.',
            ),
          ),
        ),
        guestsCanSeeOtherGuests: v.optional(
          v.pipe(
            v.optional(v.boolean(), true),
            v.description(
              "Whether attendees other than the organizer can see who the event's attendees are. Optional. The default is True.",
            ),
          ),
        ),
        hangoutLink: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An absolute link to the Google Hangout associated with this event. Read-only.',
            ),
          ),
        ),
        htmlLink: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An absolute link to this event in the Google Calendar Web UI. Read-only.',
            ),
          ),
        ),
        iCalUID: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Event unique identifier as defined in RFC5545. It is used to uniquely identify events accross calendaring systems and must be supplied when importing events via the import method.\nNote that the iCalUID and the id are not identical and only one of them should be supplied at event creation time. One difference in their semantics is that in recurring events, all occurrences of one event have different ids while they all share the same iCalUIDs. To retrieve an event using its iCalUID, call the events.list method using the iCalUID parameter. To retrieve an event using its id, call the events.get method.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Opaque identifier of the event. When creating new single or recurring events, you can specify their IDs. Provided IDs must follow these rules:  \n- characters allowed in the ID are those used in base32hex encoding, i.e. lowercase letters a-v and digits 0-9, see section 3.1.2 in RFC2938 \n- the length of the ID must be between 5 and 1024 characters \n- the ID must be unique per calendar  Due to the globally distributed nature of the system, we cannot guarantee that ID collisions will be detected at event creation time. To minimize the risk of collisions we recommend using an established UUID algorithm such as one described in RFC4122.\nIf you do not specify an ID, it will be automatically generated by the server.\nNote that the icalUID and the id are not identical and only one of them should be supplied at event creation time. One difference in their semantics is that in recurring events, all occurrences of one event have different ids while they all share the same icalUIDs.',
            ),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'calendar#event'),
            v.description('Type of the resource ("calendar#event").'),
          ),
        ),
        location: v.optional(
          v.pipe(
            v.string(),
            v.description('Geographic location of the event as free-form text. Optional.'),
          ),
        ),
        locked: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'Whether this is a locked event copy where no changes can be made to the main event fields "summary", "description", "location", "start", "end" or "recurrence". The default is False. Read-Only.',
            ),
          ),
        ),
        organizer: v.optional(
          v.pipe(
            v.object({
              displayName: v.optional(
                v.pipe(v.string(), v.description("The organizer's name, if available.")),
              ),
              email: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    "The organizer's email address, if available. It must be a valid email address as per RFC5322.",
                  ),
                ),
              ),
              id: v.optional(
                v.pipe(v.string(), v.description("The organizer's Profile ID, if available.")),
              ),
              self: v.pipe(
                v.optional(v.boolean(), false),
                v.description(
                  'Whether the organizer corresponds to the calendar on which this copy of the event appears. Read-only. The default is False.',
                ),
              ),
            }),
            v.description(
              'The organizer of the event. If the organizer is also an attendee, this is indicated with a separate entry in attendees with the organizer field set to True. To change the organizer, use the move operation. Read-only, except when importing an event.',
            ),
          ),
        ),
        originalStartTime: v.optional(EventDateTimeSchema),
        outOfOfficeProperties: v.optional(EventOutOfOfficePropertiesSchema),
        privateCopy: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'If set to True, Event propagation is disabled. Note that it is not the same thing as Private event properties. Optional. Immutable. The default is False.',
            ),
          ),
        ),
        recurrence: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'List of RRULE, EXRULE, RDATE and EXDATE lines for a recurring event, as specified in RFC5545. Note that DTSTART and DTEND lines are not allowed in this field; event start and end times are specified in the start and end fields. This field is omitted for single events or instances of recurring events.',
            ),
          ),
        ),
        recurringEventId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'For an instance of a recurring event, this is the id of the recurring event to which this instance belongs. Immutable.',
            ),
          ),
        ),
        reminders: v.optional(
          v.pipe(
            v.partial(
              v.object({
                overrides: v.pipe(
                  v.array(EventReminderSchema),
                  v.description(
                    "If the event doesn't use the default reminders, this lists the reminders specific to the event, or, if not set, indicates that no reminders are set for this event. The maximum number of override reminders is 5.",
                  ),
                ),
                useDefault: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the default reminders of the calendar apply to the event.',
                  ),
                ),
              }),
            ),
            v.description("Information about the event's reminders for the authenticated user."),
          ),
        ),
        sequence: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Sequence number as per iCalendar.'),
          ),
        ),
        source: v.optional(
          v.pipe(
            v.partial(
              v.object({
                title: v.pipe(
                  v.string(),
                  v.description(
                    'Title of the source; for example a title of a web page or an email subject.',
                  ),
                ),
                url: v.pipe(
                  v.string(),
                  v.description(
                    'URL of the source pointing to a resource. The URL scheme must be HTTP or HTTPS.',
                  ),
                ),
              }),
            ),
            v.description(
              'Source from which the event was created. For example, a web page, an email message or any document identifiable by an URL with HTTP or HTTPS scheme. Can only be seen or modified by the creator of the event.',
            ),
          ),
        ),
        start: v.optional(EventDateTimeSchema),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Status of the event. Optional. Possible values are:  \n- "confirmed" - The event is confirmed. This is the default status. \n- "tentative" - The event is tentatively confirmed. \n- "cancelled" - The event is cancelled (deleted). The list method returns cancelled events only on incremental sync (when syncToken or updatedMin are specified) or if the showDeleted flag is set to true. The get method always returns them.\nA cancelled status represents two different states depending on the event type:  \n- Cancelled exceptions of an uncancelled recurring event indicate that this instance should no longer be presented to the user. Clients should store these events for the lifetime of the parent recurring event.\nCancelled exceptions are only guaranteed to have values for the id, recurringEventId and originalStartTime fields populated. The other fields might be empty.  \n- All other cancelled events represent deleted events. Clients should remove their locally synced copies. Such cancelled events will eventually disappear, so do not rely on them being available indefinitely.\nDeleted events are only guaranteed to have the id field populated.   On the organizer\'s calendar, cancelled events continue to expose event details (summary, location, etc.) so that they can be restored (undeleted). Similarly, the events to which the user was invited and that they manually removed continue to provide details. However, incremental sync requests with showDeleted set to false will not return these details.\nIf an event changes its organizer (for example via the move operation) and the original organizer is not on the attendee list, it will leave behind a cancelled event where only the id field is guaranteed to be populated.',
            ),
          ),
        ),
        summary: v.optional(v.pipe(v.string(), v.description('Title of the event.'))),
        transparency: v.optional(
          v.pipe(
            v.optional(v.string(), 'opaque'),
            v.description(
              'Whether the event blocks time on the calendar. Optional. Possible values are:  \n- "opaque" - Default value. The event does block time on the calendar. This is equivalent to setting Show me as to Busy in the Calendar UI. \n- "transparent" - The event does not block time on the calendar. This is equivalent to setting Show me as to Available in the Calendar UI.',
            ),
          ),
        ),
        updated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Last modification time of the event (as a RFC3339 timestamp). Read-only.',
            ),
          ),
        ),
        visibility: v.optional(
          v.pipe(
            v.optional(v.string(), 'default'),
            v.description(
              'Visibility of the event. Optional. Possible values are:  \n- "default" - Uses the default visibility for events on the calendar. This is the default value. \n- "public" - The event is public and event details are visible to all readers of the calendar. \n- "private" - The event is private and only event attendees may view event details. \n- "confidential" - The event is private. This value is provided for compatibility reasons.',
            ),
          ),
        ),
        workingLocationProperties: v.optional(EventWorkingLocationPropertiesSchema),
      }),
    )
    .output(EventSchema),
  postCalendarsCalendarIdEventsImport: oc
    .route({
      method: 'POST',
      path: '/calendars/{calendarId}/events/import',
      tags: ['events'],
      description:
        'Imports an event. This operation is used to add a private copy of an existing event to a calendar.',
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
        conferenceDataVersion: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(1),
          ),
        ),
        supportsAttachments: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        anyoneCanAddSelf: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'Whether anyone can invite themselves to the event (deprecated). Optional. The default is False.',
            ),
          ),
        ),
        attachments: v.optional(
          v.pipe(
            v.array(EventAttachmentSchema),
            v.description(
              'File attachments for the event.\nIn order to modify attachments the supportsAttachments request parameter should be set to true.\nThere can be at most 25 attachments per event,',
            ),
          ),
        ),
        attendees: v.optional(
          v.pipe(
            v.array(EventAttendeeSchema),
            v.description(
              'The attendees of the event. See the Events with attendees guide for more information on scheduling events with other calendar users. Service accounts need to use domain-wide delegation of authority to populate the attendee list.',
            ),
          ),
        ),
        attendeesOmitted: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              "Whether attendees may have been omitted from the event's representation. When retrieving an event, this may be due to a restriction specified by the maxAttendee query parameter. When updating an event, this can be used to only update the participant's response. Optional. The default is False.",
            ),
          ),
        ),
        colorId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The color of the event. This is an ID referring to an entry in the event section of the colors definition (see the  colors endpoint). Optional.',
            ),
          ),
        ),
        conferenceData: v.optional(ConferenceDataSchema),
        created: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Creation time of the event (as a RFC3339 timestamp). Read-only.'),
          ),
        ),
        creator: v.optional(
          v.pipe(
            v.object({
              displayName: v.optional(
                v.pipe(v.string(), v.description("The creator's name, if available.")),
              ),
              email: v.optional(
                v.pipe(v.string(), v.description("The creator's email address, if available.")),
              ),
              id: v.optional(
                v.pipe(v.string(), v.description("The creator's Profile ID, if available.")),
              ),
              self: v.pipe(
                v.optional(v.boolean(), false),
                v.description(
                  'Whether the creator corresponds to the calendar on which this copy of the event appears. Read-only. The default is False.',
                ),
              ),
            }),
            v.description('The creator of the event. Read-only.'),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Description of the event. Can contain HTML. Optional.'),
          ),
        ),
        end: v.optional(EventDateTimeSchema),
        endTimeUnspecified: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'Whether the end time is actually unspecified. An end time is still provided for compatibility reasons, even if this attribute is set to True. The default is False.',
            ),
          ),
        ),
        etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
        eventType: v.optional(
          v.pipe(
            v.optional(v.string(), 'default'),
            v.description(
              'Specific type of the event. This cannot be modified after the event is created. Possible values are:  \n- "default" - A regular event or not further specified. \n- "outOfOffice" - An out-of-office event. \n- "focusTime" - A focus-time event. \n- "workingLocation" - A working location event.  Currently, only "default " and "workingLocation" events can be created using the API. Extended support for other event types will be made available in later releases.',
            ),
          ),
        ),
        extendedProperties: v.optional(
          v.pipe(
            v.partial(
              v.object({
                private: v.pipe(
                  v.record(
                    v.string(),
                    v.pipe(
                      v.string(),
                      v.description(
                        'The name of the private property and the corresponding value.',
                      ),
                    ),
                  ),
                  v.description(
                    'Properties that are private to the copy of the event that appears on this calendar.',
                  ),
                ),
                shared: v.pipe(
                  v.record(
                    v.string(),
                    v.pipe(
                      v.string(),
                      v.description('The name of the shared property and the corresponding value.'),
                    ),
                  ),
                  v.description(
                    "Properties that are shared between copies of the event on other attendees' calendars.",
                  ),
                ),
              }),
            ),
            v.description('Extended properties of the event.'),
          ),
        ),
        focusTimeProperties: v.optional(EventFocusTimePropertiesSchema),
        gadget: v.optional(
          v.pipe(
            v.partial(
              v.object({
                display: v.pipe(
                  v.string(),
                  v.description(
                    'The gadget\'s display mode. Deprecated. Possible values are:  \n- "icon" - The gadget displays next to the event\'s title in the calendar view. \n- "chip" - The gadget displays when the event is clicked.',
                  ),
                ),
                height: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  v.description(
                    "The gadget's height in pixels. The height must be an integer greater than 0. Optional. Deprecated.",
                  ),
                ),
                iconLink: v.pipe(
                  v.string(),
                  v.description("The gadget's icon URL. The URL scheme must be HTTPS. Deprecated."),
                ),
                link: v.pipe(
                  v.string(),
                  v.description("The gadget's URL. The URL scheme must be HTTPS. Deprecated."),
                ),
                preferences: v.pipe(
                  v.record(
                    v.string(),
                    v.pipe(
                      v.string(),
                      v.description('The preference name and corresponding value.'),
                    ),
                  ),
                  v.description('Preferences.'),
                ),
                title: v.pipe(v.string(), v.description("The gadget's title. Deprecated.")),
                type: v.pipe(v.string(), v.description("The gadget's type. Deprecated.")),
                width: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  v.description(
                    "The gadget's width in pixels. The width must be an integer greater than 0. Optional. Deprecated.",
                  ),
                ),
              }),
            ),
            v.description(
              'A gadget that extends this event. Gadgets are deprecated; this structure is instead only used for returning birthday calendar metadata.',
            ),
          ),
        ),
        guestsCanInviteOthers: v.optional(
          v.pipe(
            v.optional(v.boolean(), true),
            v.description(
              'Whether attendees other than the organizer can invite others to the event. Optional. The default is True.',
            ),
          ),
        ),
        guestsCanModify: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'Whether attendees other than the organizer can modify the event. Optional. The default is False.',
            ),
          ),
        ),
        guestsCanSeeOtherGuests: v.optional(
          v.pipe(
            v.optional(v.boolean(), true),
            v.description(
              "Whether attendees other than the organizer can see who the event's attendees are. Optional. The default is True.",
            ),
          ),
        ),
        hangoutLink: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An absolute link to the Google Hangout associated with this event. Read-only.',
            ),
          ),
        ),
        htmlLink: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An absolute link to this event in the Google Calendar Web UI. Read-only.',
            ),
          ),
        ),
        iCalUID: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Event unique identifier as defined in RFC5545. It is used to uniquely identify events accross calendaring systems and must be supplied when importing events via the import method.\nNote that the iCalUID and the id are not identical and only one of them should be supplied at event creation time. One difference in their semantics is that in recurring events, all occurrences of one event have different ids while they all share the same iCalUIDs. To retrieve an event using its iCalUID, call the events.list method using the iCalUID parameter. To retrieve an event using its id, call the events.get method.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Opaque identifier of the event. When creating new single or recurring events, you can specify their IDs. Provided IDs must follow these rules:  \n- characters allowed in the ID are those used in base32hex encoding, i.e. lowercase letters a-v and digits 0-9, see section 3.1.2 in RFC2938 \n- the length of the ID must be between 5 and 1024 characters \n- the ID must be unique per calendar  Due to the globally distributed nature of the system, we cannot guarantee that ID collisions will be detected at event creation time. To minimize the risk of collisions we recommend using an established UUID algorithm such as one described in RFC4122.\nIf you do not specify an ID, it will be automatically generated by the server.\nNote that the icalUID and the id are not identical and only one of them should be supplied at event creation time. One difference in their semantics is that in recurring events, all occurrences of one event have different ids while they all share the same icalUIDs.',
            ),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'calendar#event'),
            v.description('Type of the resource ("calendar#event").'),
          ),
        ),
        location: v.optional(
          v.pipe(
            v.string(),
            v.description('Geographic location of the event as free-form text. Optional.'),
          ),
        ),
        locked: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'Whether this is a locked event copy where no changes can be made to the main event fields "summary", "description", "location", "start", "end" or "recurrence". The default is False. Read-Only.',
            ),
          ),
        ),
        organizer: v.optional(
          v.pipe(
            v.object({
              displayName: v.optional(
                v.pipe(v.string(), v.description("The organizer's name, if available.")),
              ),
              email: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    "The organizer's email address, if available. It must be a valid email address as per RFC5322.",
                  ),
                ),
              ),
              id: v.optional(
                v.pipe(v.string(), v.description("The organizer's Profile ID, if available.")),
              ),
              self: v.pipe(
                v.optional(v.boolean(), false),
                v.description(
                  'Whether the organizer corresponds to the calendar on which this copy of the event appears. Read-only. The default is False.',
                ),
              ),
            }),
            v.description(
              'The organizer of the event. If the organizer is also an attendee, this is indicated with a separate entry in attendees with the organizer field set to True. To change the organizer, use the move operation. Read-only, except when importing an event.',
            ),
          ),
        ),
        originalStartTime: v.optional(EventDateTimeSchema),
        outOfOfficeProperties: v.optional(EventOutOfOfficePropertiesSchema),
        privateCopy: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'If set to True, Event propagation is disabled. Note that it is not the same thing as Private event properties. Optional. Immutable. The default is False.',
            ),
          ),
        ),
        recurrence: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'List of RRULE, EXRULE, RDATE and EXDATE lines for a recurring event, as specified in RFC5545. Note that DTSTART and DTEND lines are not allowed in this field; event start and end times are specified in the start and end fields. This field is omitted for single events or instances of recurring events.',
            ),
          ),
        ),
        recurringEventId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'For an instance of a recurring event, this is the id of the recurring event to which this instance belongs. Immutable.',
            ),
          ),
        ),
        reminders: v.optional(
          v.pipe(
            v.partial(
              v.object({
                overrides: v.pipe(
                  v.array(EventReminderSchema),
                  v.description(
                    "If the event doesn't use the default reminders, this lists the reminders specific to the event, or, if not set, indicates that no reminders are set for this event. The maximum number of override reminders is 5.",
                  ),
                ),
                useDefault: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the default reminders of the calendar apply to the event.',
                  ),
                ),
              }),
            ),
            v.description("Information about the event's reminders for the authenticated user."),
          ),
        ),
        sequence: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Sequence number as per iCalendar.'),
          ),
        ),
        source: v.optional(
          v.pipe(
            v.partial(
              v.object({
                title: v.pipe(
                  v.string(),
                  v.description(
                    'Title of the source; for example a title of a web page or an email subject.',
                  ),
                ),
                url: v.pipe(
                  v.string(),
                  v.description(
                    'URL of the source pointing to a resource. The URL scheme must be HTTP or HTTPS.',
                  ),
                ),
              }),
            ),
            v.description(
              'Source from which the event was created. For example, a web page, an email message or any document identifiable by an URL with HTTP or HTTPS scheme. Can only be seen or modified by the creator of the event.',
            ),
          ),
        ),
        start: v.optional(EventDateTimeSchema),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Status of the event. Optional. Possible values are:  \n- "confirmed" - The event is confirmed. This is the default status. \n- "tentative" - The event is tentatively confirmed. \n- "cancelled" - The event is cancelled (deleted). The list method returns cancelled events only on incremental sync (when syncToken or updatedMin are specified) or if the showDeleted flag is set to true. The get method always returns them.\nA cancelled status represents two different states depending on the event type:  \n- Cancelled exceptions of an uncancelled recurring event indicate that this instance should no longer be presented to the user. Clients should store these events for the lifetime of the parent recurring event.\nCancelled exceptions are only guaranteed to have values for the id, recurringEventId and originalStartTime fields populated. The other fields might be empty.  \n- All other cancelled events represent deleted events. Clients should remove their locally synced copies. Such cancelled events will eventually disappear, so do not rely on them being available indefinitely.\nDeleted events are only guaranteed to have the id field populated.   On the organizer\'s calendar, cancelled events continue to expose event details (summary, location, etc.) so that they can be restored (undeleted). Similarly, the events to which the user was invited and that they manually removed continue to provide details. However, incremental sync requests with showDeleted set to false will not return these details.\nIf an event changes its organizer (for example via the move operation) and the original organizer is not on the attendee list, it will leave behind a cancelled event where only the id field is guaranteed to be populated.',
            ),
          ),
        ),
        summary: v.optional(v.pipe(v.string(), v.description('Title of the event.'))),
        transparency: v.optional(
          v.pipe(
            v.optional(v.string(), 'opaque'),
            v.description(
              'Whether the event blocks time on the calendar. Optional. Possible values are:  \n- "opaque" - Default value. The event does block time on the calendar. This is equivalent to setting Show me as to Busy in the Calendar UI. \n- "transparent" - The event does not block time on the calendar. This is equivalent to setting Show me as to Available in the Calendar UI.',
            ),
          ),
        ),
        updated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Last modification time of the event (as a RFC3339 timestamp). Read-only.',
            ),
          ),
        ),
        visibility: v.optional(
          v.pipe(
            v.optional(v.string(), 'default'),
            v.description(
              'Visibility of the event. Optional. Possible values are:  \n- "default" - Uses the default visibility for events on the calendar. This is the default value. \n- "public" - The event is public and event details are visible to all readers of the calendar. \n- "private" - The event is private and only event attendees may view event details. \n- "confidential" - The event is private. This value is provided for compatibility reasons.',
            ),
          ),
        ),
        workingLocationProperties: v.optional(EventWorkingLocationPropertiesSchema),
      }),
    )
    .output(EventSchema),
  postCalendarsCalendarIdEventsQuickAdd: oc
    .route({
      method: 'POST',
      path: '/calendars/{calendarId}/events/quickAdd',
      tags: ['events'],
      description: 'Creates an event based on a simple text string.',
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
        text: v.string(),
        sendNotifications: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        sendUpdates: v.optional(v.picklist(['all', 'externalOnly', 'none'])),
      }),
    )
    .output(EventSchema),
  postCalendarsCalendarIdEventsWatch: oc
    .route({
      method: 'POST',
      path: '/calendars/{calendarId}/events/watch',
      tags: ['events'],
      description: 'Watch for changes to Events resources.',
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
        alwaysIncludeEmail: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        eventTypes: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['default', 'focusTime', 'outOfOffice', 'workingLocation'])),
          ),
        ),
        iCalUID: v.optional(v.string()),
        maxAttendees: v.optional(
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
        orderBy: v.optional(v.picklist(['startTime', 'updated'])),
        pageToken: v.optional(v.string()),
        privateExtendedProperty: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        q: v.optional(v.string()),
        sharedExtendedProperty: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        showDeleted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        showHiddenInvitations: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        singleEvents: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        syncToken: v.optional(v.string()),
        timeMax: v.optional(v.string()),
        timeMin: v.optional(v.string()),
        timeZone: v.optional(v.string()),
        updatedMin: v.optional(v.string()),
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
    .output(ChannelSchema),
  getCalendarsCalendarIdEventsEventId: oc
    .route({
      method: 'GET',
      path: '/calendars/{calendarId}/events/{eventId}',
      tags: ['events'],
      description:
        'Returns an event based on its Google Calendar ID. To retrieve an event using its iCalendar ID, call the events.list method using the iCalUID parameter.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        calendarId: v.string(),
        eventId: v.string(),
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
        alwaysIncludeEmail: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        maxAttendees: v.optional(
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
        timeZone: v.optional(v.string()),
      }),
    )
    .output(EventSchema),
  putCalendarsCalendarIdEventsEventId: oc
    .route({
      method: 'PUT',
      path: '/calendars/{calendarId}/events/{eventId}',
      tags: ['events'],
      description: 'Updates an event.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        calendarId: v.string(),
        eventId: v.string(),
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
        alwaysIncludeEmail: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        conferenceDataVersion: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(1),
          ),
        ),
        maxAttendees: v.optional(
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
        sendNotifications: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        sendUpdates: v.optional(v.picklist(['all', 'externalOnly', 'none'])),
        supportsAttachments: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        anyoneCanAddSelf: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'Whether anyone can invite themselves to the event (deprecated). Optional. The default is False.',
            ),
          ),
        ),
        attachments: v.optional(
          v.pipe(
            v.array(EventAttachmentSchema),
            v.description(
              'File attachments for the event.\nIn order to modify attachments the supportsAttachments request parameter should be set to true.\nThere can be at most 25 attachments per event,',
            ),
          ),
        ),
        attendees: v.optional(
          v.pipe(
            v.array(EventAttendeeSchema),
            v.description(
              'The attendees of the event. See the Events with attendees guide for more information on scheduling events with other calendar users. Service accounts need to use domain-wide delegation of authority to populate the attendee list.',
            ),
          ),
        ),
        attendeesOmitted: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              "Whether attendees may have been omitted from the event's representation. When retrieving an event, this may be due to a restriction specified by the maxAttendee query parameter. When updating an event, this can be used to only update the participant's response. Optional. The default is False.",
            ),
          ),
        ),
        colorId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The color of the event. This is an ID referring to an entry in the event section of the colors definition (see the  colors endpoint). Optional.',
            ),
          ),
        ),
        conferenceData: v.optional(ConferenceDataSchema),
        created: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Creation time of the event (as a RFC3339 timestamp). Read-only.'),
          ),
        ),
        creator: v.optional(
          v.pipe(
            v.object({
              displayName: v.optional(
                v.pipe(v.string(), v.description("The creator's name, if available.")),
              ),
              email: v.optional(
                v.pipe(v.string(), v.description("The creator's email address, if available.")),
              ),
              id: v.optional(
                v.pipe(v.string(), v.description("The creator's Profile ID, if available.")),
              ),
              self: v.pipe(
                v.optional(v.boolean(), false),
                v.description(
                  'Whether the creator corresponds to the calendar on which this copy of the event appears. Read-only. The default is False.',
                ),
              ),
            }),
            v.description('The creator of the event. Read-only.'),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Description of the event. Can contain HTML. Optional.'),
          ),
        ),
        end: v.optional(EventDateTimeSchema),
        endTimeUnspecified: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'Whether the end time is actually unspecified. An end time is still provided for compatibility reasons, even if this attribute is set to True. The default is False.',
            ),
          ),
        ),
        etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
        eventType: v.optional(
          v.pipe(
            v.optional(v.string(), 'default'),
            v.description(
              'Specific type of the event. This cannot be modified after the event is created. Possible values are:  \n- "default" - A regular event or not further specified. \n- "outOfOffice" - An out-of-office event. \n- "focusTime" - A focus-time event. \n- "workingLocation" - A working location event.  Currently, only "default " and "workingLocation" events can be created using the API. Extended support for other event types will be made available in later releases.',
            ),
          ),
        ),
        extendedProperties: v.optional(
          v.pipe(
            v.partial(
              v.object({
                private: v.pipe(
                  v.record(
                    v.string(),
                    v.pipe(
                      v.string(),
                      v.description(
                        'The name of the private property and the corresponding value.',
                      ),
                    ),
                  ),
                  v.description(
                    'Properties that are private to the copy of the event that appears on this calendar.',
                  ),
                ),
                shared: v.pipe(
                  v.record(
                    v.string(),
                    v.pipe(
                      v.string(),
                      v.description('The name of the shared property and the corresponding value.'),
                    ),
                  ),
                  v.description(
                    "Properties that are shared between copies of the event on other attendees' calendars.",
                  ),
                ),
              }),
            ),
            v.description('Extended properties of the event.'),
          ),
        ),
        focusTimeProperties: v.optional(EventFocusTimePropertiesSchema),
        gadget: v.optional(
          v.pipe(
            v.partial(
              v.object({
                display: v.pipe(
                  v.string(),
                  v.description(
                    'The gadget\'s display mode. Deprecated. Possible values are:  \n- "icon" - The gadget displays next to the event\'s title in the calendar view. \n- "chip" - The gadget displays when the event is clicked.',
                  ),
                ),
                height: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  v.description(
                    "The gadget's height in pixels. The height must be an integer greater than 0. Optional. Deprecated.",
                  ),
                ),
                iconLink: v.pipe(
                  v.string(),
                  v.description("The gadget's icon URL. The URL scheme must be HTTPS. Deprecated."),
                ),
                link: v.pipe(
                  v.string(),
                  v.description("The gadget's URL. The URL scheme must be HTTPS. Deprecated."),
                ),
                preferences: v.pipe(
                  v.record(
                    v.string(),
                    v.pipe(
                      v.string(),
                      v.description('The preference name and corresponding value.'),
                    ),
                  ),
                  v.description('Preferences.'),
                ),
                title: v.pipe(v.string(), v.description("The gadget's title. Deprecated.")),
                type: v.pipe(v.string(), v.description("The gadget's type. Deprecated.")),
                width: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  v.description(
                    "The gadget's width in pixels. The width must be an integer greater than 0. Optional. Deprecated.",
                  ),
                ),
              }),
            ),
            v.description(
              'A gadget that extends this event. Gadgets are deprecated; this structure is instead only used for returning birthday calendar metadata.',
            ),
          ),
        ),
        guestsCanInviteOthers: v.optional(
          v.pipe(
            v.optional(v.boolean(), true),
            v.description(
              'Whether attendees other than the organizer can invite others to the event. Optional. The default is True.',
            ),
          ),
        ),
        guestsCanModify: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'Whether attendees other than the organizer can modify the event. Optional. The default is False.',
            ),
          ),
        ),
        guestsCanSeeOtherGuests: v.optional(
          v.pipe(
            v.optional(v.boolean(), true),
            v.description(
              "Whether attendees other than the organizer can see who the event's attendees are. Optional. The default is True.",
            ),
          ),
        ),
        hangoutLink: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An absolute link to the Google Hangout associated with this event. Read-only.',
            ),
          ),
        ),
        htmlLink: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An absolute link to this event in the Google Calendar Web UI. Read-only.',
            ),
          ),
        ),
        iCalUID: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Event unique identifier as defined in RFC5545. It is used to uniquely identify events accross calendaring systems and must be supplied when importing events via the import method.\nNote that the iCalUID and the id are not identical and only one of them should be supplied at event creation time. One difference in their semantics is that in recurring events, all occurrences of one event have different ids while they all share the same iCalUIDs. To retrieve an event using its iCalUID, call the events.list method using the iCalUID parameter. To retrieve an event using its id, call the events.get method.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Opaque identifier of the event. When creating new single or recurring events, you can specify their IDs. Provided IDs must follow these rules:  \n- characters allowed in the ID are those used in base32hex encoding, i.e. lowercase letters a-v and digits 0-9, see section 3.1.2 in RFC2938 \n- the length of the ID must be between 5 and 1024 characters \n- the ID must be unique per calendar  Due to the globally distributed nature of the system, we cannot guarantee that ID collisions will be detected at event creation time. To minimize the risk of collisions we recommend using an established UUID algorithm such as one described in RFC4122.\nIf you do not specify an ID, it will be automatically generated by the server.\nNote that the icalUID and the id are not identical and only one of them should be supplied at event creation time. One difference in their semantics is that in recurring events, all occurrences of one event have different ids while they all share the same icalUIDs.',
            ),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'calendar#event'),
            v.description('Type of the resource ("calendar#event").'),
          ),
        ),
        location: v.optional(
          v.pipe(
            v.string(),
            v.description('Geographic location of the event as free-form text. Optional.'),
          ),
        ),
        locked: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'Whether this is a locked event copy where no changes can be made to the main event fields "summary", "description", "location", "start", "end" or "recurrence". The default is False. Read-Only.',
            ),
          ),
        ),
        organizer: v.optional(
          v.pipe(
            v.object({
              displayName: v.optional(
                v.pipe(v.string(), v.description("The organizer's name, if available.")),
              ),
              email: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    "The organizer's email address, if available. It must be a valid email address as per RFC5322.",
                  ),
                ),
              ),
              id: v.optional(
                v.pipe(v.string(), v.description("The organizer's Profile ID, if available.")),
              ),
              self: v.pipe(
                v.optional(v.boolean(), false),
                v.description(
                  'Whether the organizer corresponds to the calendar on which this copy of the event appears. Read-only. The default is False.',
                ),
              ),
            }),
            v.description(
              'The organizer of the event. If the organizer is also an attendee, this is indicated with a separate entry in attendees with the organizer field set to True. To change the organizer, use the move operation. Read-only, except when importing an event.',
            ),
          ),
        ),
        originalStartTime: v.optional(EventDateTimeSchema),
        outOfOfficeProperties: v.optional(EventOutOfOfficePropertiesSchema),
        privateCopy: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'If set to True, Event propagation is disabled. Note that it is not the same thing as Private event properties. Optional. Immutable. The default is False.',
            ),
          ),
        ),
        recurrence: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'List of RRULE, EXRULE, RDATE and EXDATE lines for a recurring event, as specified in RFC5545. Note that DTSTART and DTEND lines are not allowed in this field; event start and end times are specified in the start and end fields. This field is omitted for single events or instances of recurring events.',
            ),
          ),
        ),
        recurringEventId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'For an instance of a recurring event, this is the id of the recurring event to which this instance belongs. Immutable.',
            ),
          ),
        ),
        reminders: v.optional(
          v.pipe(
            v.partial(
              v.object({
                overrides: v.pipe(
                  v.array(EventReminderSchema),
                  v.description(
                    "If the event doesn't use the default reminders, this lists the reminders specific to the event, or, if not set, indicates that no reminders are set for this event. The maximum number of override reminders is 5.",
                  ),
                ),
                useDefault: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the default reminders of the calendar apply to the event.',
                  ),
                ),
              }),
            ),
            v.description("Information about the event's reminders for the authenticated user."),
          ),
        ),
        sequence: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Sequence number as per iCalendar.'),
          ),
        ),
        source: v.optional(
          v.pipe(
            v.partial(
              v.object({
                title: v.pipe(
                  v.string(),
                  v.description(
                    'Title of the source; for example a title of a web page or an email subject.',
                  ),
                ),
                url: v.pipe(
                  v.string(),
                  v.description(
                    'URL of the source pointing to a resource. The URL scheme must be HTTP or HTTPS.',
                  ),
                ),
              }),
            ),
            v.description(
              'Source from which the event was created. For example, a web page, an email message or any document identifiable by an URL with HTTP or HTTPS scheme. Can only be seen or modified by the creator of the event.',
            ),
          ),
        ),
        start: v.optional(EventDateTimeSchema),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Status of the event. Optional. Possible values are:  \n- "confirmed" - The event is confirmed. This is the default status. \n- "tentative" - The event is tentatively confirmed. \n- "cancelled" - The event is cancelled (deleted). The list method returns cancelled events only on incremental sync (when syncToken or updatedMin are specified) or if the showDeleted flag is set to true. The get method always returns them.\nA cancelled status represents two different states depending on the event type:  \n- Cancelled exceptions of an uncancelled recurring event indicate that this instance should no longer be presented to the user. Clients should store these events for the lifetime of the parent recurring event.\nCancelled exceptions are only guaranteed to have values for the id, recurringEventId and originalStartTime fields populated. The other fields might be empty.  \n- All other cancelled events represent deleted events. Clients should remove their locally synced copies. Such cancelled events will eventually disappear, so do not rely on them being available indefinitely.\nDeleted events are only guaranteed to have the id field populated.   On the organizer\'s calendar, cancelled events continue to expose event details (summary, location, etc.) so that they can be restored (undeleted). Similarly, the events to which the user was invited and that they manually removed continue to provide details. However, incremental sync requests with showDeleted set to false will not return these details.\nIf an event changes its organizer (for example via the move operation) and the original organizer is not on the attendee list, it will leave behind a cancelled event where only the id field is guaranteed to be populated.',
            ),
          ),
        ),
        summary: v.optional(v.pipe(v.string(), v.description('Title of the event.'))),
        transparency: v.optional(
          v.pipe(
            v.optional(v.string(), 'opaque'),
            v.description(
              'Whether the event blocks time on the calendar. Optional. Possible values are:  \n- "opaque" - Default value. The event does block time on the calendar. This is equivalent to setting Show me as to Busy in the Calendar UI. \n- "transparent" - The event does not block time on the calendar. This is equivalent to setting Show me as to Available in the Calendar UI.',
            ),
          ),
        ),
        updated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Last modification time of the event (as a RFC3339 timestamp). Read-only.',
            ),
          ),
        ),
        visibility: v.optional(
          v.pipe(
            v.optional(v.string(), 'default'),
            v.description(
              'Visibility of the event. Optional. Possible values are:  \n- "default" - Uses the default visibility for events on the calendar. This is the default value. \n- "public" - The event is public and event details are visible to all readers of the calendar. \n- "private" - The event is private and only event attendees may view event details. \n- "confidential" - The event is private. This value is provided for compatibility reasons.',
            ),
          ),
        ),
        workingLocationProperties: v.optional(EventWorkingLocationPropertiesSchema),
      }),
    )
    .output(EventSchema),
  deleteCalendarsCalendarIdEventsEventId: oc
    .route({
      method: 'DELETE',
      path: '/calendars/{calendarId}/events/{eventId}',
      tags: ['events'],
      description: 'Deletes an event.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        calendarId: v.string(),
        eventId: v.string(),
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
        sendNotifications: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        sendUpdates: v.optional(v.picklist(['all', 'externalOnly', 'none'])),
      }),
    ),
  patchCalendarsCalendarIdEventsEventId: oc
    .route({
      method: 'PATCH',
      path: '/calendars/{calendarId}/events/{eventId}',
      tags: ['events'],
      description: 'Updates an event. This method supports patch semantics.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        calendarId: v.string(),
        eventId: v.string(),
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
        alwaysIncludeEmail: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        conferenceDataVersion: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(1),
          ),
        ),
        maxAttendees: v.optional(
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
        sendNotifications: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        sendUpdates: v.optional(v.picklist(['all', 'externalOnly', 'none'])),
        supportsAttachments: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        anyoneCanAddSelf: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'Whether anyone can invite themselves to the event (deprecated). Optional. The default is False.',
            ),
          ),
        ),
        attachments: v.optional(
          v.pipe(
            v.array(EventAttachmentSchema),
            v.description(
              'File attachments for the event.\nIn order to modify attachments the supportsAttachments request parameter should be set to true.\nThere can be at most 25 attachments per event,',
            ),
          ),
        ),
        attendees: v.optional(
          v.pipe(
            v.array(EventAttendeeSchema),
            v.description(
              'The attendees of the event. See the Events with attendees guide for more information on scheduling events with other calendar users. Service accounts need to use domain-wide delegation of authority to populate the attendee list.',
            ),
          ),
        ),
        attendeesOmitted: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              "Whether attendees may have been omitted from the event's representation. When retrieving an event, this may be due to a restriction specified by the maxAttendee query parameter. When updating an event, this can be used to only update the participant's response. Optional. The default is False.",
            ),
          ),
        ),
        colorId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The color of the event. This is an ID referring to an entry in the event section of the colors definition (see the  colors endpoint). Optional.',
            ),
          ),
        ),
        conferenceData: v.optional(ConferenceDataSchema),
        created: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Creation time of the event (as a RFC3339 timestamp). Read-only.'),
          ),
        ),
        creator: v.optional(
          v.pipe(
            v.object({
              displayName: v.optional(
                v.pipe(v.string(), v.description("The creator's name, if available.")),
              ),
              email: v.optional(
                v.pipe(v.string(), v.description("The creator's email address, if available.")),
              ),
              id: v.optional(
                v.pipe(v.string(), v.description("The creator's Profile ID, if available.")),
              ),
              self: v.pipe(
                v.optional(v.boolean(), false),
                v.description(
                  'Whether the creator corresponds to the calendar on which this copy of the event appears. Read-only. The default is False.',
                ),
              ),
            }),
            v.description('The creator of the event. Read-only.'),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Description of the event. Can contain HTML. Optional.'),
          ),
        ),
        end: v.optional(EventDateTimeSchema),
        endTimeUnspecified: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'Whether the end time is actually unspecified. An end time is still provided for compatibility reasons, even if this attribute is set to True. The default is False.',
            ),
          ),
        ),
        etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
        eventType: v.optional(
          v.pipe(
            v.optional(v.string(), 'default'),
            v.description(
              'Specific type of the event. This cannot be modified after the event is created. Possible values are:  \n- "default" - A regular event or not further specified. \n- "outOfOffice" - An out-of-office event. \n- "focusTime" - A focus-time event. \n- "workingLocation" - A working location event.  Currently, only "default " and "workingLocation" events can be created using the API. Extended support for other event types will be made available in later releases.',
            ),
          ),
        ),
        extendedProperties: v.optional(
          v.pipe(
            v.partial(
              v.object({
                private: v.pipe(
                  v.record(
                    v.string(),
                    v.pipe(
                      v.string(),
                      v.description(
                        'The name of the private property and the corresponding value.',
                      ),
                    ),
                  ),
                  v.description(
                    'Properties that are private to the copy of the event that appears on this calendar.',
                  ),
                ),
                shared: v.pipe(
                  v.record(
                    v.string(),
                    v.pipe(
                      v.string(),
                      v.description('The name of the shared property and the corresponding value.'),
                    ),
                  ),
                  v.description(
                    "Properties that are shared between copies of the event on other attendees' calendars.",
                  ),
                ),
              }),
            ),
            v.description('Extended properties of the event.'),
          ),
        ),
        focusTimeProperties: v.optional(EventFocusTimePropertiesSchema),
        gadget: v.optional(
          v.pipe(
            v.partial(
              v.object({
                display: v.pipe(
                  v.string(),
                  v.description(
                    'The gadget\'s display mode. Deprecated. Possible values are:  \n- "icon" - The gadget displays next to the event\'s title in the calendar view. \n- "chip" - The gadget displays when the event is clicked.',
                  ),
                ),
                height: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  v.description(
                    "The gadget's height in pixels. The height must be an integer greater than 0. Optional. Deprecated.",
                  ),
                ),
                iconLink: v.pipe(
                  v.string(),
                  v.description("The gadget's icon URL. The URL scheme must be HTTPS. Deprecated."),
                ),
                link: v.pipe(
                  v.string(),
                  v.description("The gadget's URL. The URL scheme must be HTTPS. Deprecated."),
                ),
                preferences: v.pipe(
                  v.record(
                    v.string(),
                    v.pipe(
                      v.string(),
                      v.description('The preference name and corresponding value.'),
                    ),
                  ),
                  v.description('Preferences.'),
                ),
                title: v.pipe(v.string(), v.description("The gadget's title. Deprecated.")),
                type: v.pipe(v.string(), v.description("The gadget's type. Deprecated.")),
                width: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  v.description(
                    "The gadget's width in pixels. The width must be an integer greater than 0. Optional. Deprecated.",
                  ),
                ),
              }),
            ),
            v.description(
              'A gadget that extends this event. Gadgets are deprecated; this structure is instead only used for returning birthday calendar metadata.',
            ),
          ),
        ),
        guestsCanInviteOthers: v.optional(
          v.pipe(
            v.optional(v.boolean(), true),
            v.description(
              'Whether attendees other than the organizer can invite others to the event. Optional. The default is True.',
            ),
          ),
        ),
        guestsCanModify: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'Whether attendees other than the organizer can modify the event. Optional. The default is False.',
            ),
          ),
        ),
        guestsCanSeeOtherGuests: v.optional(
          v.pipe(
            v.optional(v.boolean(), true),
            v.description(
              "Whether attendees other than the organizer can see who the event's attendees are. Optional. The default is True.",
            ),
          ),
        ),
        hangoutLink: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An absolute link to the Google Hangout associated with this event. Read-only.',
            ),
          ),
        ),
        htmlLink: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An absolute link to this event in the Google Calendar Web UI. Read-only.',
            ),
          ),
        ),
        iCalUID: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Event unique identifier as defined in RFC5545. It is used to uniquely identify events accross calendaring systems and must be supplied when importing events via the import method.\nNote that the iCalUID and the id are not identical and only one of them should be supplied at event creation time. One difference in their semantics is that in recurring events, all occurrences of one event have different ids while they all share the same iCalUIDs. To retrieve an event using its iCalUID, call the events.list method using the iCalUID parameter. To retrieve an event using its id, call the events.get method.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Opaque identifier of the event. When creating new single or recurring events, you can specify their IDs. Provided IDs must follow these rules:  \n- characters allowed in the ID are those used in base32hex encoding, i.e. lowercase letters a-v and digits 0-9, see section 3.1.2 in RFC2938 \n- the length of the ID must be between 5 and 1024 characters \n- the ID must be unique per calendar  Due to the globally distributed nature of the system, we cannot guarantee that ID collisions will be detected at event creation time. To minimize the risk of collisions we recommend using an established UUID algorithm such as one described in RFC4122.\nIf you do not specify an ID, it will be automatically generated by the server.\nNote that the icalUID and the id are not identical and only one of them should be supplied at event creation time. One difference in their semantics is that in recurring events, all occurrences of one event have different ids while they all share the same icalUIDs.',
            ),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'calendar#event'),
            v.description('Type of the resource ("calendar#event").'),
          ),
        ),
        location: v.optional(
          v.pipe(
            v.string(),
            v.description('Geographic location of the event as free-form text. Optional.'),
          ),
        ),
        locked: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'Whether this is a locked event copy where no changes can be made to the main event fields "summary", "description", "location", "start", "end" or "recurrence". The default is False. Read-Only.',
            ),
          ),
        ),
        organizer: v.optional(
          v.pipe(
            v.object({
              displayName: v.optional(
                v.pipe(v.string(), v.description("The organizer's name, if available.")),
              ),
              email: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    "The organizer's email address, if available. It must be a valid email address as per RFC5322.",
                  ),
                ),
              ),
              id: v.optional(
                v.pipe(v.string(), v.description("The organizer's Profile ID, if available.")),
              ),
              self: v.pipe(
                v.optional(v.boolean(), false),
                v.description(
                  'Whether the organizer corresponds to the calendar on which this copy of the event appears. Read-only. The default is False.',
                ),
              ),
            }),
            v.description(
              'The organizer of the event. If the organizer is also an attendee, this is indicated with a separate entry in attendees with the organizer field set to True. To change the organizer, use the move operation. Read-only, except when importing an event.',
            ),
          ),
        ),
        originalStartTime: v.optional(EventDateTimeSchema),
        outOfOfficeProperties: v.optional(EventOutOfOfficePropertiesSchema),
        privateCopy: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'If set to True, Event propagation is disabled. Note that it is not the same thing as Private event properties. Optional. Immutable. The default is False.',
            ),
          ),
        ),
        recurrence: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'List of RRULE, EXRULE, RDATE and EXDATE lines for a recurring event, as specified in RFC5545. Note that DTSTART and DTEND lines are not allowed in this field; event start and end times are specified in the start and end fields. This field is omitted for single events or instances of recurring events.',
            ),
          ),
        ),
        recurringEventId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'For an instance of a recurring event, this is the id of the recurring event to which this instance belongs. Immutable.',
            ),
          ),
        ),
        reminders: v.optional(
          v.pipe(
            v.partial(
              v.object({
                overrides: v.pipe(
                  v.array(EventReminderSchema),
                  v.description(
                    "If the event doesn't use the default reminders, this lists the reminders specific to the event, or, if not set, indicates that no reminders are set for this event. The maximum number of override reminders is 5.",
                  ),
                ),
                useDefault: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the default reminders of the calendar apply to the event.',
                  ),
                ),
              }),
            ),
            v.description("Information about the event's reminders for the authenticated user."),
          ),
        ),
        sequence: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Sequence number as per iCalendar.'),
          ),
        ),
        source: v.optional(
          v.pipe(
            v.partial(
              v.object({
                title: v.pipe(
                  v.string(),
                  v.description(
                    'Title of the source; for example a title of a web page or an email subject.',
                  ),
                ),
                url: v.pipe(
                  v.string(),
                  v.description(
                    'URL of the source pointing to a resource. The URL scheme must be HTTP or HTTPS.',
                  ),
                ),
              }),
            ),
            v.description(
              'Source from which the event was created. For example, a web page, an email message or any document identifiable by an URL with HTTP or HTTPS scheme. Can only be seen or modified by the creator of the event.',
            ),
          ),
        ),
        start: v.optional(EventDateTimeSchema),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Status of the event. Optional. Possible values are:  \n- "confirmed" - The event is confirmed. This is the default status. \n- "tentative" - The event is tentatively confirmed. \n- "cancelled" - The event is cancelled (deleted). The list method returns cancelled events only on incremental sync (when syncToken or updatedMin are specified) or if the showDeleted flag is set to true. The get method always returns them.\nA cancelled status represents two different states depending on the event type:  \n- Cancelled exceptions of an uncancelled recurring event indicate that this instance should no longer be presented to the user. Clients should store these events for the lifetime of the parent recurring event.\nCancelled exceptions are only guaranteed to have values for the id, recurringEventId and originalStartTime fields populated. The other fields might be empty.  \n- All other cancelled events represent deleted events. Clients should remove their locally synced copies. Such cancelled events will eventually disappear, so do not rely on them being available indefinitely.\nDeleted events are only guaranteed to have the id field populated.   On the organizer\'s calendar, cancelled events continue to expose event details (summary, location, etc.) so that they can be restored (undeleted). Similarly, the events to which the user was invited and that they manually removed continue to provide details. However, incremental sync requests with showDeleted set to false will not return these details.\nIf an event changes its organizer (for example via the move operation) and the original organizer is not on the attendee list, it will leave behind a cancelled event where only the id field is guaranteed to be populated.',
            ),
          ),
        ),
        summary: v.optional(v.pipe(v.string(), v.description('Title of the event.'))),
        transparency: v.optional(
          v.pipe(
            v.optional(v.string(), 'opaque'),
            v.description(
              'Whether the event blocks time on the calendar. Optional. Possible values are:  \n- "opaque" - Default value. The event does block time on the calendar. This is equivalent to setting Show me as to Busy in the Calendar UI. \n- "transparent" - The event does not block time on the calendar. This is equivalent to setting Show me as to Available in the Calendar UI.',
            ),
          ),
        ),
        updated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Last modification time of the event (as a RFC3339 timestamp). Read-only.',
            ),
          ),
        ),
        visibility: v.optional(
          v.pipe(
            v.optional(v.string(), 'default'),
            v.description(
              'Visibility of the event. Optional. Possible values are:  \n- "default" - Uses the default visibility for events on the calendar. This is the default value. \n- "public" - The event is public and event details are visible to all readers of the calendar. \n- "private" - The event is private and only event attendees may view event details. \n- "confidential" - The event is private. This value is provided for compatibility reasons.',
            ),
          ),
        ),
        workingLocationProperties: v.optional(EventWorkingLocationPropertiesSchema),
      }),
    )
    .output(EventSchema),
  getCalendarsCalendarIdEventsEventIdInstances: oc
    .route({
      method: 'GET',
      path: '/calendars/{calendarId}/events/{eventId}/instances',
      tags: ['events'],
      description: 'Returns instances of the specified recurring event.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        calendarId: v.string(),
        eventId: v.string(),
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
        alwaysIncludeEmail: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        maxAttendees: v.optional(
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
        originalStart: v.optional(v.string()),
        pageToken: v.optional(v.string()),
        showDeleted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        timeMax: v.optional(v.string()),
        timeMin: v.optional(v.string()),
        timeZone: v.optional(v.string()),
      }),
    )
    .output(EventsSchema),
  postCalendarsCalendarIdEventsEventIdMove: oc
    .route({
      method: 'POST',
      path: '/calendars/{calendarId}/events/{eventId}/move',
      tags: ['events'],
      description:
        "Moves an event to another calendar, i.e. changes an event's organizer. Note that only default events can be moved; outOfOffice, focusTime and workingLocation events cannot be moved.",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        calendarId: v.string(),
        eventId: v.string(),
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
        destination: v.string(),
        sendNotifications: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        sendUpdates: v.optional(v.picklist(['all', 'externalOnly', 'none'])),
      }),
    )
    .output(EventSchema),
  postChannelsStop: oc
    .route({
      method: 'POST',
      path: '/channels/stop',
      tags: ['channels'],
      description: 'Stop watching resources through this channel',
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
    ),
  getColors: oc
    .route({
      method: 'GET',
      path: '/colors',
      tags: ['colors'],
      description: 'Returns the color definitions for calendars and events.',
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
      }),
    )
    .output(ColorsSchema),
  postFreeBusy: oc
    .route({
      method: 'POST',
      path: '/freeBusy',
      tags: ['freebusy'],
      description: 'Returns free/busy information for a set of calendars.',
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
        calendarExpansionMax: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Maximal number of calendars for which FreeBusy information is to be provided. Optional. Maximum value is 50.',
            ),
          ),
        ),
        groupExpansionMax: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Maximal number of calendar identifiers to be provided for a single group. Optional. An error is returned for a group with more members than this value. Maximum value is 100.',
            ),
          ),
        ),
        items: v.optional(
          v.pipe(
            v.array(FreeBusyRequestItemSchema),
            v.description('List of calendars and/or groups to query.'),
          ),
        ),
        timeMax: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The end of the interval for the query formatted as per RFC3339.'),
          ),
        ),
        timeMin: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The start of the interval for the query formatted as per RFC3339.'),
          ),
        ),
        timeZone: v.optional(
          v.pipe(
            v.optional(v.string(), 'UTC'),
            v.description('Time zone used in the response. Optional. The default is UTC.'),
          ),
        ),
      }),
    )
    .output(FreeBusyResponseSchema),
  getUsersMeCalendarList: oc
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
    .output(CalendarListSchema),
  postUsersMeCalendarList: oc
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
            v.description(
              'The default reminders that the authenticated user has for this calendar.',
            ),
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
    .output(CalendarListEntrySchema),
  postUsersMeCalendarListWatch: oc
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
    .output(ChannelSchema),
  getUsersMeCalendarListCalendarId: oc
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
    .output(CalendarListEntrySchema),
  putUsersMeCalendarListCalendarId: oc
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
            v.description(
              'The default reminders that the authenticated user has for this calendar.',
            ),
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
    .output(CalendarListEntrySchema),
  deleteUsersMeCalendarListCalendarId: oc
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
    ),
  patchUsersMeCalendarListCalendarId: oc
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
            v.description(
              'The default reminders that the authenticated user has for this calendar.',
            ),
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
    .output(CalendarListEntrySchema),
  getUsersMeSettings: oc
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
    .output(SettingsSchema),
  postUsersMeSettingsWatch: oc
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
    .output(ChannelSchema),
  getUsersMeSettingsSetting: oc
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
    .output(SettingSchema),
}
