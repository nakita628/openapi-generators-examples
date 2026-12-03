import { os } from '@orpc/server'
import * as v from 'valibot'

export const getServicesActive = os
  .route({
    method: 'GET',
    path: '/services/active',
    tags: ['Dictionaries'],
    summary: 'Returns active services list',
    description: 'Returns active workflows list',
  })
  .input(v.object({ nameEquals: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicesAll = os
  .route({
    method: 'GET',
    path: '/services/all',
    tags: ['Dictionaries'],
    summary: 'Returns services list',
    description: 'Returns workflows list. Both active and not active ones.',
  })
  .input(v.object({ nameEquals: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
