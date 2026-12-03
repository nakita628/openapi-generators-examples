import { os } from '@orpc/server'
import { type } from 'arktype'

export const getPassportsId = os
  .route({ method: 'GET', path: '/passports/{id}', successDescription: 'Ok' })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPassportsId = os
  .route({ method: 'POST', path: '/passports/{id}', successDescription: 'Ok' })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
