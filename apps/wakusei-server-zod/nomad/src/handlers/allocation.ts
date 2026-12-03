import { os } from '@orpc/server'
import * as z from 'zod'
import { AllocStopResponseSchema, AllocationSchema, ServiceRegistrationSchema } from '../components'

export const getAllocationAllocID = os
  .route({ method: 'GET', path: '/allocation/{allocID}', tags: ['Allocations'] })
  .input(
    z.object({
      allocID: z.string(),
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      wait: z.string().exactOptional(),
      stale: z.string().exactOptional(),
      prefix: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      next_token: z.string().exactOptional(),
    }),
  )
  .output(AllocationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAllocationAllocIDServices = os
  .route({ method: 'GET', path: '/allocation/{allocID}/services', tags: ['Allocations'] })
  .input(
    z.object({
      allocID: z.string(),
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      wait: z.string().exactOptional(),
      stale: z.string().exactOptional(),
      prefix: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      next_token: z.string().exactOptional(),
    }),
  )
  .output(z.array(ServiceRegistrationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAllocationAllocIDStop = os
  .route({ method: 'POST', path: '/allocation/{allocID}/stop', tags: ['Allocations'] })
  .input(
    z.object({
      allocID: z.string(),
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      wait: z.string().exactOptional(),
      stale: z.string().exactOptional(),
      prefix: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      next_token: z.string().exactOptional(),
      no_shutdown_delay: z.stringbool().exactOptional(),
    }),
  )
  .output(AllocStopResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
