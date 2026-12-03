import { os } from '@orpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

export const getActionModifyCluster = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyCluster',
    description:
      '<p>Modifies the settings for a cluster.</p> <p>You can also change node type and the number of nodes to scale up or down the cluster. When resizing a cluster, you must specify both the number of nodes and the node type even if one of the parameters does not change.</p> <p>You can add another security or parameter group, or change the admin user password. Resetting a cluster password or modifying the security groups associated with a cluster do not need a reboot. However, modifying a parameter group requires a reboot for parameters to take effect. For more information about managing clusters, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-clusters.html">Amazon Redshift Clusters</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ClusterIdentifier: z.string().max(2147483647),
      ClusterType: z.string().max(2147483647).exactOptional(),
      NodeType: z.string().max(2147483647).exactOptional(),
      NumberOfNodes: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      ClusterSecurityGroups: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(StringSchema, z.any())),
        )
        .exactOptional(),
      VpcSecurityGroupIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(StringSchema, z.any())),
        )
        .exactOptional(),
      MasterUserPassword: z.string().max(2147483647).exactOptional(),
      ClusterParameterGroupName: z.string().max(2147483647).exactOptional(),
      AutomatedSnapshotRetentionPeriod: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      ManualSnapshotRetentionPeriod: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      PreferredMaintenanceWindow: z.string().max(2147483647).exactOptional(),
      ClusterVersion: z.string().max(2147483647).exactOptional(),
      AllowVersionUpgrade: z.stringbool().exactOptional(),
      HsmClientCertificateIdentifier: z.string().max(2147483647).exactOptional(),
      HsmConfigurationIdentifier: z.string().max(2147483647).exactOptional(),
      NewClusterIdentifier: z.string().max(2147483647).exactOptional(),
      PubliclyAccessible: z.stringbool().exactOptional(),
      ElasticIp: z.string().max(2147483647).exactOptional(),
      EnhancedVpcRouting: z.stringbool().exactOptional(),
      MaintenanceTrackName: z.string().max(2147483647).exactOptional(),
      Encrypted: z.stringbool().exactOptional(),
      KmsKeyId: z.string().max(2147483647).exactOptional(),
      AvailabilityZoneRelocation: z.stringbool().exactOptional(),
      AvailabilityZone: z.string().max(2147483647).exactOptional(),
      Port: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      Action: z.literal('ModifyCluster'),
      Version: z.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyCluster = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyCluster',
    description:
      '<p>Modifies the settings for a cluster.</p> <p>You can also change node type and the number of nodes to scale up or down the cluster. When resizing a cluster, you must specify both the number of nodes and the node type even if one of the parameters does not change.</p> <p>You can add another security or parameter group, or change the admin user password. Resetting a cluster password or modifying the security groups associated with a cluster do not need a reboot. However, modifying a parameter group requires a reboot for parameters to take effect. For more information about managing clusters, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-clusters.html">Amazon Redshift Clusters</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('ModifyCluster'), Version: z.literal('2012-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
