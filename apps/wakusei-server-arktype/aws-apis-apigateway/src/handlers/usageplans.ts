import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'position?': type('string'),
      'keyId?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      name: type('string').describe('The name of the usage plan.'),
      'description?': type('string').describe('The description of the usage plan.'),
      'apiStages?': type(ApiStageSchema)
        .array()
        .describe('The associated API stages of the usage plan.'),
      'throttle?': type({
        'burstLimit?': type(IntegerSchema).and(
          type('unknown').describe(
            'The API target request burst rate limit. This allows more requests through for a period of time than the target rate limit.',
          ),
        ),
        'rateLimit?': type(DoubleSchema).and(
          type('unknown').describe('The API target request rate limit.'),
        ),
      }).describe(' The API request rate limits.'),
      'quota?': type({
        'limit?': type(IntegerSchema).and(
          type('unknown').describe(
            'The target maximum number of requests that can be made in a given time period.',
          ),
        ),
        'offset?': type(IntegerSchema).and(
          type('unknown').describe(
            'The number of requests subtracted from the given limit in the initial time period.',
          ),
        ),
        'period?': type(QuotaPeriodTypeSchema).and(
          type('unknown').describe(
            'The time period in which the limit applies. Valid values are "DAY", "WEEK" or "MONTH".',
          ),
        ),
      }).describe('Quotas configured for a usage plan.'),
      'tags?': type({ '[string]': StringSchema }).describe(
        'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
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
    type({
      usageplanId: type('string'),
      'position?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'name?': type('string'),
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
    type({
      usageplanId: type('string'),
      keyId: type('string').describe(
        'The identifier of a UsagePlanKey resource for a plan customer.',
      ),
      keyType: type('string').describe('The type of a UsagePlanKey resource for a plan customer.'),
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
  .input(type({ usageplanId: type('string') }))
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
  .input(type({ usageplanId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsageplansUsageplanId = os
  .route({
    method: 'PATCH',
    path: '/usageplans/{usageplanId}',
    description: 'Updates a usage plan of a given plan Id.',
    successDescription: 'Success',
  })
  .input(
    type({
      usageplanId: type('string'),
      'patchOperations?': type(PatchOperationSchema)
        .array()
        .describe(
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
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
  .input(type({ usageplanId: type('string'), keyId: type('string') }))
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
  .input(type({ usageplanId: type('string'), keyId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsageplansUsageplanIdUsageStartDateEndDate = os
  .route({
    method: 'GET',
    path: '/usageplans/{usageplanId}/usage#startDate&endDate',
    description: 'Gets the usage data of a usage plan in a specified time interval.',
    successDescription: 'Success',
  })
  .input(
    type({
      usageplanId: type('string'),
      'keyId?': type('string'),
      startDate: type('string'),
      endDate: type('string'),
      'position?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      usageplanId: type('string'),
      keyId: type('string'),
      'patchOperations?': type(PatchOperationSchema)
        .array()
        .describe(
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
        ),
    }),
  )
  .output(UsageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
