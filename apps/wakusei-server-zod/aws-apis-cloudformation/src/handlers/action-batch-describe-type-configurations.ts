import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      TypeConfigurationIdentifiers: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(TypeConfigurationIdentifierSchema).min(1),
      ),
      Action: z.literal('BatchDescribeTypeConfigurations'),
      Version: z.literal('2010-05-15'),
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
  .input(
    z.object({
      Action: z.literal('BatchDescribeTypeConfigurations'),
      Version: z.literal('2010-05-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
