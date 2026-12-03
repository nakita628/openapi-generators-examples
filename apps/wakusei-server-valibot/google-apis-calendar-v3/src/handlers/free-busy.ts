import { os } from '@orpc/server'
import * as v from 'valibot'
import { FreeBusyRequestItemSchema, FreeBusyResponseSchema } from '../components'

export const postFreeBusy = os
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
  .output(FreeBusyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
