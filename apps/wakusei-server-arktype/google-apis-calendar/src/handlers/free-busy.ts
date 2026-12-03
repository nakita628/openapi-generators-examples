import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .output(FreeBusyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
