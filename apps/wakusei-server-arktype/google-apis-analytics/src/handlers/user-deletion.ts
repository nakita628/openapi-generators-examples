import { os } from '@orpc/server'
import { type } from 'arktype'
import { UserDeletionRequestSchema } from '../components'

export const postUserDeletionUserDeletionRequestsUpsert = os
  .route({
    method: 'POST',
    path: '/userDeletion/userDeletionRequests:upsert',
    tags: ['userDeletion'],
    description: 'Insert or update a user deletion requests.',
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
      'deletionRequestTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('This marks the point in time for which all user data before should be deleted'),
      'firebaseProjectId?': type('string').describe('Firebase Project Id'),
      'id?': type({
        'type?': type('string').describe('Type of user'),
        'userId?': type('string').describe("The User's id"),
      }).describe('User ID.'),
      'kind?': type('string').describe('Value is "analytics#userDeletionRequest".'),
      'propertyId?': type('string').describe('Property ID'),
      'webPropertyId?': type('string').describe('Web property ID of the form UA-XXXXX-YY.'),
    }),
  )
  .output(UserDeletionRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
