import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      ParameterGroupName: v.pipe(v.string(), v.maxCodePoints(2147483647)),
      Parameters: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.intersect([ParameterSchema, v.any()])),
      ),
      Action: v.literal('ModifyClusterParameterGroup'),
      Version: v.literal('2012-12-01'),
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
    v.object({
      Action: v.literal('ModifyClusterParameterGroup'),
      Version: v.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
