import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionCreateServiceLinkedRole = os
  .route({
    method: 'GET',
    path: '/#Action=CreateServiceLinkedRole',
    description:
      '<p>Creates an IAM role that is linked to a specific Amazon Web Services service. The service controls the attached policies and when the role can be deleted. This helps ensure that the service is not broken by an unexpectedly changed or deleted role, which could put your Amazon Web Services resources into an unknown state. Allowing the service to control the role helps improve service stability and proper cleanup when a service and its role are no longer needed. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/using-service-linked-roles.html">Using service-linked roles</a> in the <i>IAM User Guide</i>. </p> <p>To attach a policy to this service-linked role, you must make the request using the Amazon Web Services service that depends on this role.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      AWSServiceName: z
        .string()
        .regex(/[\w+=,.@-]+/)
        .min(1)
        .max(128),
      Description: z
        .string()
        .regex(/[\u0009\u000A\u000D\u0020-\u007E\u00A1-\u00FF]*/)
        .max(1000)
        .exactOptional(),
      CustomSuffix: z
        .string()
        .regex(/[\w+=,.@-]+/)
        .min(1)
        .max(64)
        .exactOptional(),
      Action: z.literal('CreateServiceLinkedRole'),
      Version: z.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateServiceLinkedRole = os
  .route({
    method: 'POST',
    path: '/#Action=CreateServiceLinkedRole',
    description:
      '<p>Creates an IAM role that is linked to a specific Amazon Web Services service. The service controls the attached policies and when the role can be deleted. This helps ensure that the service is not broken by an unexpectedly changed or deleted role, which could put your Amazon Web Services resources into an unknown state. Allowing the service to control the role helps improve service stability and proper cleanup when a service and its role are no longer needed. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/using-service-linked-roles.html">Using service-linked roles</a> in the <i>IAM User Guide</i>. </p> <p>To attach a policy to this service-linked role, you must make the request using the Amazon Web Services service that depends on this role.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('CreateServiceLinkedRole'), Version: z.literal('2010-05-08') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
