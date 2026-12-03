import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CloudSqlConnectionProfileSchema,
  DatabaseTypeSchema,
  EmptySchema,
  ListConnectionProfilesResponseSchema,
  ListLocationsResponseSchema,
  ListMigrationJobsResponseSchema,
  ListOperationsResponseSchema,
  MySqlConnectionProfileSchema,
  OperationSchema,
  PolicySchema,
  ReverseSshConnectivitySchema,
  SshScriptSchema,
  StaticIpConnectivitySchema,
  StatusSchema,
  TestIamPermissionsResponseSchema,
  VmCreationConfigSchema,
  VmSelectionConfigSchema,
  VpcPeeringConnectivitySchema,
} from '../components'

const t = initTRPC.create()

export const v1beta1Router = t.router({
  postV1beta1MigrationJobGenerateSshScript: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        migrationJob: z.string(),
        vm: z
          .string()
          .meta({ description: 'Required. Bastion VM Instance name to use or to create.' })
          .exactOptional(),
        vmCreationConfig: VmCreationConfigSchema.meta({
          description: 'The VM creation configuration',
        }).exactOptional(),
        vmPort: z
          .int32()
          .meta({ description: 'The port that will be open on the bastion host' })
          .exactOptional(),
        vmSelectionConfig: VmSelectionConfigSchema.meta({
          description: 'The VM selection configuration',
        }).exactOptional(),
      }),
    )
    .output(SshScriptSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(OperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1beta1Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        force: z.boolean().exactOptional(),
        requestId: z.string().exactOptional(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1beta1Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        requestId: z.string().exactOptional(),
        updateMask: z.string().exactOptional(),
        createTime: z
          .string()
          .meta({
            description:
              'Output only. The timestamp when the migration job resource was created. A timestamp in RFC3339 UTC "Zulu" format, accurate to nanoseconds. Example: "2014-10-02T15:01:23.045123456Z".',
            readOnly: true,
          })
          .exactOptional(),
        destination: z
          .string()
          .meta({
            description: 'Required. The resource name (URI) of the destination connection profile.',
          })
          .exactOptional(),
        destinationDatabase: DatabaseTypeSchema.meta({
          description: 'The database engine type and provider of the destination.',
        }).exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'The migration job display name.' })
          .exactOptional(),
        dumpPath: z
          .string()
          .meta({
            description:
              'The path to the dump file in Google Cloud Storage, in the format: (gs://[BUCKET_NAME]/[OBJECT_NAME]).',
          })
          .exactOptional(),
        duration: z
          .string()
          .meta({
            description:
              'Output only. The duration of the migration job (in seconds). A duration in seconds with up to nine fractional digits, terminated by \'s\'. Example: "3.5s".',
            readOnly: true,
          })
          .exactOptional(),
        endTime: z
          .string()
          .meta({
            description:
              'Output only. If the migration job is completed, the time when it was completed.',
            readOnly: true,
          })
          .exactOptional(),
        error: StatusSchema.meta({
          description: 'Output only. The error details in case of state FAILED.',
          readOnly: true,
        }).exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({
            description:
              'The resource labels for migration job to use to annotate any related underlying resources such as Compute Engine VMs. An object containing a list of "key": "value" pairs. Example: `{ "name": "wrench", "mass": "1.3kg", "count": "3" }`.',
          })
          .exactOptional(),
        phase: z
          .enum([
            'PHASE_UNSPECIFIED',
            'FULL_DUMP',
            'CDC',
            'PROMOTE_IN_PROGRESS',
            'WAITING_FOR_SOURCE_WRITES_TO_STOP',
            'PREPARING_THE_DUMP',
          ])
          .meta({ description: 'Output only. The current migration job phase.', readOnly: true })
          .exactOptional(),
        reverseSshConnectivity: ReverseSshConnectivitySchema.meta({
          description:
            'The details needed to communicate to the source over Reverse SSH tunnel connectivity.',
        }).exactOptional(),
        source: z
          .string()
          .meta({
            description: 'Required. The resource name (URI) of the source connection profile.',
          })
          .exactOptional(),
        sourceDatabase: DatabaseTypeSchema.meta({
          description: 'The database engine type and provider of the source.',
        }).exactOptional(),
        state: z
          .enum([
            'STATE_UNSPECIFIED',
            'MAINTENANCE',
            'DRAFT',
            'CREATING',
            'NOT_STARTED',
            'RUNNING',
            'FAILED',
            'COMPLETED',
            'DELETING',
            'STOPPING',
            'STOPPED',
            'DELETED',
            'UPDATING',
            'STARTING',
            'RESTARTING',
            'RESUMING',
          ])
          .meta({ description: 'The current migration job state.' })
          .exactOptional(),
        staticIpConnectivity: StaticIpConnectivitySchema.meta({
          description: 'static ip connectivity data (default, no additional details needed).',
        }).exactOptional(),
        type: z
          .enum(['TYPE_UNSPECIFIED', 'ONE_TIME', 'CONTINUOUS'])
          .meta({ description: 'Required. The migration job type.' })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description:
              'Output only. The timestamp when the migration job resource was last updated. A timestamp in RFC3339 UTC "Zulu" format, accurate to nanoseconds. Example: "2014-10-02T15:01:23.045123456Z".',
            readOnly: true,
          })
          .exactOptional(),
        vpcPeeringConnectivity: VpcPeeringConnectivitySchema.meta({
          description: 'The details of the VPC network that the source database is located in.',
        }).exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1NameLocations: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        filter: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListLocationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1NameOperations: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        filter: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListOperationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1NameCancel: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1NamePromote: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1NameRestart: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1NameResume: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1NameStart: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1NameStop: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1NameVerify: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentConnectionProfiles: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListConnectionProfilesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ParentConnectionProfiles: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        connectionProfileId: z.string().exactOptional(),
        requestId: z.string().exactOptional(),
        cloudsql: CloudSqlConnectionProfileSchema.meta({
          description: 'A CloudSQL database connection profile.',
        }).exactOptional(),
        createTime: z
          .string()
          .meta({
            description:
              'Output only. The timestamp when the resource was created. A timestamp in RFC3339 UTC "Zulu" format, accurate to nanoseconds. Example: "2014-10-02T15:01:23.045123456Z".',
            readOnly: true,
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'The connection profile display name.' })
          .exactOptional(),
        error: StatusSchema.meta({
          description: 'Output only. The error details in case of state FAILED.',
          readOnly: true,
        }).exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({
            description:
              'The resource labels for connection profile to use to annotate any related underlying resources such as Compute Engine VMs. An object containing a list of "key": "value" pairs. Example: `{ "name": "wrench", "mass": "1.3kg", "count": "3" }`.',
          })
          .exactOptional(),
        mysql: MySqlConnectionProfileSchema.meta({
          description: 'A MySQL database connection profile.',
        }).exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The name of this connection profile resource in the form of projects/{project}/locations/{location}/connectionProfiles/{connectionProfile}.',
          })
          .exactOptional(),
        provider: z
          .enum(['DATABASE_PROVIDER_UNSPECIFIED', 'CLOUDSQL', 'RDS'])
          .meta({ description: 'The database provider.' })
          .exactOptional(),
        state: z
          .enum([
            'STATE_UNSPECIFIED',
            'DRAFT',
            'CREATING',
            'READY',
            'UPDATING',
            'DELETING',
            'DELETED',
            'FAILED',
          ])
          .meta({
            description: 'The current connection profile state (e.g. DRAFT, READY, or FAILED).',
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description:
              'Output only. The timestamp when the resource was last updated. A timestamp in RFC3339 UTC "Zulu" format, accurate to nanoseconds. Example: "2014-10-02T15:01:23.045123456Z".',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentMigrationJobs: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListMigrationJobsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ParentMigrationJobs: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        migrationJobId: z.string().exactOptional(),
        requestId: z.string().exactOptional(),
        createTime: z
          .string()
          .meta({
            description:
              'Output only. The timestamp when the migration job resource was created. A timestamp in RFC3339 UTC "Zulu" format, accurate to nanoseconds. Example: "2014-10-02T15:01:23.045123456Z".',
            readOnly: true,
          })
          .exactOptional(),
        destination: z
          .string()
          .meta({
            description: 'Required. The resource name (URI) of the destination connection profile.',
          })
          .exactOptional(),
        destinationDatabase: DatabaseTypeSchema.meta({
          description: 'The database engine type and provider of the destination.',
        }).exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'The migration job display name.' })
          .exactOptional(),
        dumpPath: z
          .string()
          .meta({
            description:
              'The path to the dump file in Google Cloud Storage, in the format: (gs://[BUCKET_NAME]/[OBJECT_NAME]).',
          })
          .exactOptional(),
        duration: z
          .string()
          .meta({
            description:
              'Output only. The duration of the migration job (in seconds). A duration in seconds with up to nine fractional digits, terminated by \'s\'. Example: "3.5s".',
            readOnly: true,
          })
          .exactOptional(),
        endTime: z
          .string()
          .meta({
            description:
              'Output only. If the migration job is completed, the time when it was completed.',
            readOnly: true,
          })
          .exactOptional(),
        error: StatusSchema.meta({
          description: 'Output only. The error details in case of state FAILED.',
          readOnly: true,
        }).exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({
            description:
              'The resource labels for migration job to use to annotate any related underlying resources such as Compute Engine VMs. An object containing a list of "key": "value" pairs. Example: `{ "name": "wrench", "mass": "1.3kg", "count": "3" }`.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The name (URI) of this migration job resource, in the form of: projects/{project}/locations/{location}/migrationJobs/{migrationJob}.',
          })
          .exactOptional(),
        phase: z
          .enum([
            'PHASE_UNSPECIFIED',
            'FULL_DUMP',
            'CDC',
            'PROMOTE_IN_PROGRESS',
            'WAITING_FOR_SOURCE_WRITES_TO_STOP',
            'PREPARING_THE_DUMP',
          ])
          .meta({ description: 'Output only. The current migration job phase.', readOnly: true })
          .exactOptional(),
        reverseSshConnectivity: ReverseSshConnectivitySchema.meta({
          description:
            'The details needed to communicate to the source over Reverse SSH tunnel connectivity.',
        }).exactOptional(),
        source: z
          .string()
          .meta({
            description: 'Required. The resource name (URI) of the source connection profile.',
          })
          .exactOptional(),
        sourceDatabase: DatabaseTypeSchema.meta({
          description: 'The database engine type and provider of the source.',
        }).exactOptional(),
        state: z
          .enum([
            'STATE_UNSPECIFIED',
            'MAINTENANCE',
            'DRAFT',
            'CREATING',
            'NOT_STARTED',
            'RUNNING',
            'FAILED',
            'COMPLETED',
            'DELETING',
            'STOPPING',
            'STOPPED',
            'DELETED',
            'UPDATING',
            'STARTING',
            'RESTARTING',
            'RESUMING',
          ])
          .meta({ description: 'The current migration job state.' })
          .exactOptional(),
        staticIpConnectivity: StaticIpConnectivitySchema.meta({
          description: 'static ip connectivity data (default, no additional details needed).',
        }).exactOptional(),
        type: z
          .enum(['TYPE_UNSPECIFIED', 'ONE_TIME', 'CONTINUOUS'])
          .meta({ description: 'Required. The migration job type.' })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description:
              'Output only. The timestamp when the migration job resource was last updated. A timestamp in RFC3339 UTC "Zulu" format, accurate to nanoseconds. Example: "2014-10-02T15:01:23.045123456Z".',
            readOnly: true,
          })
          .exactOptional(),
        vpcPeeringConnectivity: VpcPeeringConnectivitySchema.meta({
          description: 'The details of the VPC network that the source database is located in.',
        }).exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ResourceGetIamPolicy: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resource: z.string(),
        'options.requestedPolicyVersion': z.int().exactOptional(),
      }),
    )
    .output(PolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ResourceSetIamPolicy: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resource: z.string(),
        policy: PolicySchema.meta({
          description:
            'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
        }).exactOptional(),
        updateMask: z
          .string()
          .meta({
            description:
              'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
          })
          .exactOptional(),
      }),
    )
    .output(PolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ResourceTestIamPermissions: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resource: z.string(),
        permissions: z
          .array(z.string())
          .meta({
            description:
              'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
          })
          .exactOptional(),
      }),
    )
    .output(TestIamPermissionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
