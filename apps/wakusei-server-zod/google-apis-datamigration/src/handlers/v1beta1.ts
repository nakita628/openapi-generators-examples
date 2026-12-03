import { os } from '@orpc/server'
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

export const postV1beta1MigrationJobGenerateSshScript = os
  .route({
    method: 'POST',
    path: '/v1beta1/{migrationJob}:generateSshScript',
    tags: ['projects'],
    description: 'Generate a SSH configuration script to configure the reverse SSH connectivity.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      migrationJob: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      vm: z
        .string()
        .meta({ description: 'Required. Bastion VM Instance name to use or to create.' })
        .exactOptional(),
      vmCreationConfig: VmCreationConfigSchema.exactOptional(),
      vmPort: z
        .int32()
        .meta({ description: 'The port that will be open on the bastion host' })
        .exactOptional(),
      vmSelectionConfig: VmSelectionConfigSchema.exactOptional(),
    }),
  )
  .output(SshScriptSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1Name = os
  .route({
    method: 'GET',
    path: '/v1beta1/{name}',
    tags: ['projects'],
    description:
      'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1beta1Name = os
  .route({
    method: 'DELETE',
    path: '/v1beta1/{name}',
    tags: ['projects'],
    description:
      "Deletes a long-running operation. This method indicates that the client is no longer interested in the operation result. It does not cancel the operation. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`.",
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      force: z.stringbool().exactOptional(),
      requestId: z.string().exactOptional(),
    }),
  )
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1beta1Name = os
  .route({
    method: 'PATCH',
    path: '/v1beta1/{name}',
    tags: ['projects'],
    description: 'Updates the parameters of a single migration job.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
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
      destinationDatabase: DatabaseTypeSchema.exactOptional(),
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
      error: StatusSchema.exactOptional(),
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
      reverseSshConnectivity: ReverseSshConnectivitySchema.exactOptional(),
      source: z
        .string()
        .meta({
          description: 'Required. The resource name (URI) of the source connection profile.',
        })
        .exactOptional(),
      sourceDatabase: DatabaseTypeSchema.exactOptional(),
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
      staticIpConnectivity: StaticIpConnectivitySchema.exactOptional(),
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
      vpcPeeringConnectivity: VpcPeeringConnectivitySchema.exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1NameLocations = os
  .route({
    method: 'GET',
    path: '/v1beta1/{name}/locations',
    tags: ['projects'],
    description: 'Lists information about the supported locations for this service.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      filter: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(ListLocationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1NameOperations = os
  .route({
    method: 'GET',
    path: '/v1beta1/{name}/operations',
    tags: ['projects'],
    description:
      "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      filter: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(ListOperationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1NameCancel = os
  .route({
    method: 'POST',
    path: '/v1beta1/{name}:cancel',
    tags: ['projects'],
    description:
      "Starts asynchronous cancellation on a long-running operation. The server makes a best effort to cancel the operation, but success is not guaranteed. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`. Clients can use Operations.GetOperation or other methods to check whether the cancellation succeeded or whether the operation completed despite cancellation. On successful cancellation, the operation is not deleted; instead, it becomes an operation with an Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.",
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1NamePromote = os
  .route({
    method: 'POST',
    path: '/v1beta1/{name}:promote',
    tags: ['projects'],
    description:
      'Promote a migration job, stopping replication to the destination and promoting the destination to be a standalone database.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1NameRestart = os
  .route({
    method: 'POST',
    path: '/v1beta1/{name}:restart',
    tags: ['projects'],
    description:
      'Restart a stopped or failed migration job, resetting the destination instance to its original state and starting the migration process from scratch.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1NameResume = os
  .route({
    method: 'POST',
    path: '/v1beta1/{name}:resume',
    tags: ['projects'],
    description:
      'Resume a migration job that is currently stopped and is resumable (was stopped during CDC phase).',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1NameStart = os
  .route({
    method: 'POST',
    path: '/v1beta1/{name}:start',
    tags: ['projects'],
    description: 'Start an already created migration job.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1NameStop = os
  .route({
    method: 'POST',
    path: '/v1beta1/{name}:stop',
    tags: ['projects'],
    description: 'Stops a running migration job.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1NameVerify = os
  .route({
    method: 'POST',
    path: '/v1beta1/{name}:verify',
    tags: ['projects'],
    description:
      'Verify a migration job, making sure the destination can reach the source and that all configuration and prerequisites are met.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1ParentConnectionProfiles = os
  .route({
    method: 'GET',
    path: '/v1beta1/{parent}/connectionProfiles',
    tags: ['projects'],
    description: 'Retrieve a list of all connection profiles in a given project and location.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      filter: z.string().exactOptional(),
      orderBy: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(ListConnectionProfilesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1ParentConnectionProfiles = os
  .route({
    method: 'POST',
    path: '/v1beta1/{parent}/connectionProfiles',
    tags: ['projects'],
    description: 'Creates a new connection profile in a given project and location.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      connectionProfileId: z.string().exactOptional(),
      requestId: z.string().exactOptional(),
      cloudsql: CloudSqlConnectionProfileSchema.exactOptional(),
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
      error: StatusSchema.exactOptional(),
      labels: z
        .record(z.string(), z.string())
        .meta({
          description:
            'The resource labels for connection profile to use to annotate any related underlying resources such as Compute Engine VMs. An object containing a list of "key": "value" pairs. Example: `{ "name": "wrench", "mass": "1.3kg", "count": "3" }`.',
        })
        .exactOptional(),
      mysql: MySqlConnectionProfileSchema.exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1ParentMigrationJobs = os
  .route({
    method: 'GET',
    path: '/v1beta1/{parent}/migrationJobs',
    tags: ['projects'],
    description: 'Lists migration jobs in a given project and location.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      filter: z.string().exactOptional(),
      orderBy: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(ListMigrationJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1ParentMigrationJobs = os
  .route({
    method: 'POST',
    path: '/v1beta1/{parent}/migrationJobs',
    tags: ['projects'],
    description: 'Creates a new migration job in a given project and location.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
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
      destinationDatabase: DatabaseTypeSchema.exactOptional(),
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
      error: StatusSchema.exactOptional(),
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
      reverseSshConnectivity: ReverseSshConnectivitySchema.exactOptional(),
      source: z
        .string()
        .meta({
          description: 'Required. The resource name (URI) of the source connection profile.',
        })
        .exactOptional(),
      sourceDatabase: DatabaseTypeSchema.exactOptional(),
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
      staticIpConnectivity: StaticIpConnectivitySchema.exactOptional(),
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
      vpcPeeringConnectivity: VpcPeeringConnectivitySchema.exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1ResourceGetIamPolicy = os
  .route({
    method: 'GET',
    path: '/v1beta1/{resource}:getIamPolicy',
    tags: ['projects'],
    description:
      'Gets the access control policy for a resource. Returns an empty policy if the resource exists and does not have a policy set.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      resource: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      'options.requestedPolicyVersion': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(PolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1ResourceSetIamPolicy = os
  .route({
    method: 'POST',
    path: '/v1beta1/{resource}:setIamPolicy',
    tags: ['projects'],
    description:
      'Sets the access control policy on the specified resource. Replaces any existing policy. Can return `NOT_FOUND`, `INVALID_ARGUMENT`, and `PERMISSION_DENIED` errors.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      resource: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      policy: PolicySchema.exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1ResourceTestIamPermissions = os
  .route({
    method: 'POST',
    path: '/v1beta1/{resource}:testIamPermissions',
    tags: ['projects'],
    description:
      'Returns permissions that a caller has on the specified resource. If the resource does not exist, this will return an empty set of permissions, not a `NOT_FOUND` error. Note: This operation is designed to be used for building permission-aware UIs and command-line tools, not for authorization checking. This operation may "fail open" without warning.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      resource: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
