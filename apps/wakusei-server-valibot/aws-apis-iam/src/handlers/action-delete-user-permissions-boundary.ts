import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteUserPermissionsBoundary = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteUserPermissionsBoundary',
    description:
      '<p>Deletes the permissions boundary for the specified IAM user.</p> <important> <p>Deleting the permissions boundary for a user might increase its permissions by allowing the user to perform all the actions granted in its permissions policies. </p> </important>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      UserName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
      Action: v.literal('DeleteUserPermissionsBoundary'),
      Version: v.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteUserPermissionsBoundary = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteUserPermissionsBoundary',
    description:
      '<p>Deletes the permissions boundary for the specified IAM user.</p> <important> <p>Deleting the permissions boundary for a user might increase its permissions by allowing the user to perform all the actions granted in its permissions policies. </p> </important>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('DeleteUserPermissionsBoundary'),
      Version: v.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
