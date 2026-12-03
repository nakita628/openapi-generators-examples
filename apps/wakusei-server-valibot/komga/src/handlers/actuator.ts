import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActuatorInfo = os
  .route({
    method: 'GET',
    path: '/actuator/info',
    tags: ['Management'],
    summary: 'Get server information',
    description: 'Required role: **ADMIN**',
  })
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
