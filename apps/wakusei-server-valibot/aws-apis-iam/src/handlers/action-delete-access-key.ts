import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteAccessKey = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteAccessKey',
    description:
      '<p>Deletes the access key pair associated with the specified IAM user.</p> <p>If you do not specify a user name, IAM determines the user name implicitly based on the Amazon Web Services access key ID signing the request. This operation works for access keys under the Amazon Web Services account. Consequently, you can use this operation to manage Amazon Web Services account root user credentials even if the Amazon Web Services account has no associated users.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      UserName: v.optional(
        v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
      ),
      AccessKeyId: v.pipe(v.string(), v.regex(/[\w]+/), v.minCodePoints(16), v.maxCodePoints(128)),
      Action: v.literal('DeleteAccessKey'),
      Version: v.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteAccessKey = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteAccessKey',
    description:
      '<p>Deletes the access key pair associated with the specified IAM user.</p> <p>If you do not specify a user name, IAM determines the user name implicitly based on the Amazon Web Services access key ID signing the request. This operation works for access keys under the Amazon Web Services account. Consequently, you can use this operation to manage Amazon Web Services account root user credentials even if the Amazon Web Services account has no associated users.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('DeleteAccessKey'), Version: v.literal('2010-05-08') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
