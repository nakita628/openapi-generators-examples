import { os } from '@orpc/server'
import * as v from 'valibot'
import { AllocStopResponseSchema, AllocationSchema, ServiceRegistrationSchema } from '../components'

export const getAllocationAllocID = os
  .route({ method: 'GET', path: '/allocation/{allocID}', tags: ['Allocations'] })
  .input(
    v.object({
      allocID: v.string(),
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      wait: v.optional(v.string()),
      stale: v.optional(v.string()),
      prefix: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      next_token: v.optional(v.string()),
    }),
  )
  .output(AllocationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAllocationAllocIDServices = os
  .route({ method: 'GET', path: '/allocation/{allocID}/services', tags: ['Allocations'] })
  .input(
    v.object({
      allocID: v.string(),
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      wait: v.optional(v.string()),
      stale: v.optional(v.string()),
      prefix: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      next_token: v.optional(v.string()),
    }),
  )
  .output(v.array(ServiceRegistrationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAllocationAllocIDStop = os
  .route({ method: 'POST', path: '/allocation/{allocID}/stop', tags: ['Allocations'] })
  .input(
    v.object({
      allocID: v.string(),
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      wait: v.optional(v.string()),
      stale: v.optional(v.string()),
      prefix: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      next_token: v.optional(v.string()),
      no_shutdown_delay: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(AllocStopResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
