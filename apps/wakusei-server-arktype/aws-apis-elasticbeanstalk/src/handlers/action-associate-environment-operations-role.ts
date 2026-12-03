import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionAssociateEnvironmentOperationsRole = os
  .route({
    method: 'GET',
    path: '/#Action=AssociateEnvironmentOperationsRole',
    description:
      'Add or change the operations role used by an environment. After this call is made, Elastic Beanstalk uses the associated operations role for permissions to downstream services during subsequent calls acting on this environment. For more information, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/iam-operationsrole.html">Operations roles</a> in the <i>AWS Elastic Beanstalk Developer Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    type({
      EnvironmentName: type('string')
        .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
      OperationsRole: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      Action: type("'AssociateEnvironmentOperationsRole'"),
      Version: type("'2010-12-01'"),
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
    type({ Action: type("'AssociateEnvironmentOperationsRole'"), Version: type("'2010-12-01'") }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
