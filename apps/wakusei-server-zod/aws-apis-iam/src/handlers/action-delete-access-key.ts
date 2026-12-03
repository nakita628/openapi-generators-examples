import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteAccessKey = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteAccessKey',
    description:
      '<p>Deletes the access key pair associated with the specified IAM user.</p> <p>If you do not specify a user name, IAM determines the user name implicitly based on the Amazon Web Services access key ID signing the request. This operation works for access keys under the Amazon Web Services account. Consequently, you can use this operation to manage Amazon Web Services account root user credentials even if the Amazon Web Services account has no associated users.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      UserName: z
        .string()
        .regex(/[\w+=,.@-]+/)
        .min(1)
        .max(128)
        .exactOptional(),
      AccessKeyId: z.string().regex(/[\w]+/).min(16).max(128),
      Action: z.literal('DeleteAccessKey'),
      Version: z.literal('2010-05-08'),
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
  .input(z.object({ Action: z.literal('DeleteAccessKey'), Version: z.literal('2010-05-08') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
