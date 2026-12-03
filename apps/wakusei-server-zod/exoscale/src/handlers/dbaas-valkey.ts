import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DbaasServiceNameSchema,
  DbaasServiceValkeySchema,
  DbaasUserPasswordSchema,
  DbaasUserUsernameSchema,
  DbaasUserValkeySecretsSchema,
  DbaasValkeyUserAccessControlSchema,
  DbaasValkeyUsersSchema,
  EnumMigrationMethodSchema,
  JsonSchemaValkeySchema,
  OperationSchema,
} from '../components'

export const postDbaasValkeyNameMigrationStop = os
  .route({
    method: 'POST',
    path: '/dbaas-valkey/{name}/migration/stop',
    tags: ['dbaas'],
    summary: 'Stop a DBaaS Valkey migration',
    successDescription: '200',
  })
  .input(z.object({ name: DbaasServiceNameSchema }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDbaasValkeyServiceNameUserUsernamePasswordReset = os
  .route({
    method: 'PUT',
    path: '/dbaas-valkey/{service-name}/user/{username}/password/reset',
    tags: ['dbaas'],
    summary: 'Reset the credentials of a DBaaS Valkey user',
    description: 'If no password is provided one will be generated automatically.',
    successDescription: '200',
  })
  .input(
    z.object({
      'service-name': DbaasServiceNameSchema,
      username: DbaasUserUsernameSchema,
      password: DbaasUserPasswordSchema.exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDbaasValkeyServiceNameUserUsername = os
  .route({
    method: 'PUT',
    path: '/dbaas-valkey/{service-name}/user/{username}',
    tags: ['dbaas'],
    summary: 'Update access control for one DBaaS Valkey service user',
    successDescription: '200',
  })
  .input(
    z.object({
      'service-name': DbaasServiceNameSchema,
      username: DbaasUserUsernameSchema,
      'access-control': DbaasValkeyUserAccessControlSchema.exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDbaasValkeyServiceNameUserUsername = os
  .route({
    method: 'DELETE',
    path: '/dbaas-valkey/{service-name}/user/{username}',
    tags: ['dbaas'],
    summary: 'Delete a DBaaS Valkey user',
    successDescription: '200',
  })
  .input(z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDbaasValkeyName = os
  .route({
    method: 'GET',
    path: '/dbaas-valkey/{name}',
    tags: ['dbaas'],
    description: 'Get a DBaaS Valkey service',
    successDescription: '200',
  })
  .input(z.object({ name: DbaasServiceNameSchema }))
  .output(DbaasServiceValkeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDbaasValkeyName = os
  .route({
    method: 'POST',
    path: '/dbaas-valkey/{name}',
    tags: ['dbaas'],
    summary: 'Create a DBaaS Valkey service',
    description: 'Create a DBaaS Valkey service',
    successDescription: '200',
  })
  .input(
    z.object({
      name: DbaasServiceNameSchema,
      'valkey-settings': JsonSchemaValkeySchema.exactOptional(),
      'ip-filter': z
        .array(z.string())
        .meta({
          description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
        })
        .exactOptional(),
      'termination-protection': z
        .boolean()
        .meta({ description: 'Service is protected against termination and powering off' })
        .exactOptional(),
      'fork-from-service': DbaasServiceNameSchema.exactOptional(),
      maintenance: z
        .object({
          dow: z
            .enum([
              'saturday',
              'tuesday',
              'never',
              'wednesday',
              'sunday',
              'friday',
              'monday',
              'thursday',
            ])
            .meta({ description: 'Day of week for installing updates' }),
          time: z.string().length(8).meta({ description: 'Time for installing updates, UTC' }),
        })
        .meta({ description: 'Automatic maintenance settings' })
        .exactOptional(),
      version: z.string().min(1).meta({ description: 'Valkey major version' }).exactOptional(),
      'recovery-backup-name': z
        .string()
        .min(1)
        .meta({
          description: 'Name of a backup to recover from for services that support backup names',
        })
        .exactOptional(),
      plan: z.string().min(1).max(128).meta({ description: 'Subscription plan' }),
      migration: z
        .object({
          host: z
            .string()
            .min(1)
            .max(255)
            .meta({
              description: 'Hostname or IP address of the server where to migrate data from',
            }),
          port: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(1n).max(65535n))
            .meta({ description: 'Port number of the server where to migrate data from' }),
          password: z
            .string()
            .min(1)
            .max(255)
            .meta({
              description: 'Password for authentication with the server where to migrate data from',
            })
            .exactOptional(),
          ssl: z
            .boolean()
            .meta({ description: 'The server where to migrate data from is secured with SSL' })
            .exactOptional(),
          username: z
            .string()
            .min(1)
            .max(255)
            .meta({
              description:
                'User name for authentication with the server where to migrate data from',
            })
            .exactOptional(),
          dbname: z
            .string()
            .min(1)
            .max(63)
            .meta({ description: 'Database name for bootstrapping the initial connection' })
            .exactOptional(),
          'ignore-dbs': z
            .string()
            .min(1)
            .max(2048)
            .meta({
              description:
                'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
            })
            .exactOptional(),
          method: EnumMigrationMethodSchema.meta({
            description: 'The migration method to be used',
          }).exactOptional(),
        })
        .meta({ description: 'Migrate data from existing server' })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDbaasValkeyName = os
  .route({
    method: 'PUT',
    path: '/dbaas-valkey/{name}',
    tags: ['dbaas'],
    description: 'Update a DBaaS Valkey service',
    successDescription: '200',
  })
  .input(
    z.object({
      name: DbaasServiceNameSchema,
      maintenance: z
        .object({
          dow: z
            .enum([
              'saturday',
              'tuesday',
              'never',
              'wednesday',
              'sunday',
              'friday',
              'monday',
              'thursday',
            ])
            .meta({ description: 'Day of week for installing updates' }),
          time: z.string().length(8).meta({ description: 'Time for installing updates, UTC' }),
        })
        .meta({ description: 'Automatic maintenance settings' })
        .exactOptional(),
      plan: z.string().min(1).max(128).meta({ description: 'Subscription plan' }).exactOptional(),
      'termination-protection': z
        .boolean()
        .meta({ description: 'Service is protected against termination and powering off' })
        .exactOptional(),
      'ip-filter': z
        .array(z.string())
        .meta({
          description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
        })
        .exactOptional(),
      migration: z
        .object({
          host: z
            .string()
            .min(1)
            .max(255)
            .meta({
              description: 'Hostname or IP address of the server where to migrate data from',
            }),
          port: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(1n).max(65535n))
            .meta({ description: 'Port number of the server where to migrate data from' }),
          password: z
            .string()
            .min(1)
            .max(255)
            .meta({
              description: 'Password for authentication with the server where to migrate data from',
            })
            .exactOptional(),
          ssl: z
            .boolean()
            .meta({ description: 'The server where to migrate data from is secured with SSL' })
            .exactOptional(),
          username: z
            .string()
            .min(1)
            .max(255)
            .meta({
              description:
                'User name for authentication with the server where to migrate data from',
            })
            .exactOptional(),
          dbname: z
            .string()
            .min(1)
            .max(63)
            .meta({ description: 'Database name for bootstrapping the initial connection' })
            .exactOptional(),
          'ignore-dbs': z
            .string()
            .min(1)
            .max(2048)
            .meta({
              description:
                'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
            })
            .exactOptional(),
          method: EnumMigrationMethodSchema.meta({
            description: 'The migration method to be used',
          }).exactOptional(),
        })
        .meta({ description: 'Migrate data from existing server' })
        .exactOptional(),
      version: z.string().min(1).meta({ description: 'Valkey major version' }).exactOptional(),
      'valkey-settings': JsonSchemaValkeySchema.exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDbaasValkeyName = os
  .route({
    method: 'DELETE',
    path: '/dbaas-valkey/{name}',
    tags: ['dbaas'],
    summary: 'Delete a Valkey service',
    successDescription: '200',
  })
  .input(z.object({ name: z.string() }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDbaasValkeyNameMaintenanceStart = os
  .route({
    method: 'PUT',
    path: '/dbaas-valkey/{name}/maintenance/start',
    tags: ['dbaas'],
    summary: 'Initiate Valkey maintenance update',
    successDescription: '200',
  })
  .input(z.object({ name: DbaasServiceNameSchema }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDbaasValkeyServiceNameUserUsernamePasswordReveal = os
  .route({
    method: 'GET',
    path: '/dbaas-valkey/{service-name}/user/{username}/password/reveal',
    tags: ['dbaas'],
    summary: 'Reveal the secrets of a DBaaS Valkey user',
    successDescription: '200',
  })
  .input(z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
  .output(DbaasUserValkeySecretsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDbaasValkeyServiceNameUser = os
  .route({
    method: 'GET',
    path: '/dbaas-valkey/{service-name}/user',
    tags: ['dbaas'],
    summary: 'List DBaaS Valkey users with ACL configuration',
    successDescription: '200',
  })
  .input(z.object({ 'service-name': DbaasServiceNameSchema }))
  .output(DbaasValkeyUsersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDbaasValkeyServiceNameUser = os
  .route({
    method: 'POST',
    path: '/dbaas-valkey/{service-name}/user',
    tags: ['dbaas'],
    summary: 'Create a DBaaS Valkey user',
    successDescription: '200',
  })
  .input(
    z.object({
      'service-name': DbaasServiceNameSchema,
      username: DbaasUserUsernameSchema,
      'access-control': DbaasValkeyUserAccessControlSchema.exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
