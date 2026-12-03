import { os } from '@orpc/server'
import * as v from 'valibot'

export const getRidesPagePagePerPagePerPage = os
  .route({
    method: 'GET',
    path: '/rides?page={page}&per_page={per_page}',
    tags: ['Rides'],
    summary: 'Get all user rides',
  })
  .input(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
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
