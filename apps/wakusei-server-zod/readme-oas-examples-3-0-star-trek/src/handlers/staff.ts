import { os } from '@orpc/server'
import * as z from 'zod'
import { StaffBaseResponseSchema, StaffFullResponseSchema } from '../components'

export const getStaff = os
  .route({
    method: 'GET',
    path: '/staff',
    tags: ['Staff'],
    description: 'Retrival of a single staff',
  })
  .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
  .output(StaffFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStaffSearch = os
  .route({
    method: 'GET',
    path: '/staff/search',
    tags: ['Staff'],
    description: 'Pagination over staff',
  })
  .input(
    z.object({
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      apiKey: z.string().exactOptional(),
    }),
  )
  .output(StaffBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStaffSearch = os
  .route({ method: 'POST', path: '/staff/search', tags: ['Staff'], description: 'Searching staff' })
  .input(
    z.object({
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      sort: z.string().exactOptional(),
      apiKey: z.string().exactOptional(),
    }),
  )
  .output(StaffBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
