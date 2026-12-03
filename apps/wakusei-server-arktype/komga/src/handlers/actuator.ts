import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActuatorInfo = os
  .route({
    method: 'GET',
    path: '/actuator/info',
    tags: ['Management'],
    summary: 'Get server information',
    description: 'Required role: **ADMIN**',
  })
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
