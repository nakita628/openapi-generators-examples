import { os } from '@orpc/server'
import * as v from 'valibot'
import { ZoneSchema } from '../components'

export const getZone = os
  .route({
    method: 'GET',
    path: '/zone',
    tags: ['zone'],
    summary: 'List Zones',
    successDescription: '200',
  })
  .output(v.partial(v.object({ zones: v.array(ZoneSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
