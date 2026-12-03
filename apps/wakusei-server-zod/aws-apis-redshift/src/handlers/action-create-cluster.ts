import { os } from '@orpc/server'
import * as z from 'zod'
import { StringSchema, TagSchema } from '../components'

export const getActionCreateCluster = os
  .route({
    method: 'GET',
    path: '/#Action=CreateCluster',
    description:
      '<p>Creates a new cluster with the specified parameters.</p> <p>To create a cluster in Virtual Private Cloud (VPC), you must provide a cluster subnet group name. The cluster subnet group identifies the subnets of your VPC that Amazon Redshift uses when creating the cluster. For more information about managing clusters, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-clusters.html">Amazon Redshift Clusters</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DBName: z.string().max(2147483647).exactOptional(),
      ClusterIdentifier: z.string().max(2147483647),
      ClusterType: z.string().max(2147483647).exactOptional(),
      NodeType: z.string().max(2147483647),
      MasterUsername: z.string().max(2147483647),
      MasterUserPassword: z.string().max(2147483647),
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
      ClusterSubnetGroupName: z.string().max(2147483647).exactOptional(),
      AvailabilityZone: z.string().max(2147483647).exactOptional(),
      PreferredMaintenanceWindow: z.string().max(2147483647).exactOptional(),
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
      Port: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      ClusterVersion: z.string().max(2147483647).exactOptional(),
      AllowVersionUpgrade: z.stringbool().exactOptional(),
      NumberOfNodes: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      PubliclyAccessible: z.stringbool().exactOptional(),
      Encrypted: z.stringbool().exactOptional(),
      HsmClientCertificateIdentifier: z.string().max(2147483647).exactOptional(),
      HsmConfigurationIdentifier: z.string().max(2147483647).exactOptional(),
      ElasticIp: z.string().max(2147483647).exactOptional(),
      Tags: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(TagSchema, z.any())),
        )
        .exactOptional(),
      KmsKeyId: z.string().max(2147483647).exactOptional(),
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
      AvailabilityZoneRelocation: z.stringbool().exactOptional(),
      AquaConfigurationStatus: z.enum(['enabled', 'disabled', 'auto']).exactOptional(),
      DefaultIamRoleArn: z.string().max(2147483647).exactOptional(),
      LoadSampleData: z.string().max(2147483647).exactOptional(),
      Action: z.literal('CreateCluster'),
      Version: z.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateCluster = os
  .route({
    method: 'POST',
    path: '/#Action=CreateCluster',
    description:
      '<p>Creates a new cluster with the specified parameters.</p> <p>To create a cluster in Virtual Private Cloud (VPC), you must provide a cluster subnet group name. The cluster subnet group identifies the subnets of your VPC that Amazon Redshift uses when creating the cluster. For more information about managing clusters, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-clusters.html">Amazon Redshift Clusters</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('CreateCluster'), Version: z.literal('2012-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
