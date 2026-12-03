import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      'app-instance-arn': z
        .string()
        .regex(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        )
        .min(5)
        .max(1600),
      'max-results': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(50),
        )
        .exactOptional(),
      'next-token': z.string().regex(/.*/).min(0).max(2048).exactOptional(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
  )
  .output(ListAppInstanceUsersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
