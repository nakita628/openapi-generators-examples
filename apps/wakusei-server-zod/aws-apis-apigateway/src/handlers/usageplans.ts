import { os } from '@orpc/server'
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

export const getUsageplans = os
  .route({
    method: 'GET',
    path: '/usageplans',
    description: "Gets all the usage plans of the caller's account.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      position: z.string().exactOptional(),
      keyId: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      usageplanId: z.string(),
      position: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      name: z.string().exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsageplansUsageplanId = os
  .route({
    method: 'GET',
    path: '/usageplans/{usageplanId}',
    description: 'Gets a usage plan of a given plan identifier.',
    successDescription: 'Success',
  })
  .input(z.object({ usageplanId: z.string() }))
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
  .input(z.object({ usageplanId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsageplansUsageplanId = os
  .route({
    method: 'PATCH',
    path: '/usageplans/{usageplanId}',
    description: 'Updates a usage plan of a given plan Id.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsageplansUsageplanIdKeysKeyId = os
  .route({
    method: 'GET',
    path: '/usageplans/{usageplanId}/keys/{keyId}',
    description: 'Gets a usage plan key of a given key identifier.',
    successDescription: 'Success',
  })
  .input(z.object({ usageplanId: z.string(), keyId: z.string() }))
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
  .input(z.object({ usageplanId: z.string(), keyId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsageplansUsageplanIdUsageStartDateEndDate = os
  .route({
    method: 'GET',
    path: '/usageplans/{usageplanId}/usage#startDate&endDate',
    description: 'Gets the usage data of a usage plan in a specified time interval.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      usageplanId: z.string(),
      keyId: z.string().exactOptional(),
      startDate: z.string(),
      endDate: z.string(),
      position: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
