import { os } from '@orpc/server'
import * as v from 'valibot'
import { StringSchema } from '../components'

export const getActionModifyClusterIamRoles = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyClusterIamRoles',
    description:
      '<p>Modifies the list of Identity and Access Management (IAM) roles that can be used by the cluster to access other Amazon Web Services services.</p> <p>The maximum number of IAM roles that you can associate is subject to a quota. For more information, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/amazon-redshift-limits.html">Quotas and limits</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ClusterIdentifier: v.pipe(v.string(), v.maxCodePoints(2147483647)),
      AddIamRoles: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([StringSchema, v.any()])),
        ),
      ),
      RemoveIamRoles: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([StringSchema, v.any()])),
        ),
      ),
      DefaultIamRoleArn: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
      Action: v.literal('ModifyClusterIamRoles'),
      Version: v.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyClusterIamRoles = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyClusterIamRoles',
    description:
      '<p>Modifies the list of Identity and Access Management (IAM) roles that can be used by the cluster to access other Amazon Web Services services.</p> <p>The maximum number of IAM roles that you can associate is subject to a quota. For more information, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/amazon-redshift-limits.html">Quotas and limits</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('ModifyClusterIamRoles'), Version: v.literal('2012-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
