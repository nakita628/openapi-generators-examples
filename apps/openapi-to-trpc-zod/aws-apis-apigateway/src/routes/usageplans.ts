import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ApiStageSchema,
  DoubleSchema,
  IntegerSchema,
  PatchOperationSchema,
  QuotaPeriodTypeSchema,
  StringSchema,
  UsagePlanKeySchema,
  UsagePlanKeysSchema,
  UsagePlanSchema,
  UsagePlansSchema,
  UsageSchema,
} from '../components'

const t = initTRPC.create()

export const usageplansRouter = t.router({
  getUsageplans: t.procedure
    .input(
      z.object({
        position: z.string().exactOptional(),
        keyId: z.string().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(UsagePlansSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsageplans: t.procedure
    .input(
      z.object({
        name: z.string().meta({ description: 'The name of the usage plan.' }),
        description: z
          .string()
          .meta({ description: 'The description of the usage plan.' })
          .exactOptional(),
        apiStages: z
          .array(ApiStageSchema)
          .meta({ description: 'The associated API stages of the usage plan.' })
          .exactOptional(),
        throttle: z
          .object({
            burstLimit: z
              .intersection(
                IntegerSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The API target request burst rate limit. This allows more requests through for a period of time than the target rate limit.',
                  }),
              )
              .exactOptional(),
            rateLimit: z
              .intersection(
                DoubleSchema,
                z.any().meta({ description: 'The API target request rate limit.' }),
              )
              .exactOptional(),
          })
          .meta({ description: ' The API request rate limits.' })
          .exactOptional(),
        quota: z
          .object({
            limit: z
              .intersection(
                IntegerSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The target maximum number of requests that can be made in a given time period.',
                  }),
              )
              .exactOptional(),
            offset: z
              .intersection(
                IntegerSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The number of requests subtracted from the given limit in the initial time period.',
                  }),
              )
              .exactOptional(),
            period: z
              .intersection(
                QuotaPeriodTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The time period in which the limit applies. Valid values are "DAY", "WEEK" or "MONTH".',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Quotas configured for a usage plan.' })
          .exactOptional(),
        tags: z
          .record(z.string(), StringSchema)
          .meta({
            description:
              'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
          })
          .exactOptional(),
      }),
    )
    .output(UsagePlanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsageplansUsageplanIdKeys: t.procedure
    .input(
      z.object({
        usageplanId: z.string(),
        position: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        name: z.string().exactOptional(),
      }),
    )
    .output(UsagePlanKeysSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsageplansUsageplanIdKeys: t.procedure
    .input(
      z.object({
        usageplanId: z.string(),
        keyId: z
          .string()
          .meta({ description: 'The identifier of a UsagePlanKey resource for a plan customer.' }),
        keyType: z
          .string()
          .meta({ description: 'The type of a UsagePlanKey resource for a plan customer.' }),
      }),
    )
    .output(UsagePlanKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsageplansUsageplanId: t.procedure
    .input(z.object({ usageplanId: z.string() }))
    .output(UsagePlanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsageplansUsageplanId: t.procedure
    .input(z.object({ usageplanId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsageplansUsageplanId: t.procedure
    .input(
      z.object({
        usageplanId: z.string(),
        patchOperations: z
          .array(PatchOperationSchema)
          .meta({
            description:
              'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
          })
          .exactOptional(),
      }),
    )
    .output(UsagePlanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsageplansUsageplanIdKeysKeyId: t.procedure
    .input(z.object({ usageplanId: z.string(), keyId: z.string() }))
    .output(UsagePlanKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsageplansUsageplanIdKeysKeyId: t.procedure
    .input(z.object({ usageplanId: z.string(), keyId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsageplansUsageplanIdUsageStartDateEndDate: t.procedure
    .input(
      z.object({
        usageplanId: z.string(),
        keyId: z.string().exactOptional(),
        startDate: z.string(),
        endDate: z.string(),
        position: z.string().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(UsageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsageplansUsageplanIdKeysKeyIdUsage: t.procedure
    .input(
      z.object({
        usageplanId: z.string(),
        keyId: z.string(),
        patchOperations: z
          .array(PatchOperationSchema)
          .meta({
            description:
              'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
          })
          .exactOptional(),
      }),
    )
    .output(UsageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
