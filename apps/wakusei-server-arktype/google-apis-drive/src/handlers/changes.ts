import { os } from '@orpc/server'
import { type } from 'arktype'
import { ChangeListSchema, ChannelSchema, StartPageTokenSchema } from '../components'

export const getChanges = os
  .route({
    method: 'GET',
    path: '/changes',
    tags: ['changes'],
    description: 'Lists the changes for a user or shared drive.',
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
      pageToken: type('string'),
      'driveId?': type('string'),
      'includeCorpusRemovals?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'includeItemsFromAllDrives?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'includeLabels?': type('string'),
      'includePermissionsForView?': type('string'),
      'includeRemoved?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeTeamDriveItems?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'restrictToMyDrive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'spaces?': type('string'),
      'supportsAllDrives?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'supportsTeamDrives?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'teamDriveId?': type('string'),
    }),
  )
  .output(ChangeListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChangesStartPageToken = os
  .route({
    method: 'GET',
    path: '/changes/startPageToken',
    tags: ['changes'],
    description: 'Gets the starting pageToken for listing future changes.',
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
      'driveId?': type('string'),
      'supportsAllDrives?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'supportsTeamDrives?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'teamDriveId?': type('string'),
    }),
  )
  .output(StartPageTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChangesWatch = os
  .route({
    method: 'POST',
    path: '/changes/watch',
    tags: ['changes'],
    description:
      'Subscribes to changes for a user. To use this method, you must include the pageToken query parameter.',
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
      pageToken: type('string'),
      'driveId?': type('string'),
      'includeCorpusRemovals?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'includeItemsFromAllDrives?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'includeLabels?': type('string'),
      'includePermissionsForView?': type('string'),
      'includeRemoved?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeTeamDriveItems?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'restrictToMyDrive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'spaces?': type('string'),
      'supportsAllDrives?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'supportsTeamDrives?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'teamDriveId?': type('string'),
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
  .output(ChannelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
