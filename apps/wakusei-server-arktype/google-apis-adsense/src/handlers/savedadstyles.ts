import { os } from '@orpc/server'
import { type } from 'arktype'
import { SavedAdStyleSchema, SavedAdStylesSchema } from '../components'

export const getSavedadstyles = os
  .route({
    method: 'GET',
    path: '/savedadstyles',
    tags: ['savedadstyles'],
    description: "List all saved ad styles in the user's account.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      'alt?': type("'csv' | 'json'"),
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
        .to('number.integer >= 0 & number.integer <= 10000'),
      'pageToken?': type('string'),
    }),
  )
  .output(SavedAdStylesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSavedadstylesSavedAdStyleId = os
  .route({
    method: 'GET',
    path: '/savedadstyles/{savedAdStyleId}',
    tags: ['savedadstyles'],
    description: "Get a specific saved ad style from the user's account.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      savedAdStyleId: type('string'),
      'alt?': type("'csv' | 'json'"),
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
  .output(SavedAdStyleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
