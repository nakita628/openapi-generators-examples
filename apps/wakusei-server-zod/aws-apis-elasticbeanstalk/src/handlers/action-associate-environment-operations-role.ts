import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionAssociateEnvironmentOperationsRole = os
  .route({
    method: 'GET',
    path: '/#Action=AssociateEnvironmentOperationsRole',
    description:
      'Add or change the operations role used by an environment. After this call is made, Elastic Beanstalk uses the associated operations role for permissions to downstream services during subsequent calls acting on this environment. For more information, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/iam-operationsrole.html">Operations roles</a> in the <i>AWS Elastic Beanstalk Developer Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      EnvironmentName: z.string().min(4).max(40),
      OperationsRole: z.string().min(1).max(256),
      Action: z.literal('AssociateEnvironmentOperationsRole'),
      Version: z.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionAssociateEnvironmentOperationsRole = os
  .route({
    method: 'POST',
    path: '/#Action=AssociateEnvironmentOperationsRole',
    description:
      'Add or change the operations role used by an environment. After this call is made, Elastic Beanstalk uses the associated operations role for permissions to downstream services during subsequent calls acting on this environment. For more information, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/iam-operationsrole.html">Operations roles</a> in the <i>AWS Elastic Beanstalk Developer Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('AssociateEnvironmentOperationsRole'),
      Version: z.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
