import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDisassociateEnvironmentOperationsRole = os
  .route({
    method: 'GET',
    path: '/#Action=DisassociateEnvironmentOperationsRole',
    description:
      'Disassociate the operations role from an environment. After this call is made, Elastic Beanstalk uses the caller\'s permissions for permissions to downstream services during subsequent calls acting on this environment. For more information, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/iam-operationsrole.html">Operations roles</a> in the <i>AWS Elastic Beanstalk Developer Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      EnvironmentName: z.string().min(4).max(40),
      Action: z.literal('DisassociateEnvironmentOperationsRole'),
      Version: z.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDisassociateEnvironmentOperationsRole = os
  .route({
    method: 'POST',
    path: '/#Action=DisassociateEnvironmentOperationsRole',
    description:
      'Disassociate the operations role from an environment. After this call is made, Elastic Beanstalk uses the caller\'s permissions for permissions to downstream services during subsequent calls acting on this environment. For more information, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/iam-operationsrole.html">Operations roles</a> in the <i>AWS Elastic Beanstalk Developer Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('DisassociateEnvironmentOperationsRole'),
      Version: z.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
