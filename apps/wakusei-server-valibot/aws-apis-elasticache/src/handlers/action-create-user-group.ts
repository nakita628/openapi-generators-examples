import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      UserGroupId: v.string(),
      Engine: v.pipe(v.string(), v.regex(/[a-zA-Z]*/)),
      UserIds: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(UserIdSchema),
          v.minLength(1),
        ),
      ),
      Tags: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([TagSchema, v.any()])),
        ),
      ),
      Action: v.literal('CreateUserGroup'),
      Version: v.literal('2015-02-02'),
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
  .input(v.object({ Action: v.literal('CreateUserGroup'), Version: v.literal('2015-02-02') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
