import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      DBName: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
      ClusterIdentifier: v.pipe(v.string(), v.maxCodePoints(2147483647)),
      ClusterType: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
      NodeType: v.pipe(v.string(), v.maxCodePoints(2147483647)),
      MasterUsername: v.pipe(v.string(), v.maxCodePoints(2147483647)),
      MasterUserPassword: v.pipe(v.string(), v.maxCodePoints(2147483647)),
      ClusterSecurityGroups: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([StringSchema, v.any()])),
        ),
      ),
      VpcSecurityGroupIds: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([StringSchema, v.any()])),
        ),
      ),
      ClusterSubnetGroupName: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
      AvailabilityZone: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
      PreferredMaintenanceWindow: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
      ClusterParameterGroupName: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
      AutomatedSnapshotRetentionPeriod: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      ManualSnapshotRetentionPeriod: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      Port: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      ClusterVersion: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
      AllowVersionUpgrade: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      NumberOfNodes: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      PubliclyAccessible: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Encrypted: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      HsmClientCertificateIdentifier: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
      HsmConfigurationIdentifier: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
      ElasticIp: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
      Tags: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([TagSchema, v.any()])),
        ),
      ),
      KmsKeyId: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
      EnhancedVpcRouting: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      AdditionalInfo: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
      IamRoles: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([StringSchema, v.any()])),
        ),
      ),
      MaintenanceTrackName: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
      SnapshotScheduleIdentifier: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
      AvailabilityZoneRelocation: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      AquaConfigurationStatus: v.optional(v.picklist(['enabled', 'disabled', 'auto'])),
      DefaultIamRoleArn: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
      LoadSampleData: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
      Action: v.literal('CreateCluster'),
      Version: v.literal('2012-12-01'),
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
  .input(v.object({ Action: v.literal('CreateCluster'), Version: v.literal('2012-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
