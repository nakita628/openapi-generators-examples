import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListAppInstanceUsersResponseSchema } from '../components'

export const getAppInstanceUsersAppInstanceArn = os
  .route({
    method: 'GET',
    path: '/app-instance-users#app-instance-arn',
    description:
      'List all <code>AppInstanceUsers</code> created under a single <code>AppInstance</code>. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      'app-instance-arn': v.pipe(
        v.string(),
        v.regex(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        ),
        v.minCodePoints(5),
        v.maxCodePoints(1600),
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
    }),
  )
  .output(ListAppInstanceUsersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
