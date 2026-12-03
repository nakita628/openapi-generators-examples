import { os } from '@orpc/server'
import * as v from 'valibot'

export const getPassportsId = os
  .route({ method: 'GET', path: '/passports/{id}', successDescription: 'Ok' })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPassportsId = os
  .route({ method: 'POST', path: '/passports/{id}', successDescription: 'Ok' })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
