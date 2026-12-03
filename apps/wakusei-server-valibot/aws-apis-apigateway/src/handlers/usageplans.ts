import { os } from '@orpc/server'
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

export const getUsageplans = os
  .route({
    method: 'GET',
    path: '/usageplans',
    description: "Gets all the usage plans of the caller's account.",
    successDescription: 'Success',
  })
  .input(
    v.object({
      position: v.optional(v.string()),
      keyId: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(UsagePlansSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsageplans = os
  .route({
    method: 'POST',
    path: '/usageplans',
    description:
      'Creates a usage plan with the throttle and quota limits, as well as the associated API stages, specified in the payload. ',
    successStatus: 201,
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsageplansUsageplanIdKeys = os
  .route({
    method: 'GET',
    path: '/usageplans/{usageplanId}/keys',
    description:
      'Gets all the usage plan keys representing the API keys added to a specified usage plan.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      usageplanId: v.string(),
      position: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      name: v.optional(v.string()),
    }),
  )
  .output(UsagePlanKeysSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsageplansUsageplanIdKeys = os
  .route({
    method: 'POST',
    path: '/usageplans/{usageplanId}/keys',
    description: 'Creates a usage plan key for adding an existing API key to a usage plan.',
    successStatus: 201,
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsageplansUsageplanId = os
  .route({
    method: 'GET',
    path: '/usageplans/{usageplanId}',
    description: 'Gets a usage plan of a given plan identifier.',
    successDescription: 'Success',
  })
  .input(v.object({ usageplanId: v.string() }))
  .output(UsagePlanSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsageplansUsageplanId = os
  .route({
    method: 'DELETE',
    path: '/usageplans/{usageplanId}',
    description: 'Deletes a usage plan of a given plan Id.',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(v.object({ usageplanId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsageplansUsageplanId = os
  .route({
    method: 'PATCH',
    path: '/usageplans/{usageplanId}',
    description: 'Updates a usage plan of a given plan Id.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsageplansUsageplanIdKeysKeyId = os
  .route({
    method: 'GET',
    path: '/usageplans/{usageplanId}/keys/{keyId}',
    description: 'Gets a usage plan key of a given key identifier.',
    successDescription: 'Success',
  })
  .input(v.object({ usageplanId: v.string(), keyId: v.string() }))
  .output(UsagePlanKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsageplansUsageplanIdKeysKeyId = os
  .route({
    method: 'DELETE',
    path: '/usageplans/{usageplanId}/keys/{keyId}',
    description:
      'Deletes a usage plan key and remove the underlying API key from the associated usage plan.',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(v.object({ usageplanId: v.string(), keyId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsageplansUsageplanIdUsageStartDateEndDate = os
  .route({
    method: 'GET',
    path: '/usageplans/{usageplanId}/usage#startDate&endDate',
    description: 'Gets the usage data of a usage plan in a specified time interval.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      usageplanId: v.string(),
      keyId: v.optional(v.string()),
      startDate: v.string(),
      endDate: v.string(),
      position: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(UsageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsageplansUsageplanIdKeysKeyIdUsage = os
  .route({
    method: 'PATCH',
    path: '/usageplans/{usageplanId}/keys/{keyId}/usage',
    description:
      'Grants a temporary extension to the remaining quota of a usage plan associated with a specified API key.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
