import { os } from '@orpc/server'
import * as z from 'zod'

export const getPassportsId = os
  .route({ method: 'GET', path: '/passports/{id}', successDescription: 'Ok' })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPassportsId = os
  .route({ method: 'POST', path: '/passports/{id}', successDescription: 'Ok' })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
