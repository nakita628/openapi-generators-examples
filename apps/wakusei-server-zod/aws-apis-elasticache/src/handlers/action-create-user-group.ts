import { os } from '@orpc/server'
import * as z from 'zod'
import { TagSchema, UserIdSchema } from '../components'

export const getActionCreateUserGroup = os
  .route({
    method: 'GET',
    path: '/#Action=CreateUserGroup',
    description:
      'For Redis engine version 6.0 onwards: Creates a Redis user group. For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Clusters.RBAC.html">Using Role Based Access Control (RBAC)</a> ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      UserGroupId: z.string(),
      Engine: z.string().regex(/[a-zA-Z]*/),
      UserIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(UserIdSchema).min(1),
        )
        .exactOptional(),
      Tags: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(TagSchema, z.any())),
        )
        .exactOptional(),
      Action: z.literal('CreateUserGroup'),
      Version: z.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateUserGroup = os
  .route({
    method: 'POST',
    path: '/#Action=CreateUserGroup',
    description:
      'For Redis engine version 6.0 onwards: Creates a Redis user group. For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Clusters.RBAC.html">Using Role Based Access Control (RBAC)</a> ',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('CreateUserGroup'), Version: z.literal('2015-02-02') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
