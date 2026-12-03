import { os } from '@orpc/server'
import * as z from 'zod'

export const getRidesPagePagePerPagePerPage = os
  .route({
    method: 'GET',
    path: '/rides?page={page}&per_page={per_page}',
    tags: ['Rides'],
    summary: 'Get all user rides',
  })
  .input(
    z.object({
      page: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      per_page: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRidesPagePagePerPagePerPage = os
  .route({
    method: 'POST',
    path: '/rides?page={page}&per_page={per_page}',
    tags: ['Rides'],
    summary: 'Create a ride',
    successStatus: 201,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
