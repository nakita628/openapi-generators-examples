import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListChannelMembershipsForAppInstanceUserResponseSchema } from '../components'

export const getChannelsScopeAppInstanceUserMemberships = os
  .route({
    method: 'GET',
    path: '/channels#scope=app-instance-user-memberships',
    description:
      '<p> Lists all channels that a particular <code>AppInstanceUser</code> is a part of. Only an <code>AppInstanceAdmin</code> can call the API with a user ARN that is not their own. </p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      'app-instance-user-arn': v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          ),
          v.minCodePoints(5),
          v.maxCodePoints(1600),
        ),
      ),
      'max-results': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(50),
        ),
      ),
      'next-token': v.optional(
        v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(0), v.maxCodePoints(2048)),
      ),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      scope: v.literal('app-instance-user-memberships'),
    }),
  )
  .output(ListChannelMembershipsForAppInstanceUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
