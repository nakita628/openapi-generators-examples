import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DbaasServiceNameSchema,
  DbaasServiceThanosSchema,
  DbaasUserThanosSecretsSchema,
  DbaasUserUsernameSchema,
  JsonSchemaThanosSchema,
  OperationSchema,
} from '../components'

const t = initTRPC.create()

export const dbaasThanosRouter = t.router({
  putDbaasThanosNameMaintenanceStart: t.procedure
    .input(v.object({ name: DbaasServiceNameSchema }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDbaasThanosServiceNameUserUsernamePasswordReveal: t.procedure
    .input(v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
    .output(DbaasUserThanosSecretsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDbaasThanosName: t.procedure
    .input(v.object({ name: DbaasServiceNameSchema }))
    .output(DbaasServiceThanosSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDbaasThanosName: t.procedure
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
        'ip-filter': v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Allowed CIDR address blocks for incoming connections'),
          ),
        ),
        'thanos-settings': v.optional(
          v.pipe(JsonSchemaThanosSchema, v.description('Thanos specific settings')),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDbaasThanosName: t.procedure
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
        'ip-filter': v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Allowed CIDR address blocks for incoming connections'),
          ),
        ),
        'thanos-settings': v.optional(
          v.pipe(JsonSchemaThanosSchema, v.description('Thanos specific settings')),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDbaasThanosName: t.procedure
    .input(v.object({ name: v.string() }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
