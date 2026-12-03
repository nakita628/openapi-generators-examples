import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DbaasClickhouseAclConfigSchema,
  DbaasClickhouseRolesSchema,
  DbaasClickhouseUserRoleInputSchema,
  DbaasClickhouseUsersSchema,
  DbaasServiceClickhouseSchema,
  DbaasServiceNameSchema,
  DbaasUserClickhouseSecretsSchema,
  DbaasUserPasswordSchema,
  DbaasUserUsernameSchema,
  JsonSchemaClickhouseSchema,
  OperationSchema,
} from '../components'

const t = initTRPC.create()

export const dbaasClickhouseRouter = t.router({
  getDbaasClickhouseName: t.procedure
    .input(z.object({ name: DbaasServiceNameSchema }))
    .output(DbaasServiceClickhouseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDbaasClickhouseName: t.procedure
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
        version: z
          .string()
          .min(1)
          .meta({ description: 'ClickHouse major version' })
          .exactOptional(),
        'ip-filter': z
          .array(z.string())
          .meta({
            description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
          })
          .exactOptional(),
        'clickhouse-settings': JsonSchemaClickhouseSchema.meta({
          description: 'ClickHouse-specific settings',
        }).exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDbaasClickhouseName: t.procedure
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
        plan: z.string().min(1).max(128).meta({ description: 'Subscription plan' }),
        'termination-protection': z
          .boolean()
          .meta({ description: 'Service is protected against termination and powering off' })
          .exactOptional(),
        version: z
          .string()
          .min(1)
          .meta({ description: 'ClickHouse major version' })
          .exactOptional(),
        'ip-filter': z
          .array(z.string())
          .meta({
            description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
          })
          .exactOptional(),
        'clickhouse-settings': JsonSchemaClickhouseSchema.meta({
          description: 'ClickHouse-specific settings',
        }).exactOptional(),
        'fork-from-service': DbaasServiceNameSchema.meta({
          description: 'Service to fork from',
        }).exactOptional(),
        'recovery-backup-name': z
          .string()
          .min(1)
          .meta({
            description: 'Name of a backup to recover from for services that support backup names',
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDbaasClickhouseName: t.procedure
    .input(z.object({ name: z.string() }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDbaasClickhouseServiceNameRole: t.procedure
    .input(z.object({ 'service-name': DbaasServiceNameSchema }))
    .output(DbaasClickhouseRolesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDbaasClickhouseServiceNameRoleRoleUuid: t.procedure
    .input(z.object({ 'service-name': DbaasServiceNameSchema, 'role-uuid': z.uuid() }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDbaasClickhouseServiceNameUserUsernamePasswordReset: t.procedure
    .input(
      z.object({
        'service-name': DbaasServiceNameSchema,
        username: DbaasUserUsernameSchema,
        password: DbaasUserPasswordSchema.meta({ description: 'New password' }).exactOptional(),
      }),
    )
    .output(DbaasUserClickhouseSecretsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDbaasClickhouseServiceNameAclConfig: t.procedure
    .input(z.object({ 'service-name': DbaasServiceNameSchema }))
    .output(DbaasClickhouseAclConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDbaasClickhouseServiceNameUser: t.procedure
    .input(z.object({ 'service-name': DbaasServiceNameSchema }))
    .output(DbaasClickhouseUsersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDbaasClickhouseServiceNameUser: t.procedure
    .input(
      z.object({
        'service-name': DbaasServiceNameSchema,
        username: DbaasUserUsernameSchema.meta({ description: 'Username' }),
        password: DbaasUserPasswordSchema.meta({ description: 'Password' }).exactOptional(),
        roles: z
          .array(DbaasClickhouseUserRoleInputSchema)
          .meta({ description: 'ClickHouse roles to grant to the user' })
          .exactOptional(),
      }),
    )
    .output(DbaasUserClickhouseSecretsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDbaasClickhouseServiceNameUserUsernamePasswordReveal: t.procedure
    .input(z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
    .output(DbaasUserClickhouseSecretsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDbaasClickhouseServiceNameUserUserUuid: t.procedure
    .input(z.object({ 'service-name': DbaasServiceNameSchema, 'user-uuid': z.uuid() }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDbaasClickhouseNameMaintenanceStart: t.procedure
    .input(z.object({ name: DbaasServiceNameSchema }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
