import { os } from '@orpc/server'
import * as z from 'zod'
import { MaintenanceSchema } from '../components'

export const getMaintenance = os
  .route({
    method: 'GET',
    path: '/maintenance',
    tags: ['Maintenance'],
    summary: 'Fetch a list of Maintenance',
    description: 'Without params, it returns a list of Maintenance the user has access to',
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
  .output(z.array(MaintenanceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMaintenance = os
  .route({
    method: 'POST',
    path: '/maintenance',
    tags: ['Maintenance'],
    summary: 'Create a Maintenance',
  })
  .input(MaintenanceSchema)
  .output(MaintenanceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMaintenanceId = os
  .route({
    method: 'PUT',
    path: '/maintenance/{id}',
    tags: ['Maintenance'],
    summary: 'Update a Maintenance',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      attributes: z.object({}).exactOptional(),
      name: z.string().exactOptional(),
      period: z.number().exactOptional(),
      start: z.number().exactOptional(),
      type: z.string().exactOptional(),
    }),
  )
  .output(MaintenanceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMaintenanceId = os
  .route({
    method: 'DELETE',
    path: '/maintenance/{id}',
    tags: ['Maintenance'],
    summary: 'Delete a Maintenance',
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
