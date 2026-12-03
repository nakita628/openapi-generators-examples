import { os } from '@orpc/server'
import * as z from 'zod'
import { ParameterSchema } from '../components'

export const getActionModifyClusterParameterGroup = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyClusterParameterGroup',
    description:
      '<p>Modifies the parameters of a parameter group. For the parameters parameter, it can\'t contain ASCII characters.</p> <p> For more information about parameters and parameter groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-parameter-groups.html">Amazon Redshift Parameter Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ParameterGroupName: z.string().max(2147483647),
      Parameters: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(ParameterSchema, z.any())),
      ),
      Action: z.literal('ModifyClusterParameterGroup'),
      Version: z.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyClusterParameterGroup = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyClusterParameterGroup',
    description:
      '<p>Modifies the parameters of a parameter group. For the parameters parameter, it can\'t contain ASCII characters.</p> <p> For more information about parameters and parameter groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-parameter-groups.html">Amazon Redshift Parameter Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('ModifyClusterParameterGroup'),
      Version: z.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
