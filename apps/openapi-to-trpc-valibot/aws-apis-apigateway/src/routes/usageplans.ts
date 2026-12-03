import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          position: v.string(),
          keyId: v.string(),
          limit: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(UsagePlansSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsageplans: t.procedure
    .input(
      v.object({
        name: v.pipe(v.string(), v.description('The name of the usage plan.')),
        description: v.optional(
          v.pipe(v.string(), v.description('The description of the usage plan.')),
        ),
        apiStages: v.optional(
          v.pipe(
            v.array(ApiStageSchema),
            v.description('The associated API stages of the usage plan.'),
          ),
        ),
        throttle: v.optional(
          v.pipe(
            v.partial(
              v.object({
                burstLimit: v.intersect([
                  IntegerSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The API target request burst rate limit. This allows more requests through for a period of time than the target rate limit.',
                    ),
                  ),
                ]),
                rateLimit: v.intersect([
                  DoubleSchema,
                  v.pipe(v.any(), v.description('The API target request rate limit.')),
                ]),
              }),
            ),
            v.description(' The API request rate limits.'),
          ),
        ),
        quota: v.optional(
          v.pipe(
            v.partial(
              v.object({
                limit: v.intersect([
                  IntegerSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The target maximum number of requests that can be made in a given time period.',
                    ),
                  ),
                ]),
                offset: v.intersect([
                  IntegerSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The number of requests subtracted from the given limit in the initial time period.',
                    ),
                  ),
                ]),
                period: v.intersect([
                  QuotaPeriodTypeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The time period in which the limit applies. Valid values are "DAY", "WEEK" or "MONTH".',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Quotas configured for a usage plan.'),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), StringSchema),
            v.description(
              'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
            ),
          ),
        ),
      }),
    )
    .output(UsagePlanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsageplansUsageplanIdKeys: t.procedure
    .input(
      v.object({
        usageplanId: v.string(),
        position: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        name: v.optional(v.string()),
      }),
    )
    .output(UsagePlanKeysSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsageplansUsageplanIdKeys: t.procedure
    .input(
      v.object({
        usageplanId: v.string(),
        keyId: v.pipe(
          v.string(),
          v.description('The identifier of a UsagePlanKey resource for a plan customer.'),
        ),
        keyType: v.pipe(
          v.string(),
          v.description('The type of a UsagePlanKey resource for a plan customer.'),
        ),
      }),
    )
    .output(UsagePlanKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsageplansUsageplanId: t.procedure
    .input(v.object({ usageplanId: v.string() }))
    .output(UsagePlanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsageplansUsageplanId: t.procedure
    .input(v.object({ usageplanId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsageplansUsageplanId: t.procedure
    .input(
      v.object({
        usageplanId: v.string(),
        patchOperations: v.optional(
          v.pipe(
            v.array(PatchOperationSchema),
            v.description(
              'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
            ),
          ),
        ),
      }),
    )
    .output(UsagePlanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsageplansUsageplanIdKeysKeyId: t.procedure
    .input(v.object({ usageplanId: v.string(), keyId: v.string() }))
    .output(UsagePlanKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsageplansUsageplanIdKeysKeyId: t.procedure
    .input(v.object({ usageplanId: v.string(), keyId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsageplansUsageplanIdUsageStartDateEndDate: t.procedure
    .input(
      v.object({
        usageplanId: v.string(),
        keyId: v.optional(v.string()),
        startDate: v.string(),
        endDate: v.string(),
        position: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(UsageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsageplansUsageplanIdKeysKeyIdUsage: t.procedure
    .input(
      v.object({
        usageplanId: v.string(),
        keyId: v.string(),
        patchOperations: v.optional(
          v.pipe(
            v.array(PatchOperationSchema),
            v.description(
              'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
            ),
          ),
        ),
      }),
    )
    .output(UsageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
