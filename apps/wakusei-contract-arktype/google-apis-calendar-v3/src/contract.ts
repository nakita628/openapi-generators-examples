import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
        'conferenceProperties?': ConferencePropertiesSchema,
        'description?': type('string').describe('Description of the calendar. Optional.'),
        'etag?': type('string').describe('ETag of the resource.'),
        'id?': type('string').describe(
          'Identifier of the calendar. To retrieve IDs call the calendarList.list() method.',
        ),
        'kind?': type('string').describe('Type of the resource ("calendar#calendar").'),
        'location?': type('string').describe(
          'Geographic location of the calendar as free-form text. Optional.',
        ),
        'summary?': type('string').describe('Title of the calendar.'),
        'timeZone?': type('string').describe(
          'The time zone of the calendar. (Formatted as an IANA Time Zone Database name, e.g. "Europe/Zurich".) Optional.',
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
        'conferenceProperties?': ConferencePropertiesSchema,
        'description?': type('string').describe('Description of the calendar. Optional.'),
        'etag?': type('string').describe('ETag of the resource.'),
        'id?': type('string').describe(
          'Identifier of the calendar. To retrieve IDs call the calendarList.list() method.',
        ),
        'kind?': type('string').describe('Type of the resource ("calendar#calendar").'),
        'location?': type('string').describe(
          'Geographic location of the calendar as free-form text. Optional.',
        ),
        'summary?': type('string').describe('Title of the calendar.'),
        'timeZone?': type('string').describe(
          'The time zone of the calendar. (Formatted as an IANA Time Zone Database name, e.g. "Europe/Zurich".) Optional.',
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
        'conferenceProperties?': ConferencePropertiesSchema,
        'description?': type('string').describe('Description of the calendar. Optional.'),
        'etag?': type('string').describe('ETag of the resource.'),
        'id?': type('string').describe(
          'Identifier of the calendar. To retrieve IDs call the calendarList.list() method.',
        ),
        'kind?': type('string').describe('Type of the resource ("calendar#calendar").'),
        'location?': type('string').describe(
          'Geographic location of the calendar as free-form text. Optional.',
        ),
        'summary?': type('string').describe('Title of the calendar.'),
        'timeZone?': type('string').describe(
          'The time zone of the calendar. (Formatted as an IANA Time Zone Database name, e.g. "Europe/Zurich".) Optional.',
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
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pageToken?': type('string'),
        'showDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'syncToken?': type('string'),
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
        'sendNotifications?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'etag?': type('string').describe('ETag of the resource.'),
        'id?': type('string').describe(
          'Identifier of the Access Control List (ACL) rule. See Sharing calendars.',
        ),
        'kind?': type('string').describe('Type of the resource ("calendar#aclRule").'),
        'role?': type('string').describe(
          'The role assigned to the scope. Possible values are:  \n- "none" - Provides no access. \n- "freeBusyReader" - Provides read access to free/busy information. \n- "reader" - Provides read access to the calendar. Private events will appear to users with reader access, but event details will be hidden. \n- "writer" - Provides read and write access to the calendar. Private events will appear to users with writer access, and event details will be visible. \n- "owner" - Provides ownership of the calendar. This role has all of the permissions of the writer role with the additional ability to see and manipulate ACLs.',
        ),
        'scope?': type({
          'type?': type('string').describe(
            'The type of the scope. Possible values are:  \n- "default" - The public scope. This is the default value. \n- "user" - Limits the scope to a single user. \n- "group" - Limits the scope to a group. \n- "domain" - Limits the scope to a domain.  Note: The permissions granted to the "default", or public, scope apply to any user, authenticated or not.',
          ),
          'value?': type('string').describe(
            'The email address of a user or group, or the name of a domain, depending on the scope type. Omitted for type "default".',
          ),
        }).describe('The extent to which calendar access is granted by this ACL rule.'),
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
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'pageToken?': type('string'),
        'showDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        calendarId: type('string'),
        ruleId: type('string'),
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
      type({
        calendarId: type('string'),
        ruleId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'sendNotifications?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'etag?': type('string').describe('ETag of the resource.'),
        'id?': type('string').describe(
          'Identifier of the Access Control List (ACL) rule. See Sharing calendars.',
        ),
        'kind?': type('string').describe('Type of the resource ("calendar#aclRule").'),
        'role?': type('string').describe(
          'The role assigned to the scope. Possible values are:  \n- "none" - Provides no access. \n- "freeBusyReader" - Provides read access to free/busy information. \n- "reader" - Provides read access to the calendar. Private events will appear to users with reader access, but event details will be hidden. \n- "writer" - Provides read and write access to the calendar. Private events will appear to users with writer access, and event details will be visible. \n- "owner" - Provides ownership of the calendar. This role has all of the permissions of the writer role with the additional ability to see and manipulate ACLs.',
        ),
        'scope?': type({
          'type?': type('string').describe(
            'The type of the scope. Possible values are:  \n- "default" - The public scope. This is the default value. \n- "user" - Limits the scope to a single user. \n- "group" - Limits the scope to a group. \n- "domain" - Limits the scope to a domain.  Note: The permissions granted to the "default", or public, scope apply to any user, authenticated or not.',
          ),
          'value?': type('string').describe(
            'The email address of a user or group, or the name of a domain, depending on the scope type. Omitted for type "default".',
          ),
        }).describe('The extent to which calendar access is granted by this ACL rule.'),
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
      type({
        calendarId: type('string'),
        ruleId: type('string'),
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
      type({
        calendarId: type('string'),
        ruleId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'sendNotifications?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'etag?': type('string').describe('ETag of the resource.'),
        'id?': type('string').describe(
          'Identifier of the Access Control List (ACL) rule. See Sharing calendars.',
        ),
        'kind?': type('string').describe('Type of the resource ("calendar#aclRule").'),
        'role?': type('string').describe(
          'The role assigned to the scope. Possible values are:  \n- "none" - Provides no access. \n- "freeBusyReader" - Provides read access to free/busy information. \n- "reader" - Provides read access to the calendar. Private events will appear to users with reader access, but event details will be hidden. \n- "writer" - Provides read and write access to the calendar. Private events will appear to users with writer access, and event details will be visible. \n- "owner" - Provides ownership of the calendar. This role has all of the permissions of the writer role with the additional ability to see and manipulate ACLs.',
        ),
        'scope?': type({
          'type?': type('string').describe(
            'The type of the scope. Possible values are:  \n- "default" - The public scope. This is the default value. \n- "user" - Limits the scope to a single user. \n- "group" - Limits the scope to a group. \n- "domain" - Limits the scope to a domain.  Note: The permissions granted to the "default", or public, scope apply to any user, authenticated or not.',
          ),
          'value?': type('string').describe(
            'The email address of a user or group, or the name of a domain, depending on the scope type. Omitted for type "default".',
          ),
        }).describe('The extent to which calendar access is granted by this ACL rule.'),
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
        'alwaysIncludeEmail?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'eventTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'default' | 'focusTime' | 'outOfOffice' | 'workingLocation'").array(),
        ),
        'iCalUID?': type('string'),
        'maxAttendees?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'orderBy?': type("'startTime' | 'updated'"),
        'pageToken?': type('string'),
        'privateExtendedProperty?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'q?': type('string'),
        'sharedExtendedProperty?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'showDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'showHiddenInvitations?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'singleEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'syncToken?': type('string'),
        'timeMax?': type('string'),
        'timeMin?': type('string'),
        'timeZone?': type('string'),
        'updatedMin?': type('string'),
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
        'conferenceDataVersion?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 1'),
        'maxAttendees?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'sendNotifications?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sendUpdates?': type("'all' | 'externalOnly' | 'none'"),
        'supportsAttachments?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'anyoneCanAddSelf?': type('boolean').describe(
          'Whether anyone can invite themselves to the event (deprecated). Optional. The default is False.',
        ),
        'attachments?': type(EventAttachmentSchema)
          .array()
          .describe(
            'File attachments for the event.\nIn order to modify attachments the supportsAttachments request parameter should be set to true.\nThere can be at most 25 attachments per event,',
          ),
        'attendees?': type(EventAttendeeSchema)
          .array()
          .describe(
            'The attendees of the event. See the Events with attendees guide for more information on scheduling events with other calendar users. Service accounts need to use domain-wide delegation of authority to populate the attendee list.',
          ),
        'attendeesOmitted?': type('boolean').describe(
          "Whether attendees may have been omitted from the event's representation. When retrieving an event, this may be due to a restriction specified by the maxAttendee query parameter. When updating an event, this can be used to only update the participant's response. Optional. The default is False.",
        ),
        'colorId?': type('string').describe(
          'The color of the event. This is an ID referring to an entry in the event section of the colors definition (see the  colors endpoint). Optional.',
        ),
        'conferenceData?': ConferenceDataSchema,
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Creation time of the event (as a RFC3339 timestamp). Read-only.'),
        'creator?': type({
          'displayName?': type('string').describe("The creator's name, if available."),
          'email?': type('string').describe("The creator's email address, if available."),
          'id?': type('string').describe("The creator's Profile ID, if available."),
          'self?': type('boolean').describe(
            'Whether the creator corresponds to the calendar on which this copy of the event appears. Read-only. The default is False.',
          ),
        }).describe('The creator of the event. Read-only.'),
        'description?': type('string').describe(
          'Description of the event. Can contain HTML. Optional.',
        ),
        'end?': EventDateTimeSchema,
        'endTimeUnspecified?': type('boolean').describe(
          'Whether the end time is actually unspecified. An end time is still provided for compatibility reasons, even if this attribute is set to True. The default is False.',
        ),
        'etag?': type('string').describe('ETag of the resource.'),
        'eventType?': type('string').describe(
          'Specific type of the event. This cannot be modified after the event is created. Possible values are:  \n- "default" - A regular event or not further specified. \n- "outOfOffice" - An out-of-office event. \n- "focusTime" - A focus-time event. \n- "workingLocation" - A working location event.  Currently, only "default " and "workingLocation" events can be created using the API. Extended support for other event types will be made available in later releases.',
        ),
        'extendedProperties?': type({
          'private?': type({
            '[string]': type('string').describe(
              'The name of the private property and the corresponding value.',
            ),
          }).describe(
            'Properties that are private to the copy of the event that appears on this calendar.',
          ),
          'shared?': type({
            '[string]': type('string').describe(
              'The name of the shared property and the corresponding value.',
            ),
          }).describe(
            "Properties that are shared between copies of the event on other attendees' calendars.",
          ),
        }).describe('Extended properties of the event.'),
        'focusTimeProperties?': EventFocusTimePropertiesSchema,
        'gadget?': type({
          'display?': type('string').describe(
            'The gadget\'s display mode. Deprecated. Possible values are:  \n- "icon" - The gadget displays next to the event\'s title in the calendar view. \n- "chip" - The gadget displays when the event is clicked.',
          ),
          'height?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            "The gadget's height in pixels. The height must be an integer greater than 0. Optional. Deprecated.",
          ),
          'iconLink?': type('string').describe(
            "The gadget's icon URL. The URL scheme must be HTTPS. Deprecated.",
          ),
          'link?': type('string').describe(
            "The gadget's URL. The URL scheme must be HTTPS. Deprecated.",
          ),
          'preferences?': type({
            '[string]': type('string').describe('The preference name and corresponding value.'),
          }).describe('Preferences.'),
          'title?': type('string').describe("The gadget's title. Deprecated."),
          'type?': type('string').describe("The gadget's type. Deprecated."),
          'width?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            "The gadget's width in pixels. The width must be an integer greater than 0. Optional. Deprecated.",
          ),
        }).describe(
          'A gadget that extends this event. Gadgets are deprecated; this structure is instead only used for returning birthday calendar metadata.',
        ),
        'guestsCanInviteOthers?': type('boolean').describe(
          'Whether attendees other than the organizer can invite others to the event. Optional. The default is True.',
        ),
        'guestsCanModify?': type('boolean').describe(
          'Whether attendees other than the organizer can modify the event. Optional. The default is False.',
        ),
        'guestsCanSeeOtherGuests?': type('boolean').describe(
          "Whether attendees other than the organizer can see who the event's attendees are. Optional. The default is True.",
        ),
        'hangoutLink?': type('string').describe(
          'An absolute link to the Google Hangout associated with this event. Read-only.',
        ),
        'htmlLink?': type('string').describe(
          'An absolute link to this event in the Google Calendar Web UI. Read-only.',
        ),
        'iCalUID?': type('string').describe(
          'Event unique identifier as defined in RFC5545. It is used to uniquely identify events accross calendaring systems and must be supplied when importing events via the import method.\nNote that the iCalUID and the id are not identical and only one of them should be supplied at event creation time. One difference in their semantics is that in recurring events, all occurrences of one event have different ids while they all share the same iCalUIDs. To retrieve an event using its iCalUID, call the events.list method using the iCalUID parameter. To retrieve an event using its id, call the events.get method.',
        ),
        'id?': type('string').describe(
          'Opaque identifier of the event. When creating new single or recurring events, you can specify their IDs. Provided IDs must follow these rules:  \n- characters allowed in the ID are those used in base32hex encoding, i.e. lowercase letters a-v and digits 0-9, see section 3.1.2 in RFC2938 \n- the length of the ID must be between 5 and 1024 characters \n- the ID must be unique per calendar  Due to the globally distributed nature of the system, we cannot guarantee that ID collisions will be detected at event creation time. To minimize the risk of collisions we recommend using an established UUID algorithm such as one described in RFC4122.\nIf you do not specify an ID, it will be automatically generated by the server.\nNote that the icalUID and the id are not identical and only one of them should be supplied at event creation time. One difference in their semantics is that in recurring events, all occurrences of one event have different ids while they all share the same icalUIDs.',
        ),
        'kind?': type('string').describe('Type of the resource ("calendar#event").'),
        'location?': type('string').describe(
          'Geographic location of the event as free-form text. Optional.',
        ),
        'locked?': type('boolean').describe(
          'Whether this is a locked event copy where no changes can be made to the main event fields "summary", "description", "location", "start", "end" or "recurrence". The default is False. Read-Only.',
        ),
        'organizer?': type({
          'displayName?': type('string').describe("The organizer's name, if available."),
          'email?': type('string').describe(
            "The organizer's email address, if available. It must be a valid email address as per RFC5322.",
          ),
          'id?': type('string').describe("The organizer's Profile ID, if available."),
          'self?': type('boolean').describe(
            'Whether the organizer corresponds to the calendar on which this copy of the event appears. Read-only. The default is False.',
          ),
        }).describe(
          'The organizer of the event. If the organizer is also an attendee, this is indicated with a separate entry in attendees with the organizer field set to True. To change the organizer, use the move operation. Read-only, except when importing an event.',
        ),
        'originalStartTime?': EventDateTimeSchema,
        'outOfOfficeProperties?': EventOutOfOfficePropertiesSchema,
        'privateCopy?': type('boolean').describe(
          'If set to True, Event propagation is disabled. Note that it is not the same thing as Private event properties. Optional. Immutable. The default is False.',
        ),
        'recurrence?': type('string[]').describe(
          'List of RRULE, EXRULE, RDATE and EXDATE lines for a recurring event, as specified in RFC5545. Note that DTSTART and DTEND lines are not allowed in this field; event start and end times are specified in the start and end fields. This field is omitted for single events or instances of recurring events.',
        ),
        'recurringEventId?': type('string').describe(
          'For an instance of a recurring event, this is the id of the recurring event to which this instance belongs. Immutable.',
        ),
        'reminders?': type({
          'overrides?': type(EventReminderSchema)
            .array()
            .describe(
              "If the event doesn't use the default reminders, this lists the reminders specific to the event, or, if not set, indicates that no reminders are set for this event. The maximum number of override reminders is 5.",
            ),
          'useDefault?': type('boolean').describe(
            'Whether the default reminders of the calendar apply to the event.',
          ),
        }).describe("Information about the event's reminders for the authenticated user."),
        'sequence?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Sequence number as per iCalendar.',
        ),
        'source?': type({
          'title?': type('string').describe(
            'Title of the source; for example a title of a web page or an email subject.',
          ),
          'url?': type('string').describe(
            'URL of the source pointing to a resource. The URL scheme must be HTTP or HTTPS.',
          ),
        }).describe(
          'Source from which the event was created. For example, a web page, an email message or any document identifiable by an URL with HTTP or HTTPS scheme. Can only be seen or modified by the creator of the event.',
        ),
        'start?': EventDateTimeSchema,
        'status?': type('string').describe(
          'Status of the event. Optional. Possible values are:  \n- "confirmed" - The event is confirmed. This is the default status. \n- "tentative" - The event is tentatively confirmed. \n- "cancelled" - The event is cancelled (deleted). The list method returns cancelled events only on incremental sync (when syncToken or updatedMin are specified) or if the showDeleted flag is set to true. The get method always returns them.\nA cancelled status represents two different states depending on the event type:  \n- Cancelled exceptions of an uncancelled recurring event indicate that this instance should no longer be presented to the user. Clients should store these events for the lifetime of the parent recurring event.\nCancelled exceptions are only guaranteed to have values for the id, recurringEventId and originalStartTime fields populated. The other fields might be empty.  \n- All other cancelled events represent deleted events. Clients should remove their locally synced copies. Such cancelled events will eventually disappear, so do not rely on them being available indefinitely.\nDeleted events are only guaranteed to have the id field populated.   On the organizer\'s calendar, cancelled events continue to expose event details (summary, location, etc.) so that they can be restored (undeleted). Similarly, the events to which the user was invited and that they manually removed continue to provide details. However, incremental sync requests with showDeleted set to false will not return these details.\nIf an event changes its organizer (for example via the move operation) and the original organizer is not on the attendee list, it will leave behind a cancelled event where only the id field is guaranteed to be populated.',
        ),
        'summary?': type('string').describe('Title of the event.'),
        'transparency?': type('string').describe(
          'Whether the event blocks time on the calendar. Optional. Possible values are:  \n- "opaque" - Default value. The event does block time on the calendar. This is equivalent to setting Show me as to Busy in the Calendar UI. \n- "transparent" - The event does not block time on the calendar. This is equivalent to setting Show me as to Available in the Calendar UI.',
        ),
        'updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Last modification time of the event (as a RFC3339 timestamp). Read-only.'),
        'visibility?': type('string').describe(
          'Visibility of the event. Optional. Possible values are:  \n- "default" - Uses the default visibility for events on the calendar. This is the default value. \n- "public" - The event is public and event details are visible to all readers of the calendar. \n- "private" - The event is private and only event attendees may view event details. \n- "confidential" - The event is private. This value is provided for compatibility reasons.',
        ),
        'workingLocationProperties?': EventWorkingLocationPropertiesSchema,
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
        'conferenceDataVersion?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 1'),
        'supportsAttachments?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'anyoneCanAddSelf?': type('boolean').describe(
          'Whether anyone can invite themselves to the event (deprecated). Optional. The default is False.',
        ),
        'attachments?': type(EventAttachmentSchema)
          .array()
          .describe(
            'File attachments for the event.\nIn order to modify attachments the supportsAttachments request parameter should be set to true.\nThere can be at most 25 attachments per event,',
          ),
        'attendees?': type(EventAttendeeSchema)
          .array()
          .describe(
            'The attendees of the event. See the Events with attendees guide for more information on scheduling events with other calendar users. Service accounts need to use domain-wide delegation of authority to populate the attendee list.',
          ),
        'attendeesOmitted?': type('boolean').describe(
          "Whether attendees may have been omitted from the event's representation. When retrieving an event, this may be due to a restriction specified by the maxAttendee query parameter. When updating an event, this can be used to only update the participant's response. Optional. The default is False.",
        ),
        'colorId?': type('string').describe(
          'The color of the event. This is an ID referring to an entry in the event section of the colors definition (see the  colors endpoint). Optional.',
        ),
        'conferenceData?': ConferenceDataSchema,
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Creation time of the event (as a RFC3339 timestamp). Read-only.'),
        'creator?': type({
          'displayName?': type('string').describe("The creator's name, if available."),
          'email?': type('string').describe("The creator's email address, if available."),
          'id?': type('string').describe("The creator's Profile ID, if available."),
          'self?': type('boolean').describe(
            'Whether the creator corresponds to the calendar on which this copy of the event appears. Read-only. The default is False.',
          ),
        }).describe('The creator of the event. Read-only.'),
        'description?': type('string').describe(
          'Description of the event. Can contain HTML. Optional.',
        ),
        'end?': EventDateTimeSchema,
        'endTimeUnspecified?': type('boolean').describe(
          'Whether the end time is actually unspecified. An end time is still provided for compatibility reasons, even if this attribute is set to True. The default is False.',
        ),
        'etag?': type('string').describe('ETag of the resource.'),
        'eventType?': type('string').describe(
          'Specific type of the event. This cannot be modified after the event is created. Possible values are:  \n- "default" - A regular event or not further specified. \n- "outOfOffice" - An out-of-office event. \n- "focusTime" - A focus-time event. \n- "workingLocation" - A working location event.  Currently, only "default " and "workingLocation" events can be created using the API. Extended support for other event types will be made available in later releases.',
        ),
        'extendedProperties?': type({
          'private?': type({
            '[string]': type('string').describe(
              'The name of the private property and the corresponding value.',
            ),
          }).describe(
            'Properties that are private to the copy of the event that appears on this calendar.',
          ),
          'shared?': type({
            '[string]': type('string').describe(
              'The name of the shared property and the corresponding value.',
            ),
          }).describe(
            "Properties that are shared between copies of the event on other attendees' calendars.",
          ),
        }).describe('Extended properties of the event.'),
        'focusTimeProperties?': EventFocusTimePropertiesSchema,
        'gadget?': type({
          'display?': type('string').describe(
            'The gadget\'s display mode. Deprecated. Possible values are:  \n- "icon" - The gadget displays next to the event\'s title in the calendar view. \n- "chip" - The gadget displays when the event is clicked.',
          ),
          'height?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            "The gadget's height in pixels. The height must be an integer greater than 0. Optional. Deprecated.",
          ),
          'iconLink?': type('string').describe(
            "The gadget's icon URL. The URL scheme must be HTTPS. Deprecated.",
          ),
          'link?': type('string').describe(
            "The gadget's URL. The URL scheme must be HTTPS. Deprecated.",
          ),
          'preferences?': type({
            '[string]': type('string').describe('The preference name and corresponding value.'),
          }).describe('Preferences.'),
          'title?': type('string').describe("The gadget's title. Deprecated."),
          'type?': type('string').describe("The gadget's type. Deprecated."),
          'width?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            "The gadget's width in pixels. The width must be an integer greater than 0. Optional. Deprecated.",
          ),
        }).describe(
          'A gadget that extends this event. Gadgets are deprecated; this structure is instead only used for returning birthday calendar metadata.',
        ),
        'guestsCanInviteOthers?': type('boolean').describe(
          'Whether attendees other than the organizer can invite others to the event. Optional. The default is True.',
        ),
        'guestsCanModify?': type('boolean').describe(
          'Whether attendees other than the organizer can modify the event. Optional. The default is False.',
        ),
        'guestsCanSeeOtherGuests?': type('boolean').describe(
          "Whether attendees other than the organizer can see who the event's attendees are. Optional. The default is True.",
        ),
        'hangoutLink?': type('string').describe(
          'An absolute link to the Google Hangout associated with this event. Read-only.',
        ),
        'htmlLink?': type('string').describe(
          'An absolute link to this event in the Google Calendar Web UI. Read-only.',
        ),
        'iCalUID?': type('string').describe(
          'Event unique identifier as defined in RFC5545. It is used to uniquely identify events accross calendaring systems and must be supplied when importing events via the import method.\nNote that the iCalUID and the id are not identical and only one of them should be supplied at event creation time. One difference in their semantics is that in recurring events, all occurrences of one event have different ids while they all share the same iCalUIDs. To retrieve an event using its iCalUID, call the events.list method using the iCalUID parameter. To retrieve an event using its id, call the events.get method.',
        ),
        'id?': type('string').describe(
          'Opaque identifier of the event. When creating new single or recurring events, you can specify their IDs. Provided IDs must follow these rules:  \n- characters allowed in the ID are those used in base32hex encoding, i.e. lowercase letters a-v and digits 0-9, see section 3.1.2 in RFC2938 \n- the length of the ID must be between 5 and 1024 characters \n- the ID must be unique per calendar  Due to the globally distributed nature of the system, we cannot guarantee that ID collisions will be detected at event creation time. To minimize the risk of collisions we recommend using an established UUID algorithm such as one described in RFC4122.\nIf you do not specify an ID, it will be automatically generated by the server.\nNote that the icalUID and the id are not identical and only one of them should be supplied at event creation time. One difference in their semantics is that in recurring events, all occurrences of one event have different ids while they all share the same icalUIDs.',
        ),
        'kind?': type('string').describe('Type of the resource ("calendar#event").'),
        'location?': type('string').describe(
          'Geographic location of the event as free-form text. Optional.',
        ),
        'locked?': type('boolean').describe(
          'Whether this is a locked event copy where no changes can be made to the main event fields "summary", "description", "location", "start", "end" or "recurrence". The default is False. Read-Only.',
        ),
        'organizer?': type({
          'displayName?': type('string').describe("The organizer's name, if available."),
          'email?': type('string').describe(
            "The organizer's email address, if available. It must be a valid email address as per RFC5322.",
          ),
          'id?': type('string').describe("The organizer's Profile ID, if available."),
          'self?': type('boolean').describe(
            'Whether the organizer corresponds to the calendar on which this copy of the event appears. Read-only. The default is False.',
          ),
        }).describe(
          'The organizer of the event. If the organizer is also an attendee, this is indicated with a separate entry in attendees with the organizer field set to True. To change the organizer, use the move operation. Read-only, except when importing an event.',
        ),
        'originalStartTime?': EventDateTimeSchema,
        'outOfOfficeProperties?': EventOutOfOfficePropertiesSchema,
        'privateCopy?': type('boolean').describe(
          'If set to True, Event propagation is disabled. Note that it is not the same thing as Private event properties. Optional. Immutable. The default is False.',
        ),
        'recurrence?': type('string[]').describe(
          'List of RRULE, EXRULE, RDATE and EXDATE lines for a recurring event, as specified in RFC5545. Note that DTSTART and DTEND lines are not allowed in this field; event start and end times are specified in the start and end fields. This field is omitted for single events or instances of recurring events.',
        ),
        'recurringEventId?': type('string').describe(
          'For an instance of a recurring event, this is the id of the recurring event to which this instance belongs. Immutable.',
        ),
        'reminders?': type({
          'overrides?': type(EventReminderSchema)
            .array()
            .describe(
              "If the event doesn't use the default reminders, this lists the reminders specific to the event, or, if not set, indicates that no reminders are set for this event. The maximum number of override reminders is 5.",
            ),
          'useDefault?': type('boolean').describe(
            'Whether the default reminders of the calendar apply to the event.',
          ),
        }).describe("Information about the event's reminders for the authenticated user."),
        'sequence?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Sequence number as per iCalendar.',
        ),
        'source?': type({
          'title?': type('string').describe(
            'Title of the source; for example a title of a web page or an email subject.',
          ),
          'url?': type('string').describe(
            'URL of the source pointing to a resource. The URL scheme must be HTTP or HTTPS.',
          ),
        }).describe(
          'Source from which the event was created. For example, a web page, an email message or any document identifiable by an URL with HTTP or HTTPS scheme. Can only be seen or modified by the creator of the event.',
        ),
        'start?': EventDateTimeSchema,
        'status?': type('string').describe(
          'Status of the event. Optional. Possible values are:  \n- "confirmed" - The event is confirmed. This is the default status. \n- "tentative" - The event is tentatively confirmed. \n- "cancelled" - The event is cancelled (deleted). The list method returns cancelled events only on incremental sync (when syncToken or updatedMin are specified) or if the showDeleted flag is set to true. The get method always returns them.\nA cancelled status represents two different states depending on the event type:  \n- Cancelled exceptions of an uncancelled recurring event indicate that this instance should no longer be presented to the user. Clients should store these events for the lifetime of the parent recurring event.\nCancelled exceptions are only guaranteed to have values for the id, recurringEventId and originalStartTime fields populated. The other fields might be empty.  \n- All other cancelled events represent deleted events. Clients should remove their locally synced copies. Such cancelled events will eventually disappear, so do not rely on them being available indefinitely.\nDeleted events are only guaranteed to have the id field populated.   On the organizer\'s calendar, cancelled events continue to expose event details (summary, location, etc.) so that they can be restored (undeleted). Similarly, the events to which the user was invited and that they manually removed continue to provide details. However, incremental sync requests with showDeleted set to false will not return these details.\nIf an event changes its organizer (for example via the move operation) and the original organizer is not on the attendee list, it will leave behind a cancelled event where only the id field is guaranteed to be populated.',
        ),
        'summary?': type('string').describe('Title of the event.'),
        'transparency?': type('string').describe(
          'Whether the event blocks time on the calendar. Optional. Possible values are:  \n- "opaque" - Default value. The event does block time on the calendar. This is equivalent to setting Show me as to Busy in the Calendar UI. \n- "transparent" - The event does not block time on the calendar. This is equivalent to setting Show me as to Available in the Calendar UI.',
        ),
        'updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Last modification time of the event (as a RFC3339 timestamp). Read-only.'),
        'visibility?': type('string').describe(
          'Visibility of the event. Optional. Possible values are:  \n- "default" - Uses the default visibility for events on the calendar. This is the default value. \n- "public" - The event is public and event details are visible to all readers of the calendar. \n- "private" - The event is private and only event attendees may view event details. \n- "confidential" - The event is private. This value is provided for compatibility reasons.',
        ),
        'workingLocationProperties?': EventWorkingLocationPropertiesSchema,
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
        text: type('string'),
        'sendNotifications?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sendUpdates?': type("'all' | 'externalOnly' | 'none'"),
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
        'alwaysIncludeEmail?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'eventTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'default' | 'focusTime' | 'outOfOffice' | 'workingLocation'").array(),
        ),
        'iCalUID?': type('string'),
        'maxAttendees?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'orderBy?': type("'startTime' | 'updated'"),
        'pageToken?': type('string'),
        'privateExtendedProperty?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'q?': type('string'),
        'sharedExtendedProperty?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'showDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'showHiddenInvitations?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'singleEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'syncToken?': type('string'),
        'timeMax?': type('string'),
        'timeMin?': type('string'),
        'timeZone?': type('string'),
        'updatedMin?': type('string'),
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
      type({
        calendarId: type('string'),
        eventId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'alwaysIncludeEmail?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'maxAttendees?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'timeZone?': type('string'),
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
      type({
        calendarId: type('string'),
        eventId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'alwaysIncludeEmail?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'conferenceDataVersion?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 1'),
        'maxAttendees?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'sendNotifications?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sendUpdates?': type("'all' | 'externalOnly' | 'none'"),
        'supportsAttachments?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'anyoneCanAddSelf?': type('boolean').describe(
          'Whether anyone can invite themselves to the event (deprecated). Optional. The default is False.',
        ),
        'attachments?': type(EventAttachmentSchema)
          .array()
          .describe(
            'File attachments for the event.\nIn order to modify attachments the supportsAttachments request parameter should be set to true.\nThere can be at most 25 attachments per event,',
          ),
        'attendees?': type(EventAttendeeSchema)
          .array()
          .describe(
            'The attendees of the event. See the Events with attendees guide for more information on scheduling events with other calendar users. Service accounts need to use domain-wide delegation of authority to populate the attendee list.',
          ),
        'attendeesOmitted?': type('boolean').describe(
          "Whether attendees may have been omitted from the event's representation. When retrieving an event, this may be due to a restriction specified by the maxAttendee query parameter. When updating an event, this can be used to only update the participant's response. Optional. The default is False.",
        ),
        'colorId?': type('string').describe(
          'The color of the event. This is an ID referring to an entry in the event section of the colors definition (see the  colors endpoint). Optional.',
        ),
        'conferenceData?': ConferenceDataSchema,
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Creation time of the event (as a RFC3339 timestamp). Read-only.'),
        'creator?': type({
          'displayName?': type('string').describe("The creator's name, if available."),
          'email?': type('string').describe("The creator's email address, if available."),
          'id?': type('string').describe("The creator's Profile ID, if available."),
          'self?': type('boolean').describe(
            'Whether the creator corresponds to the calendar on which this copy of the event appears. Read-only. The default is False.',
          ),
        }).describe('The creator of the event. Read-only.'),
        'description?': type('string').describe(
          'Description of the event. Can contain HTML. Optional.',
        ),
        'end?': EventDateTimeSchema,
        'endTimeUnspecified?': type('boolean').describe(
          'Whether the end time is actually unspecified. An end time is still provided for compatibility reasons, even if this attribute is set to True. The default is False.',
        ),
        'etag?': type('string').describe('ETag of the resource.'),
        'eventType?': type('string').describe(
          'Specific type of the event. This cannot be modified after the event is created. Possible values are:  \n- "default" - A regular event or not further specified. \n- "outOfOffice" - An out-of-office event. \n- "focusTime" - A focus-time event. \n- "workingLocation" - A working location event.  Currently, only "default " and "workingLocation" events can be created using the API. Extended support for other event types will be made available in later releases.',
        ),
        'extendedProperties?': type({
          'private?': type({
            '[string]': type('string').describe(
              'The name of the private property and the corresponding value.',
            ),
          }).describe(
            'Properties that are private to the copy of the event that appears on this calendar.',
          ),
          'shared?': type({
            '[string]': type('string').describe(
              'The name of the shared property and the corresponding value.',
            ),
          }).describe(
            "Properties that are shared between copies of the event on other attendees' calendars.",
          ),
        }).describe('Extended properties of the event.'),
        'focusTimeProperties?': EventFocusTimePropertiesSchema,
        'gadget?': type({
          'display?': type('string').describe(
            'The gadget\'s display mode. Deprecated. Possible values are:  \n- "icon" - The gadget displays next to the event\'s title in the calendar view. \n- "chip" - The gadget displays when the event is clicked.',
          ),
          'height?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            "The gadget's height in pixels. The height must be an integer greater than 0. Optional. Deprecated.",
          ),
          'iconLink?': type('string').describe(
            "The gadget's icon URL. The URL scheme must be HTTPS. Deprecated.",
          ),
          'link?': type('string').describe(
            "The gadget's URL. The URL scheme must be HTTPS. Deprecated.",
          ),
          'preferences?': type({
            '[string]': type('string').describe('The preference name and corresponding value.'),
          }).describe('Preferences.'),
          'title?': type('string').describe("The gadget's title. Deprecated."),
          'type?': type('string').describe("The gadget's type. Deprecated."),
          'width?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            "The gadget's width in pixels. The width must be an integer greater than 0. Optional. Deprecated.",
          ),
        }).describe(
          'A gadget that extends this event. Gadgets are deprecated; this structure is instead only used for returning birthday calendar metadata.',
        ),
        'guestsCanInviteOthers?': type('boolean').describe(
          'Whether attendees other than the organizer can invite others to the event. Optional. The default is True.',
        ),
        'guestsCanModify?': type('boolean').describe(
          'Whether attendees other than the organizer can modify the event. Optional. The default is False.',
        ),
        'guestsCanSeeOtherGuests?': type('boolean').describe(
          "Whether attendees other than the organizer can see who the event's attendees are. Optional. The default is True.",
        ),
        'hangoutLink?': type('string').describe(
          'An absolute link to the Google Hangout associated with this event. Read-only.',
        ),
        'htmlLink?': type('string').describe(
          'An absolute link to this event in the Google Calendar Web UI. Read-only.',
        ),
        'iCalUID?': type('string').describe(
          'Event unique identifier as defined in RFC5545. It is used to uniquely identify events accross calendaring systems and must be supplied when importing events via the import method.\nNote that the iCalUID and the id are not identical and only one of them should be supplied at event creation time. One difference in their semantics is that in recurring events, all occurrences of one event have different ids while they all share the same iCalUIDs. To retrieve an event using its iCalUID, call the events.list method using the iCalUID parameter. To retrieve an event using its id, call the events.get method.',
        ),
        'id?': type('string').describe(
          'Opaque identifier of the event. When creating new single or recurring events, you can specify their IDs. Provided IDs must follow these rules:  \n- characters allowed in the ID are those used in base32hex encoding, i.e. lowercase letters a-v and digits 0-9, see section 3.1.2 in RFC2938 \n- the length of the ID must be between 5 and 1024 characters \n- the ID must be unique per calendar  Due to the globally distributed nature of the system, we cannot guarantee that ID collisions will be detected at event creation time. To minimize the risk of collisions we recommend using an established UUID algorithm such as one described in RFC4122.\nIf you do not specify an ID, it will be automatically generated by the server.\nNote that the icalUID and the id are not identical and only one of them should be supplied at event creation time. One difference in their semantics is that in recurring events, all occurrences of one event have different ids while they all share the same icalUIDs.',
        ),
        'kind?': type('string').describe('Type of the resource ("calendar#event").'),
        'location?': type('string').describe(
          'Geographic location of the event as free-form text. Optional.',
        ),
        'locked?': type('boolean').describe(
          'Whether this is a locked event copy where no changes can be made to the main event fields "summary", "description", "location", "start", "end" or "recurrence". The default is False. Read-Only.',
        ),
        'organizer?': type({
          'displayName?': type('string').describe("The organizer's name, if available."),
          'email?': type('string').describe(
            "The organizer's email address, if available. It must be a valid email address as per RFC5322.",
          ),
          'id?': type('string').describe("The organizer's Profile ID, if available."),
          'self?': type('boolean').describe(
            'Whether the organizer corresponds to the calendar on which this copy of the event appears. Read-only. The default is False.',
          ),
        }).describe(
          'The organizer of the event. If the organizer is also an attendee, this is indicated with a separate entry in attendees with the organizer field set to True. To change the organizer, use the move operation. Read-only, except when importing an event.',
        ),
        'originalStartTime?': EventDateTimeSchema,
        'outOfOfficeProperties?': EventOutOfOfficePropertiesSchema,
        'privateCopy?': type('boolean').describe(
          'If set to True, Event propagation is disabled. Note that it is not the same thing as Private event properties. Optional. Immutable. The default is False.',
        ),
        'recurrence?': type('string[]').describe(
          'List of RRULE, EXRULE, RDATE and EXDATE lines for a recurring event, as specified in RFC5545. Note that DTSTART and DTEND lines are not allowed in this field; event start and end times are specified in the start and end fields. This field is omitted for single events or instances of recurring events.',
        ),
        'recurringEventId?': type('string').describe(
          'For an instance of a recurring event, this is the id of the recurring event to which this instance belongs. Immutable.',
        ),
        'reminders?': type({
          'overrides?': type(EventReminderSchema)
            .array()
            .describe(
              "If the event doesn't use the default reminders, this lists the reminders specific to the event, or, if not set, indicates that no reminders are set for this event. The maximum number of override reminders is 5.",
            ),
          'useDefault?': type('boolean').describe(
            'Whether the default reminders of the calendar apply to the event.',
          ),
        }).describe("Information about the event's reminders for the authenticated user."),
        'sequence?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Sequence number as per iCalendar.',
        ),
        'source?': type({
          'title?': type('string').describe(
            'Title of the source; for example a title of a web page or an email subject.',
          ),
          'url?': type('string').describe(
            'URL of the source pointing to a resource. The URL scheme must be HTTP or HTTPS.',
          ),
        }).describe(
          'Source from which the event was created. For example, a web page, an email message or any document identifiable by an URL with HTTP or HTTPS scheme. Can only be seen or modified by the creator of the event.',
        ),
        'start?': EventDateTimeSchema,
        'status?': type('string').describe(
          'Status of the event. Optional. Possible values are:  \n- "confirmed" - The event is confirmed. This is the default status. \n- "tentative" - The event is tentatively confirmed. \n- "cancelled" - The event is cancelled (deleted). The list method returns cancelled events only on incremental sync (when syncToken or updatedMin are specified) or if the showDeleted flag is set to true. The get method always returns them.\nA cancelled status represents two different states depending on the event type:  \n- Cancelled exceptions of an uncancelled recurring event indicate that this instance should no longer be presented to the user. Clients should store these events for the lifetime of the parent recurring event.\nCancelled exceptions are only guaranteed to have values for the id, recurringEventId and originalStartTime fields populated. The other fields might be empty.  \n- All other cancelled events represent deleted events. Clients should remove their locally synced copies. Such cancelled events will eventually disappear, so do not rely on them being available indefinitely.\nDeleted events are only guaranteed to have the id field populated.   On the organizer\'s calendar, cancelled events continue to expose event details (summary, location, etc.) so that they can be restored (undeleted). Similarly, the events to which the user was invited and that they manually removed continue to provide details. However, incremental sync requests with showDeleted set to false will not return these details.\nIf an event changes its organizer (for example via the move operation) and the original organizer is not on the attendee list, it will leave behind a cancelled event where only the id field is guaranteed to be populated.',
        ),
        'summary?': type('string').describe('Title of the event.'),
        'transparency?': type('string').describe(
          'Whether the event blocks time on the calendar. Optional. Possible values are:  \n- "opaque" - Default value. The event does block time on the calendar. This is equivalent to setting Show me as to Busy in the Calendar UI. \n- "transparent" - The event does not block time on the calendar. This is equivalent to setting Show me as to Available in the Calendar UI.',
        ),
        'updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Last modification time of the event (as a RFC3339 timestamp). Read-only.'),
        'visibility?': type('string').describe(
          'Visibility of the event. Optional. Possible values are:  \n- "default" - Uses the default visibility for events on the calendar. This is the default value. \n- "public" - The event is public and event details are visible to all readers of the calendar. \n- "private" - The event is private and only event attendees may view event details. \n- "confidential" - The event is private. This value is provided for compatibility reasons.',
        ),
        'workingLocationProperties?': EventWorkingLocationPropertiesSchema,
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
      type({
        calendarId: type('string'),
        eventId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'sendNotifications?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sendUpdates?': type("'all' | 'externalOnly' | 'none'"),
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
      type({
        calendarId: type('string'),
        eventId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'alwaysIncludeEmail?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'conferenceDataVersion?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 1'),
        'maxAttendees?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'sendNotifications?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sendUpdates?': type("'all' | 'externalOnly' | 'none'"),
        'supportsAttachments?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'anyoneCanAddSelf?': type('boolean').describe(
          'Whether anyone can invite themselves to the event (deprecated). Optional. The default is False.',
        ),
        'attachments?': type(EventAttachmentSchema)
          .array()
          .describe(
            'File attachments for the event.\nIn order to modify attachments the supportsAttachments request parameter should be set to true.\nThere can be at most 25 attachments per event,',
          ),
        'attendees?': type(EventAttendeeSchema)
          .array()
          .describe(
            'The attendees of the event. See the Events with attendees guide for more information on scheduling events with other calendar users. Service accounts need to use domain-wide delegation of authority to populate the attendee list.',
          ),
        'attendeesOmitted?': type('boolean').describe(
          "Whether attendees may have been omitted from the event's representation. When retrieving an event, this may be due to a restriction specified by the maxAttendee query parameter. When updating an event, this can be used to only update the participant's response. Optional. The default is False.",
        ),
        'colorId?': type('string').describe(
          'The color of the event. This is an ID referring to an entry in the event section of the colors definition (see the  colors endpoint). Optional.',
        ),
        'conferenceData?': ConferenceDataSchema,
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Creation time of the event (as a RFC3339 timestamp). Read-only.'),
        'creator?': type({
          'displayName?': type('string').describe("The creator's name, if available."),
          'email?': type('string').describe("The creator's email address, if available."),
          'id?': type('string').describe("The creator's Profile ID, if available."),
          'self?': type('boolean').describe(
            'Whether the creator corresponds to the calendar on which this copy of the event appears. Read-only. The default is False.',
          ),
        }).describe('The creator of the event. Read-only.'),
        'description?': type('string').describe(
          'Description of the event. Can contain HTML. Optional.',
        ),
        'end?': EventDateTimeSchema,
        'endTimeUnspecified?': type('boolean').describe(
          'Whether the end time is actually unspecified. An end time is still provided for compatibility reasons, even if this attribute is set to True. The default is False.',
        ),
        'etag?': type('string').describe('ETag of the resource.'),
        'eventType?': type('string').describe(
          'Specific type of the event. This cannot be modified after the event is created. Possible values are:  \n- "default" - A regular event or not further specified. \n- "outOfOffice" - An out-of-office event. \n- "focusTime" - A focus-time event. \n- "workingLocation" - A working location event.  Currently, only "default " and "workingLocation" events can be created using the API. Extended support for other event types will be made available in later releases.',
        ),
        'extendedProperties?': type({
          'private?': type({
            '[string]': type('string').describe(
              'The name of the private property and the corresponding value.',
            ),
          }).describe(
            'Properties that are private to the copy of the event that appears on this calendar.',
          ),
          'shared?': type({
            '[string]': type('string').describe(
              'The name of the shared property and the corresponding value.',
            ),
          }).describe(
            "Properties that are shared between copies of the event on other attendees' calendars.",
          ),
        }).describe('Extended properties of the event.'),
        'focusTimeProperties?': EventFocusTimePropertiesSchema,
        'gadget?': type({
          'display?': type('string').describe(
            'The gadget\'s display mode. Deprecated. Possible values are:  \n- "icon" - The gadget displays next to the event\'s title in the calendar view. \n- "chip" - The gadget displays when the event is clicked.',
          ),
          'height?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            "The gadget's height in pixels. The height must be an integer greater than 0. Optional. Deprecated.",
          ),
          'iconLink?': type('string').describe(
            "The gadget's icon URL. The URL scheme must be HTTPS. Deprecated.",
          ),
          'link?': type('string').describe(
            "The gadget's URL. The URL scheme must be HTTPS. Deprecated.",
          ),
          'preferences?': type({
            '[string]': type('string').describe('The preference name and corresponding value.'),
          }).describe('Preferences.'),
          'title?': type('string').describe("The gadget's title. Deprecated."),
          'type?': type('string').describe("The gadget's type. Deprecated."),
          'width?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            "The gadget's width in pixels. The width must be an integer greater than 0. Optional. Deprecated.",
          ),
        }).describe(
          'A gadget that extends this event. Gadgets are deprecated; this structure is instead only used for returning birthday calendar metadata.',
        ),
        'guestsCanInviteOthers?': type('boolean').describe(
          'Whether attendees other than the organizer can invite others to the event. Optional. The default is True.',
        ),
        'guestsCanModify?': type('boolean').describe(
          'Whether attendees other than the organizer can modify the event. Optional. The default is False.',
        ),
        'guestsCanSeeOtherGuests?': type('boolean').describe(
          "Whether attendees other than the organizer can see who the event's attendees are. Optional. The default is True.",
        ),
        'hangoutLink?': type('string').describe(
          'An absolute link to the Google Hangout associated with this event. Read-only.',
        ),
        'htmlLink?': type('string').describe(
          'An absolute link to this event in the Google Calendar Web UI. Read-only.',
        ),
        'iCalUID?': type('string').describe(
          'Event unique identifier as defined in RFC5545. It is used to uniquely identify events accross calendaring systems and must be supplied when importing events via the import method.\nNote that the iCalUID and the id are not identical and only one of them should be supplied at event creation time. One difference in their semantics is that in recurring events, all occurrences of one event have different ids while they all share the same iCalUIDs. To retrieve an event using its iCalUID, call the events.list method using the iCalUID parameter. To retrieve an event using its id, call the events.get method.',
        ),
        'id?': type('string').describe(
          'Opaque identifier of the event. When creating new single or recurring events, you can specify their IDs. Provided IDs must follow these rules:  \n- characters allowed in the ID are those used in base32hex encoding, i.e. lowercase letters a-v and digits 0-9, see section 3.1.2 in RFC2938 \n- the length of the ID must be between 5 and 1024 characters \n- the ID must be unique per calendar  Due to the globally distributed nature of the system, we cannot guarantee that ID collisions will be detected at event creation time. To minimize the risk of collisions we recommend using an established UUID algorithm such as one described in RFC4122.\nIf you do not specify an ID, it will be automatically generated by the server.\nNote that the icalUID and the id are not identical and only one of them should be supplied at event creation time. One difference in their semantics is that in recurring events, all occurrences of one event have different ids while they all share the same icalUIDs.',
        ),
        'kind?': type('string').describe('Type of the resource ("calendar#event").'),
        'location?': type('string').describe(
          'Geographic location of the event as free-form text. Optional.',
        ),
        'locked?': type('boolean').describe(
          'Whether this is a locked event copy where no changes can be made to the main event fields "summary", "description", "location", "start", "end" or "recurrence". The default is False. Read-Only.',
        ),
        'organizer?': type({
          'displayName?': type('string').describe("The organizer's name, if available."),
          'email?': type('string').describe(
            "The organizer's email address, if available. It must be a valid email address as per RFC5322.",
          ),
          'id?': type('string').describe("The organizer's Profile ID, if available."),
          'self?': type('boolean').describe(
            'Whether the organizer corresponds to the calendar on which this copy of the event appears. Read-only. The default is False.',
          ),
        }).describe(
          'The organizer of the event. If the organizer is also an attendee, this is indicated with a separate entry in attendees with the organizer field set to True. To change the organizer, use the move operation. Read-only, except when importing an event.',
        ),
        'originalStartTime?': EventDateTimeSchema,
        'outOfOfficeProperties?': EventOutOfOfficePropertiesSchema,
        'privateCopy?': type('boolean').describe(
          'If set to True, Event propagation is disabled. Note that it is not the same thing as Private event properties. Optional. Immutable. The default is False.',
        ),
        'recurrence?': type('string[]').describe(
          'List of RRULE, EXRULE, RDATE and EXDATE lines for a recurring event, as specified in RFC5545. Note that DTSTART and DTEND lines are not allowed in this field; event start and end times are specified in the start and end fields. This field is omitted for single events or instances of recurring events.',
        ),
        'recurringEventId?': type('string').describe(
          'For an instance of a recurring event, this is the id of the recurring event to which this instance belongs. Immutable.',
        ),
        'reminders?': type({
          'overrides?': type(EventReminderSchema)
            .array()
            .describe(
              "If the event doesn't use the default reminders, this lists the reminders specific to the event, or, if not set, indicates that no reminders are set for this event. The maximum number of override reminders is 5.",
            ),
          'useDefault?': type('boolean').describe(
            'Whether the default reminders of the calendar apply to the event.',
          ),
        }).describe("Information about the event's reminders for the authenticated user."),
        'sequence?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Sequence number as per iCalendar.',
        ),
        'source?': type({
          'title?': type('string').describe(
            'Title of the source; for example a title of a web page or an email subject.',
          ),
          'url?': type('string').describe(
            'URL of the source pointing to a resource. The URL scheme must be HTTP or HTTPS.',
          ),
        }).describe(
          'Source from which the event was created. For example, a web page, an email message or any document identifiable by an URL with HTTP or HTTPS scheme. Can only be seen or modified by the creator of the event.',
        ),
        'start?': EventDateTimeSchema,
        'status?': type('string').describe(
          'Status of the event. Optional. Possible values are:  \n- "confirmed" - The event is confirmed. This is the default status. \n- "tentative" - The event is tentatively confirmed. \n- "cancelled" - The event is cancelled (deleted). The list method returns cancelled events only on incremental sync (when syncToken or updatedMin are specified) or if the showDeleted flag is set to true. The get method always returns them.\nA cancelled status represents two different states depending on the event type:  \n- Cancelled exceptions of an uncancelled recurring event indicate that this instance should no longer be presented to the user. Clients should store these events for the lifetime of the parent recurring event.\nCancelled exceptions are only guaranteed to have values for the id, recurringEventId and originalStartTime fields populated. The other fields might be empty.  \n- All other cancelled events represent deleted events. Clients should remove their locally synced copies. Such cancelled events will eventually disappear, so do not rely on them being available indefinitely.\nDeleted events are only guaranteed to have the id field populated.   On the organizer\'s calendar, cancelled events continue to expose event details (summary, location, etc.) so that they can be restored (undeleted). Similarly, the events to which the user was invited and that they manually removed continue to provide details. However, incremental sync requests with showDeleted set to false will not return these details.\nIf an event changes its organizer (for example via the move operation) and the original organizer is not on the attendee list, it will leave behind a cancelled event where only the id field is guaranteed to be populated.',
        ),
        'summary?': type('string').describe('Title of the event.'),
        'transparency?': type('string').describe(
          'Whether the event blocks time on the calendar. Optional. Possible values are:  \n- "opaque" - Default value. The event does block time on the calendar. This is equivalent to setting Show me as to Busy in the Calendar UI. \n- "transparent" - The event does not block time on the calendar. This is equivalent to setting Show me as to Available in the Calendar UI.',
        ),
        'updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Last modification time of the event (as a RFC3339 timestamp). Read-only.'),
        'visibility?': type('string').describe(
          'Visibility of the event. Optional. Possible values are:  \n- "default" - Uses the default visibility for events on the calendar. This is the default value. \n- "public" - The event is public and event details are visible to all readers of the calendar. \n- "private" - The event is private and only event attendees may view event details. \n- "confidential" - The event is private. This value is provided for compatibility reasons.',
        ),
        'workingLocationProperties?': EventWorkingLocationPropertiesSchema,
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
      type({
        calendarId: type('string'),
        eventId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'alwaysIncludeEmail?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'maxAttendees?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'originalStart?': type('string'),
        'pageToken?': type('string'),
        'showDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'timeMax?': type('string'),
        'timeMin?': type('string'),
        'timeZone?': type('string'),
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
      type({
        calendarId: type('string'),
        eventId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        destination: type('string'),
        'sendNotifications?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sendUpdates?': type("'all' | 'externalOnly' | 'none'"),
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
        'calendarExpansionMax?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'Maximal number of calendars for which FreeBusy information is to be provided. Optional. Maximum value is 50.',
        ),
        'groupExpansionMax?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'Maximal number of calendar identifiers to be provided for a single group. Optional. An error is returned for a group with more members than this value. Maximum value is 100.',
        ),
        'items?': type(FreeBusyRequestItemSchema)
          .array()
          .describe('List of calendars and/or groups to query.'),
        'timeMax?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The end of the interval for the query formatted as per RFC3339.'),
        'timeMin?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The start of the interval for the query formatted as per RFC3339.'),
        'timeZone?': type('string').describe(
          'Time zone used in the response. Optional. The default is UTC.',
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
        'showHidden?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'syncToken?': type('string'),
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
        'description?': type('string').describe(
          'Description of the calendar. Optional. Read-only.',
        ),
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
        }).describe(
          'The notifications that the authenticated user is receiving for this calendar.',
        ),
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
        'showHidden?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
        'description?': type('string').describe(
          'Description of the calendar. Optional. Read-only.',
        ),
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
        }).describe(
          'The notifications that the authenticated user is receiving for this calendar.',
        ),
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
        'description?': type('string').describe(
          'Description of the calendar. Optional. Read-only.',
        ),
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
        }).describe(
          'The notifications that the authenticated user is receiving for this calendar.',
        ),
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
    .output(SettingSchema),
}
