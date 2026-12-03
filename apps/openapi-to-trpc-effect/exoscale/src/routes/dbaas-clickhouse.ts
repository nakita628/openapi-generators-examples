import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema })))
    .output(Schema.toStandardSchemaV1(DbaasServiceClickhouseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDbaasClickhouseName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: DbaasServiceNameSchema,
          maintenance: Schema.optionalKey(
            Schema.Struct({
              dow: Schema.Literals([
                'saturday',
                'tuesday',
                'never',
                'wednesday',
                'sunday',
                'friday',
                'monday',
                'thursday',
              ]).annotate({ description: 'Day of week for installing updates' }),
              time: Schema.String.check(
                Schema.makeFilter((input) => [...input].length === 8, {
                  expected: 'a string of 8 characters',
                }),
              ).annotate({ description: 'Time for installing updates, UTC' }),
            }).annotate({ description: 'Automatic maintenance settings' }),
          ),
          plan: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ description: 'Subscription plan' }),
          ),
          'termination-protection': Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Service is protected against termination and powering off',
            }),
          ),
          version: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: 'ClickHouse major version' }),
          ),
          'ip-filter': Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
            }),
          ),
          'clickhouse-settings': Schema.optionalKey(
            JsonSchemaClickhouseSchema.annotate({ description: 'ClickHouse-specific settings' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDbaasClickhouseName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: DbaasServiceNameSchema,
          maintenance: Schema.optionalKey(
            Schema.Struct({
              dow: Schema.Literals([
                'saturday',
                'tuesday',
                'never',
                'wednesday',
                'sunday',
                'friday',
                'monday',
                'thursday',
              ]).annotate({ description: 'Day of week for installing updates' }),
              time: Schema.String.check(
                Schema.makeFilter((input) => [...input].length === 8, {
                  expected: 'a string of 8 characters',
                }),
              ).annotate({ description: 'Time for installing updates, UTC' }),
            }).annotate({ description: 'Automatic maintenance settings' }),
          ),
          plan: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({ description: 'Subscription plan' }),
          'termination-protection': Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Service is protected against termination and powering off',
            }),
          ),
          version: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: 'ClickHouse major version' }),
          ),
          'ip-filter': Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
            }),
          ),
          'clickhouse-settings': Schema.optionalKey(
            JsonSchemaClickhouseSchema.annotate({ description: 'ClickHouse-specific settings' }),
          ),
          'fork-from-service': Schema.optionalKey(
            DbaasServiceNameSchema.annotate({ description: 'Service to fork from' }),
          ),
          'recovery-backup-name': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description:
                'Name of a backup to recover from for services that support backup names',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDbaasClickhouseName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDbaasClickhouseServiceNameRole: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'service-name': DbaasServiceNameSchema })))
    .output(Schema.toStandardSchemaV1(DbaasClickhouseRolesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDbaasClickhouseServiceNameRoleRoleUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'service-name': DbaasServiceNameSchema,
          'role-uuid': Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDbaasClickhouseServiceNameUserUsernamePasswordReset: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'service-name': DbaasServiceNameSchema,
          username: DbaasUserUsernameSchema,
          password: Schema.optionalKey(
            DbaasUserPasswordSchema.annotate({ description: 'New password' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DbaasUserClickhouseSecretsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDbaasClickhouseServiceNameAclConfig: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'service-name': DbaasServiceNameSchema })))
    .output(Schema.toStandardSchemaV1(DbaasClickhouseAclConfigSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDbaasClickhouseServiceNameUser: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'service-name': DbaasServiceNameSchema })))
    .output(Schema.toStandardSchemaV1(DbaasClickhouseUsersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDbaasClickhouseServiceNameUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'service-name': DbaasServiceNameSchema,
          username: DbaasUserUsernameSchema.annotate({ description: 'Username' }),
          password: Schema.optionalKey(
            DbaasUserPasswordSchema.annotate({ description: 'Password' }),
          ),
          roles: Schema.optionalKey(
            Schema.Array(DbaasClickhouseUserRoleInputSchema).annotate({
              description: 'ClickHouse roles to grant to the user',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DbaasUserClickhouseSecretsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDbaasClickhouseServiceNameUserUsernamePasswordReveal: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'service-name': DbaasServiceNameSchema,
          username: DbaasUserUsernameSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DbaasUserClickhouseSecretsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDbaasClickhouseServiceNameUserUserUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'service-name': DbaasServiceNameSchema,
          'user-uuid': Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDbaasClickhouseNameMaintenanceStart: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema })))
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
