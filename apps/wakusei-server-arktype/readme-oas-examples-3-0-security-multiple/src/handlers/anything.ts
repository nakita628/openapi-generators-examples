import { os } from '@orpc/server'

export const postAnythingAnd = os
  .route({
    method: 'POST',
    path: '/anything/and',
    summary: 'Multiple forms of auth are required (&&)',
    successStatus: 201,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnythingOr = os
  .route({
    method: 'POST',
    path: '/anything/or',
    summary: 'Two forms of auth can be used, only one is required (||)',
    successStatus: 201,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnythingAndOr = os
  .route({
    method: 'POST',
    path: '/anything/and-or',
    summary:
      'Two security flows are present, one of which has multiple forms of required auth (&& ||)',
    successStatus: 201,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnythingManyAndOr = os
  .route({
    method: 'POST',
    path: '/anything/many-and-or',
    summary: 'Many security flows are present, each with multiple forms of required auth (&& ||)',
    successStatus: 201,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
