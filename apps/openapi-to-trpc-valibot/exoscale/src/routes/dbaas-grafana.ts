import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DbaasServiceGrafanaSchema,
  DbaasServiceNameSchema,
  DbaasUserGrafanaSecretsSchema,
  DbaasUserPasswordSchema,
  DbaasUserUsernameSchema,
  JsonSchemaGrafanaSchema,
  OperationSchema,
} from '../components'

const t = initTRPC.create()

export const dbaasGrafanaRouter = t.router({
  putDbaasGrafanaNameMaintenanceStart: t.procedure
    .input(v.object({ name: DbaasServiceNameSchema }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDbaasGrafanaServiceNameUserUsernamePasswordReveal: t.procedure
    .input(v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
    .output(DbaasUserGrafanaSecretsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDbaasGrafanaServiceNameUserUsernamePasswordReset: t.procedure
    .input(
      v.object({
        'service-name': DbaasServiceNameSchema,
        username: DbaasUserUsernameSchema,
        password: v.optional(v.pipe(DbaasUserPasswordSchema, v.description('New password'))),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDbaasGrafanaName: t.procedure
    .input(v.object({ name: DbaasServiceNameSchema }))
    .output(DbaasServiceGrafanaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDbaasGrafanaName: t.procedure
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
        'grafana-settings': v.optional(
          v.pipe(JsonSchemaGrafanaSchema, v.description('Grafana specific settings')),
        ),
        'ip-filter': v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Allowed CIDR address blocks for incoming connections'),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDbaasGrafanaName: t.procedure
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
        'fork-from-service': v.optional(
          v.pipe(DbaasServiceNameSchema, v.description('Service to fork from')),
        ),
        'grafana-settings': v.optional(
          v.pipe(JsonSchemaGrafanaSchema, v.description('Grafana specific settings')),
        ),
        'ip-filter': v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Allowed CIDR address blocks for incoming connections'),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDbaasGrafanaName: t.procedure
    .input(v.object({ name: v.string() }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
