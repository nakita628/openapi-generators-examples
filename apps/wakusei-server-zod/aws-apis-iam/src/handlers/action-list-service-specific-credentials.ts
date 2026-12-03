import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionListServiceSpecificCredentials = os
  .route({
    method: 'GET',
    path: '/#Action=ListServiceSpecificCredentials',
    description:
      'Returns information about the service-specific credentials associated with the specified IAM user. If none exists, the operation returns an empty list. The service-specific credentials returned by this operation are used only for authenticating the IAM user to a specific service. For more information about using service-specific credentials to authenticate to an Amazon Web Services service, see <a href="https://docs.aws.amazon.com/codecommit/latest/userguide/setting-up-gc.html">Set up service-specific credentials</a> in the CodeCommit User Guide.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      UserName: z
        .string()
        .regex(/[\w+=,.@-]+/)
        .min(1)
        .max(64)
        .exactOptional(),
      ServiceName: z.string().exactOptional(),
      Action: z.literal('ListServiceSpecificCredentials'),
      Version: z.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionListServiceSpecificCredentials = os
  .route({
    method: 'POST',
    path: '/#Action=ListServiceSpecificCredentials',
    description:
      'Returns information about the service-specific credentials associated with the specified IAM user. If none exists, the operation returns an empty list. The service-specific credentials returned by this operation are used only for authenticating the IAM user to a specific service. For more information about using service-specific credentials to authenticate to an Amazon Web Services service, see <a href="https://docs.aws.amazon.com/codecommit/latest/userguide/setting-up-gc.html">Set up service-specific credentials</a> in the CodeCommit User Guide.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('ListServiceSpecificCredentials'),
      Version: z.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
