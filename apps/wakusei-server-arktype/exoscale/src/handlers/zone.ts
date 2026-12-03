import { os } from '@orpc/server'
import { type } from 'arktype'
import { ZoneSchema } from '../components'

export const getZone = os
  .route({
    method: 'GET',
    path: '/zone',
    tags: ['zone'],
    summary: 'List Zones',
    successDescription: '200',
  })
  .output(type({ 'zones?': type(ZoneSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
