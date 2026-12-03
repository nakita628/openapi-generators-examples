import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CreateChannelStreamScheduleSegmentResponseSchema,
  GetChannelStreamScheduleResponseSchema,
  UpdateChannelStreamScheduleSegmentResponseSchema,
} from '../components'

export const getSchedule = os
  .route({
    method: 'GET',
    path: '/schedule',
    tags: ['Schedule'],
    summary: 'Gets the broadcaster’s streaming schedule.',
    description:
      'Gets the broadcaster’s streaming schedule. You can get the entire schedule or specific segments of the schedule. [Learn More](https://help.twitch.tv/s/article/channel-page-setup#Schedule)\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
    successDescription: 'Successfully retrieved the broadcaster’s streaming schedule.',
  })
  .input(
    v.object({
      broadcaster_id: v.string(),
      id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      start_time: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      utc_offset: v.optional(v.string()),
      first: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      after: v.optional(v.string()),
    }),
  )
  .output(GetChannelStreamScheduleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getScheduleIcalendar = os
  .route({
    method: 'GET',
    path: '/schedule/icalendar',
    tags: ['Schedule'],
    summary: 'Gets the broadcaster’s streaming schedule as an iCalendar.',
    description:
      'Gets the broadcaster’s streaming schedule as an [iCalendar](https://datatracker.ietf.org/doc/html/rfc5545).\n\n__Authorization:__\n\nThe Client-Id and Authorization headers are not required.\n\n__Response Body:__\n\nThe response body contains the iCalendar data (see [RFC5545](https://datatracker.ietf.org/doc/html/rfc5545)).\n\nThe Content-Type response header is set to `text/calendar`.',
    successDescription: 'Successfully retrieved the broadcaster’s schedule as an iCalendar.',
  })
  .input(v.object({ broadcaster_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchScheduleSettings = os
  .route({
    method: 'PATCH',
    path: '/schedule/settings',
    tags: ['Schedule'],
    summary: 'Updates the broadcaster’s schedule settings, such as scheduling a vacation.',
    description:
      'Updates the broadcaster’s schedule settings, such as scheduling a vacation.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:schedule** scope.',
    successStatus: 204,
    successDescription:
      "Successfully updated the broadcaster’s schedule settings.\n\n__Examples__\n\n_Request:_\n\nSchedules the broadcaster’s vacation.\n\n```bash\ncurl -X PATCH 'https://api.twitch.tv/helix/schedule/settings?broadcaster_id=141981764&is_vacation_enabled=true&vacation_start_time=2021-05-16T00:00:00Z&vacation_end_time=2021-05-23T00:00:00Z&timezone=America/New_York' \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
  })
  .input(
    v.object({
      broadcaster_id: v.string(),
      is_vacation_enabled: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      vacation_start_time: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      vacation_end_time: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      timezone: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postScheduleSegment = os
  .route({
    method: 'POST',
    path: '/schedule/segment',
    tags: ['Schedule'],
    summary: 'Adds a single or recurring broadcast to the broadcaster’s streaming schedule.',
    description:
      'Adds a single or recurring broadcast to the broadcaster’s streaming schedule. For information about scheduling broadcasts, see [Stream Schedule](https://help.twitch.tv/s/article/channel-page-setup#Schedule).\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:schedule** scope.',
    successDescription: 'Successfully added the broadcast segment.',
  })
  .input(
    v.object({
      broadcaster_id: v.string(),
      start_time: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time that the broadcast segment starts. Specify the date and time in RFC3339 format (for example, 2021-07-01T18:00:00Z).',
        ),
      ),
      timezone: v.pipe(
        v.string(),
        v.description(
          'The time zone where the broadcast takes place. Specify the time zone using [IANA time zone database](https://www.iana.org/time-zones) format (for example, America/New\\_York).',
        ),
      ),
      duration: v.pipe(
        v.string(),
        v.description(
          'The length of time, in minutes, that the broadcast is scheduled to run. The duration must be in the range 30 through 1380 (23 hours).',
        ),
      ),
      is_recurring: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'A Boolean value that determines whether the broadcast recurs weekly. Is **true** if the broadcast recurs weekly. Only partners and affiliates may add non-recurring broadcasts.',
          ),
        ),
      ),
      category_id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The ID of the category that best represents the broadcast’s content. To get the category ID, use the [Search Categories](https://dev.twitch.tv/docs/api/reference#search-categories) endpoint.',
          ),
        ),
      ),
      title: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The broadcast’s title. The title may contain a maximum of 140 characters.',
          ),
        ),
      ),
    }),
  )
  .output(CreateChannelStreamScheduleSegmentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteScheduleSegment = os
  .route({
    method: 'DELETE',
    path: '/schedule/segment',
    tags: ['Schedule'],
    summary: 'Deletes a broadcast from the broadcaster’s streaming schedule.',
    description:
      'Removes a broadcast segment from the broadcaster’s streaming schedule.\n\n**NOTE**: For recurring segments, removing a segment removes all segments in the recurring schedule.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:schedule** scope.',
    successStatus: 204,
    successDescription:
      "Successfully removed the broadcast segment.\n\n__Examples__\n\n_Request:_\n\nRemoves the segment from the broadcaster’s streaming schedule.\n\n```bash\ncurl -X DELETE 'https://api.twitch.tv/helix/schedule/segment?broadcaster_id=141981764&id=eyJzZWdtZW50SUQiOiI4Y2EwN2E2NC0xYTZkLTRjYWItYWE5Ni0xNjIyYzNjYWUzZDkiLCJpc29ZZWFyIjoyMDIxLCJpc29XZWVrIjoyMX0=' \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
  })
  .input(v.object({ broadcaster_id: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchScheduleSegment = os
  .route({
    method: 'PATCH',
    path: '/schedule/segment',
    tags: ['Schedule'],
    summary: 'Updates a scheduled broadcast segment.',
    description:
      'Updates a scheduled broadcast segment.\n\nFor recurring segments, updating a segment’s title, category, duration, and timezone, changes all segments in the recurring schedule, not just the specified segment.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:schedule** scope.',
    successDescription: 'Successfully updated the broadcast segment.',
  })
  .input(
    v.object({
      broadcaster_id: v.string(),
      id: v.string(),
      start_time: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The date and time that the broadcast segment starts. Specify the date and time in RFC3339 format (for example, 2022-08-02T06:00:00Z).  \n  \n**NOTE**: Only partners and affiliates may update a broadcast’s start time and only for non-recurring segments.',
          ),
        ),
      ),
      duration: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The length of time, in minutes, that the broadcast is scheduled to run. The duration must be in the range 30 through 1380 (23 hours).',
          ),
        ),
      ),
      category_id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The ID of the category that best represents the broadcast’s content. To get the category ID, use the [Search Categories](https://dev.twitch.tv/docs/api/reference#search-categories) endpoint.',
          ),
        ),
      ),
      title: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The broadcast’s title. The title may contain a maximum of 140 characters.',
          ),
        ),
      ),
      is_canceled: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'A Boolean value that indicates whether the broadcast is canceled. Set to **true** to cancel the segment.  \n  \n**NOTE**: For recurring segments, the API cancels the first segment after the current UTC date and time and not the specified segment (unless the specified segment is the next segment after the current UTC date and time).',
          ),
        ),
      ),
      timezone: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The time zone where the broadcast takes place. Specify the time zone using [IANA time zone database](https://www.iana.org/time-zones) format (for example, America/New\\_York).',
          ),
        ),
      ),
    }),
  )
  .output(UpdateChannelStreamScheduleSegmentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
