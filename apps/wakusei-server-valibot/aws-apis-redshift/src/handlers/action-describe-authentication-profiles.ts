import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDescribeAuthenticationProfiles = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeAuthenticationProfiles',
    description: 'Describes an authentication profile.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      AuthenticationProfileName: v.optional(
        v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-]+$/), v.maxCodePoints(63)),
      ),
      Action: v.literal('DescribeAuthenticationProfiles'),
      Version: v.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeAuthenticationProfiles = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeAuthenticationProfiles',
    description: 'Describes an authentication profile.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('DescribeAuthenticationProfiles'),
      Version: v.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
