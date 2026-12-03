import { os } from '@orpc/server'
import * as v from 'valibot'

export const getStatusCodes = os
  .route({
    method: 'GET',
    path: '/status/{codes}',
    tags: ['Status codes'],
    summary: 'Return status code or random status code if more than one are given',
    successDescription: 'Success',
  })
  .input(v.object({ codes: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStatusCodes = os
  .route({
    method: 'POST',
    path: '/status/{codes}',
    tags: ['Status codes'],
    summary: 'Return status code or random status code if more than one are given',
    successDescription: 'Success',
  })
  .input(v.object({ codes: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putStatusCodes = os
  .route({
    method: 'PUT',
    path: '/status/{codes}',
    tags: ['Status codes'],
    summary: 'Return status code or random status code if more than one are given',
    successDescription: 'Success',
  })
  .input(v.object({ codes: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteStatusCodes = os
  .route({
    method: 'DELETE',
    path: '/status/{codes}',
    tags: ['Status codes'],
    summary: 'Return status code or random status code if more than one are given',
    successDescription: 'Success',
  })
  .input(v.object({ codes: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchStatusCodes = os
  .route({
    method: 'PATCH',
    path: '/status/{codes}',
    tags: ['Status codes'],
    summary: 'Return status code or random status code if more than one are given',
    successDescription: 'Success',
  })
  .input(v.object({ codes: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
