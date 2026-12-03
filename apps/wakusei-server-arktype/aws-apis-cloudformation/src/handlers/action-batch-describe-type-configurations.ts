import { os } from '@orpc/server'
import { type } from 'arktype'
import { TypeConfigurationIdentifierSchema } from '../components'

export const getActionBatchDescribeTypeConfigurations = os
  .route({
    method: 'GET',
    path: '/#Action=BatchDescribeTypeConfigurations',
    description:
      '<p>Returns configuration data for the specified CloudFormation extensions, from the CloudFormation registry for the account and Region.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-register.html#registry-set-configuration">Configuring extensions at the account level</a> in the <i>CloudFormation User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      TypeConfigurationIdentifiers: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TypeConfigurationIdentifierSchema).array()).and(type('unknown[] >= 1')),
      ),
      Action: type("'BatchDescribeTypeConfigurations'"),
      Version: type("'2010-05-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionBatchDescribeTypeConfigurations = os
  .route({
    method: 'POST',
    path: '/#Action=BatchDescribeTypeConfigurations',
    description:
      '<p>Returns configuration data for the specified CloudFormation extensions, from the CloudFormation registry for the account and Region.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-register.html#registry-set-configuration">Configuring extensions at the account level</a> in the <i>CloudFormation User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'BatchDescribeTypeConfigurations'"), Version: type("'2010-05-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
