import { os } from '@orpc/server'
import * as v from 'valibot'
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
      deletionRequestTime: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'This marks the point in time for which all user data before should be deleted',
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      firebaseProjectId: v.optional(v.pipe(v.string(), v.description('Firebase Project Id'))),
      id: v.optional(
        v.pipe(
          v.partial(
            v.object({
              type: v.pipe(v.string(), v.description('Type of user')),
              userId: v.pipe(v.string(), v.description("The User's id")),
            }),
          ),
          v.description('User ID.'),
        ),
      ),
      kind: v.optional(
        v.pipe(
          v.optional(v.string(), 'analytics#userDeletionRequest'),
          v.description('Value is "analytics#userDeletionRequest".'),
        ),
      ),
      propertyId: v.optional(v.pipe(v.string(), v.description('Property ID'))),
      webPropertyId: v.optional(
        v.pipe(v.string(), v.description('Web property ID of the form UA-XXXXX-YY.')),
      ),
    }),
  )
  .output(UserDeletionRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
