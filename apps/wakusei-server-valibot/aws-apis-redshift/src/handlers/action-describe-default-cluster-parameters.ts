import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDescribeDefaultClusterParameters = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeDefaultClusterParameters',
    description:
      '<p>Returns a list of parameter settings for the specified parameter group family.</p> <p> For more information about parameters and parameter groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-parameter-groups.html">Amazon Redshift Parameter Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ParameterGroupFamily: v.pipe(v.string(), v.maxCodePoints(2147483647)),
      MaxRecords: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      Marker: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
      Action: v.literal('DescribeDefaultClusterParameters'),
      Version: v.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeDefaultClusterParameters = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeDefaultClusterParameters',
    description:
      '<p>Returns a list of parameter settings for the specified parameter group family.</p> <p> For more information about parameters and parameter groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-parameter-groups.html">Amazon Redshift Parameter Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxRecords: v.optional(v.string()),
      Marker: v.optional(v.string()),
      Action: v.literal('DescribeDefaultClusterParameters'),
      Version: v.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
