import { os } from '@orpc/server'
import * as z from 'zod'

export const getMosaikBabelfee = os
  .route({ method: 'GET', path: '/mosaik/babelfee/', tags: ['babel-fee-controller'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMosaikBabelfeeNewoffer = os
  .route({
    method: 'GET',
    path: '/mosaik/babelfee/newoffer',
    tags: ['babel-fee-new-offer-controller'],
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMosaikBabelfeeNewofferDoit = os
  .route({
    method: 'POST',
    path: '/mosaik/babelfee/newoffer/doit',
    tags: ['babel-fee-new-offer-controller'],
  })
  .input(z.record(z.string(), z.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMosaikBabelfeeNewofferNewInput = os
  .route({
    method: 'POST',
    path: '/mosaik/babelfee/newoffer/new-input',
    tags: ['babel-fee-new-offer-controller'],
  })
  .input(z.record(z.string(), z.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMosaikBabelfeeNotificationcheck = os
  .route({
    method: 'GET',
    path: '/mosaik/babelfee/notificationcheck',
    tags: ['babel-fee-controller'],
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMosaikBoxconsolidation = os
  .route({
    method: 'GET',
    path: '/mosaik/boxconsolidation/',
    tags: ['box-consolidation-controller'],
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMosaikBoxconsolidationConsolidateP2pkaddress = os
  .route({
    method: 'GET',
    path: '/mosaik/boxconsolidation/consolidate/{p2pkaddress}',
    tags: ['box-consolidation-controller'],
  })
  .input(z.object({ p2pkaddress: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMosaikTokenburn = os
  .route({ method: 'GET', path: '/mosaik/tokenburn', tags: ['token-burn-controller'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMosaikTokenburnGetUuid = os
  .route({ method: 'GET', path: '/mosaik/tokenburn/get/{uuid}', tags: ['token-burn-controller'] })
  .input(z.object({ uuid: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMosaikTokenburnPrepare = os
  .route({ method: 'POST', path: '/mosaik/tokenburn/prepare', tags: ['token-burn-controller'] })
  .input(z.record(z.string(), z.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
