import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ name: DbaasServiceNameSchema }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDbaasGrafanaServiceNameUserUsernamePasswordReveal: t.procedure
    .input(z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
    .output(DbaasUserGrafanaSecretsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDbaasGrafanaServiceNameUserUsernamePasswordReset: t.procedure
    .input(
      z.object({
        'service-name': DbaasServiceNameSchema,
        username: DbaasUserUsernameSchema,
        password: DbaasUserPasswordSchema.meta({ description: 'New password' }).exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDbaasGrafanaName: t.procedure
    .input(z.object({ name: DbaasServiceNameSchema }))
    .output(DbaasServiceGrafanaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDbaasGrafanaName: t.procedure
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
        'grafana-settings': JsonSchemaGrafanaSchema.meta({
          description: 'Grafana specific settings',
        }).exactOptional(),
        'ip-filter': z
          .array(z.string())
          .meta({ description: 'Allowed CIDR address blocks for incoming connections' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDbaasGrafanaName: t.procedure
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
        'fork-from-service': DbaasServiceNameSchema.meta({
          description: 'Service to fork from',
        }).exactOptional(),
        'grafana-settings': JsonSchemaGrafanaSchema.meta({
          description: 'Grafana specific settings',
        }).exactOptional(),
        'ip-filter': z
          .array(z.string())
          .meta({ description: 'Allowed CIDR address blocks for incoming connections' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDbaasGrafanaName: t.procedure
    .input(z.object({ name: z.string() }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
