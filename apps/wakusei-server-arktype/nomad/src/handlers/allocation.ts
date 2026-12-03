import { os } from '@orpc/server'
import { type } from 'arktype'
import { AllocStopResponseSchema, AllocationSchema, ServiceRegistrationSchema } from '../components'

export const getAllocationAllocID = os
  .route({ method: 'GET', path: '/allocation/{allocID}', tags: ['Allocations'] })
  .input(
    type({
      allocID: type('string'),
      'region?': type('string'),
      'namespace?': type('string'),
      'wait?': type('string'),
      'stale?': type('string'),
      'prefix?': type('string'),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': type('string'),
    }),
  )
  .output(AllocationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAllocationAllocIDServices = os
  .route({ method: 'GET', path: '/allocation/{allocID}/services', tags: ['Allocations'] })
  .input(
    type({
      allocID: type('string'),
      'region?': type('string'),
      'namespace?': type('string'),
      'wait?': type('string'),
      'stale?': type('string'),
      'prefix?': type('string'),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': type('string'),
    }),
  )
  .output(type(ServiceRegistrationSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAllocationAllocIDStop = os
  .route({ method: 'POST', path: '/allocation/{allocID}/stop', tags: ['Allocations'] })
  .input(
    type({
      allocID: type('string'),
      'region?': type('string'),
      'namespace?': type('string'),
      'wait?': type('string'),
      'stale?': type('string'),
      'prefix?': type('string'),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': type('string'),
      'no_shutdown_delay?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(AllocStopResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
