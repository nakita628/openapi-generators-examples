import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDescribeAuthenticationProfiles = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeAuthenticationProfiles',
    description: 'Describes an authentication profile.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      AuthenticationProfileName: z
        .string()
        .regex(/^[a-zA-Z0-9\-]+$/)
        .max(63)
        .exactOptional(),
      Action: z.literal('DescribeAuthenticationProfiles'),
      Version: z.literal('2012-12-01'),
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
    z.object({
      Action: z.literal('DescribeAuthenticationProfiles'),
      Version: z.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
