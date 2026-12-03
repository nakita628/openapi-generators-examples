import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionAssociateEnvironmentOperationsRole = os
  .route({
    method: 'GET',
    path: '/#Action=AssociateEnvironmentOperationsRole',
    description:
      'Add or change the operations role used by an environment. After this call is made, Elastic Beanstalk uses the associated operations role for permissions to downstream services during subsequent calls acting on this environment. For more information, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/iam-operationsrole.html">Operations roles</a> in the <i>AWS Elastic Beanstalk Developer Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      EnvironmentName: v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40)),
      OperationsRole: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      Action: v.literal('AssociateEnvironmentOperationsRole'),
      Version: v.literal('2010-12-01'),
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
    v.object({
      Action: v.literal('AssociateEnvironmentOperationsRole'),
      Version: v.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
