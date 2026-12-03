import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDisassociateEnvironmentOperationsRole = os
  .route({
    method: 'GET',
    path: '/#Action=DisassociateEnvironmentOperationsRole',
    description:
      'Disassociate the operations role from an environment. After this call is made, Elastic Beanstalk uses the caller\'s permissions for permissions to downstream services during subsequent calls acting on this environment. For more information, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/iam-operationsrole.html">Operations roles</a> in the <i>AWS Elastic Beanstalk Developer Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    type({
      EnvironmentName: type('string')
        .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
      Action: type("'DisassociateEnvironmentOperationsRole'"),
      Version: type("'2010-12-01'"),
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
    type({
      Action: type("'DisassociateEnvironmentOperationsRole'"),
      Version: type("'2010-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
