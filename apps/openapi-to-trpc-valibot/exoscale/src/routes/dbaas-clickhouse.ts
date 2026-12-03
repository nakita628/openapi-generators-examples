import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ name: DbaasServiceNameSchema }))
    .output(DbaasServiceClickhouseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDbaasClickhouseName: t.procedure
    .input(
      v.object({
        name: DbaasServiceNameSchema,
        maintenance: v.optional(
          v.pipe(
            v.object({
              dow: v.pipe(
                v.picklist([
                  'saturday',
                  'tuesday',
                  'never',
                  'wednesday',
                  'sunday',
                  'friday',
                  'monday',
                  'thursday',
                ]),
                v.description('Day of week for installing updates'),
              ),
              time: v.pipe(
                v.pipe(v.string(), v.codePoints(8)),
                v.description('Time for installing updates, UTC'),
              ),
            }),
            v.description('Automatic maintenance settings'),
          ),
        ),
        plan: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description('Subscription plan'),
          ),
        ),
        'termination-protection': v.optional(
          v.pipe(
            v.boolean(),
            v.description('Service is protected against termination and powering off'),
          ),
        ),
        version: v.optional(
          v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('ClickHouse major version')),
        ),
        'ip-filter': v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
            ),
          ),
        ),
        'clickhouse-settings': v.optional(
          v.pipe(JsonSchemaClickhouseSchema, v.description('ClickHouse-specific settings')),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDbaasClickhouseName: t.procedure
    .input(
      v.object({
        name: DbaasServiceNameSchema,
        maintenance: v.optional(
          v.pipe(
            v.object({
              dow: v.pipe(
                v.picklist([
                  'saturday',
                  'tuesday',
                  'never',
                  'wednesday',
                  'sunday',
                  'friday',
                  'monday',
                  'thursday',
                ]),
                v.description('Day of week for installing updates'),
              ),
              time: v.pipe(
                v.pipe(v.string(), v.codePoints(8)),
                v.description('Time for installing updates, UTC'),
              ),
            }),
            v.description('Automatic maintenance settings'),
          ),
        ),
        plan: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('Subscription plan'),
        ),
        'termination-protection': v.optional(
          v.pipe(
            v.boolean(),
            v.description('Service is protected against termination and powering off'),
          ),
        ),
        version: v.optional(
          v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('ClickHouse major version')),
        ),
        'ip-filter': v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
            ),
          ),
        ),
        'clickhouse-settings': v.optional(
          v.pipe(JsonSchemaClickhouseSchema, v.description('ClickHouse-specific settings')),
        ),
        'fork-from-service': v.optional(
          v.pipe(DbaasServiceNameSchema, v.description('Service to fork from')),
        ),
        'recovery-backup-name': v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description(
              'Name of a backup to recover from for services that support backup names',
            ),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDbaasClickhouseName: t.procedure
    .input(v.object({ name: v.string() }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDbaasClickhouseServiceNameRole: t.procedure
    .input(v.object({ 'service-name': DbaasServiceNameSchema }))
    .output(DbaasClickhouseRolesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDbaasClickhouseServiceNameRoleRoleUuid: t.procedure
    .input(
      v.object({
        'service-name': DbaasServiceNameSchema,
        'role-uuid': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDbaasClickhouseServiceNameUserUsernamePasswordReset: t.procedure
    .input(
      v.object({
        'service-name': DbaasServiceNameSchema,
        username: DbaasUserUsernameSchema,
        password: v.optional(v.pipe(DbaasUserPasswordSchema, v.description('New password'))),
      }),
    )
    .output(DbaasUserClickhouseSecretsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDbaasClickhouseServiceNameAclConfig: t.procedure
    .input(v.object({ 'service-name': DbaasServiceNameSchema }))
    .output(DbaasClickhouseAclConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDbaasClickhouseServiceNameUser: t.procedure
    .input(v.object({ 'service-name': DbaasServiceNameSchema }))
    .output(DbaasClickhouseUsersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDbaasClickhouseServiceNameUser: t.procedure
    .input(
      v.object({
        'service-name': DbaasServiceNameSchema,
        username: v.pipe(DbaasUserUsernameSchema, v.description('Username')),
        password: v.optional(v.pipe(DbaasUserPasswordSchema, v.description('Password'))),
        roles: v.optional(
          v.pipe(
            v.array(DbaasClickhouseUserRoleInputSchema),
            v.description('ClickHouse roles to grant to the user'),
          ),
        ),
      }),
    )
    .output(DbaasUserClickhouseSecretsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDbaasClickhouseServiceNameUserUsernamePasswordReveal: t.procedure
    .input(v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
    .output(DbaasUserClickhouseSecretsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDbaasClickhouseServiceNameUserUserUuid: t.procedure
    .input(
      v.object({
        'service-name': DbaasServiceNameSchema,
        'user-uuid': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDbaasClickhouseNameMaintenanceStart: t.procedure
    .input(v.object({ name: DbaasServiceNameSchema }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
