import { os } from '@orpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

export const getActionRestoreFromClusterSnapshot = os
  .route({
    method: 'GET',
    path: '/#Action=RestoreFromClusterSnapshot',
    description:
      '<p>Creates a new cluster from a snapshot. By default, Amazon Redshift creates the resulting cluster with the same configuration as the original cluster from which the snapshot was created, except that the new cluster is created with the default cluster security and parameter groups. After Amazon Redshift creates the cluster, you can use the <a>ModifyCluster</a> API to associate a different security group and different parameter group with the restored cluster. If you are using a DS node type, you can also choose to change to another DS node type of the same size during restore.</p> <p>If you restore a cluster into a VPC, you must provide a cluster subnet group where you want the cluster restored.</p> <p> For more information about working with snapshots, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-snapshots.html">Amazon Redshift Snapshots</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ClusterIdentifier: z.string().max(2147483647),
      SnapshotIdentifier: z.string().max(2147483647).exactOptional(),
      SnapshotArn: z.string().max(2147483647).exactOptional(),
      SnapshotClusterIdentifier: z.string().max(2147483647).exactOptional(),
      Port: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      AvailabilityZone: z.string().max(2147483647).exactOptional(),
      AllowVersionUpgrade: z.stringbool().exactOptional(),
      ClusterSubnetGroupName: z.string().max(2147483647).exactOptional(),
      PubliclyAccessible: z.stringbool().exactOptional(),
      OwnerAccount: z.string().max(2147483647).exactOptional(),
      HsmClientCertificateIdentifier: z.string().max(2147483647).exactOptional(),
      HsmConfigurationIdentifier: z.string().max(2147483647).exactOptional(),
      ElasticIp: z.string().max(2147483647).exactOptional(),
      ClusterParameterGroupName: z.string().max(2147483647).exactOptional(),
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
      PreferredMaintenanceWindow: z.string().max(2147483647).exactOptional(),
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
      KmsKeyId: z.string().max(2147483647).exactOptional(),
      NodeType: z.string().max(2147483647).exactOptional(),
      EnhancedVpcRouting: z.stringbool().exactOptional(),
      AdditionalInfo: z.string().max(2147483647).exactOptional(),
      IamRoles: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(StringSchema, z.any())),
        )
        .exactOptional(),
      MaintenanceTrackName: z.string().max(2147483647).exactOptional(),
      SnapshotScheduleIdentifier: z.string().max(2147483647).exactOptional(),
      NumberOfNodes: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      AvailabilityZoneRelocation: z.stringbool().exactOptional(),
      AquaConfigurationStatus: z.enum(['enabled', 'disabled', 'auto']).exactOptional(),
      DefaultIamRoleArn: z.string().max(2147483647).exactOptional(),
      ReservedNodeId: z.string().max(2147483647).exactOptional(),
      TargetReservedNodeOfferingId: z.string().max(2147483647).exactOptional(),
      Encrypted: z.stringbool().exactOptional(),
      Action: z.literal('RestoreFromClusterSnapshot'),
      Version: z.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionRestoreFromClusterSnapshot = os
  .route({
    method: 'POST',
    path: '/#Action=RestoreFromClusterSnapshot',
    description:
      '<p>Creates a new cluster from a snapshot. By default, Amazon Redshift creates the resulting cluster with the same configuration as the original cluster from which the snapshot was created, except that the new cluster is created with the default cluster security and parameter groups. After Amazon Redshift creates the cluster, you can use the <a>ModifyCluster</a> API to associate a different security group and different parameter group with the restored cluster. If you are using a DS node type, you can also choose to change to another DS node type of the same size during restore.</p> <p>If you restore a cluster into a VPC, you must provide a cluster subnet group where you want the cluster restored.</p> <p> For more information about working with snapshots, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-snapshots.html">Amazon Redshift Snapshots</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('RestoreFromClusterSnapshot'), Version: z.literal('2012-12-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
