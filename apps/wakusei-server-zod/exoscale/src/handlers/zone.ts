import { os } from '@orpc/server'
import * as z from 'zod'
import { ZoneSchema } from '../components'

export const getZone = os
  .route({
    method: 'GET',
    path: '/zone',
    tags: ['zone'],
    summary: 'List Zones',
    successDescription: '200',
  })
  .output(z.object({ zones: z.array(ZoneSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
