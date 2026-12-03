import { os } from '@orpc/server'
import * as z from 'zod'
import { DriverSchema } from '../components'

export const getDrivers = os
  .route({
    method: 'GET',
    path: '/drivers',
    tags: ['Drivers'],
    summary: 'Fetch a list of Drivers',
    description: 'Without params, it returns a list of Drivers the user has access to',
  })
  .input(
    z.object({
      all: z.stringbool().exactOptional(),
      userId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      deviceId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      groupId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      refresh: z.stringbool().exactOptional(),
    }),
  )
  .output(z.array(DriverSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDrivers = os
  .route({ method: 'POST', path: '/drivers', tags: ['Drivers'], summary: 'Create a Driver' })
  .input(DriverSchema)
  .output(DriverSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDriversId = os
  .route({ method: 'PUT', path: '/drivers/{id}', tags: ['Drivers'], summary: 'Update a Driver' })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      attributes: z.object({}).exactOptional(),
      name: z.string().exactOptional(),
      uniqueId: z.string().exactOptional(),
    }),
  )
  .output(DriverSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDriversId = os
  .route({
    method: 'DELETE',
    path: '/drivers/{id}',
    tags: ['Drivers'],
    summary: 'Delete a Driver',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
