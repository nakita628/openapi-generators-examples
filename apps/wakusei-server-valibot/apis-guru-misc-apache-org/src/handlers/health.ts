import { os } from '@orpc/server'
import { HealthInfoSchema } from '../components'

export const getHealth = os
  .route({
    method: 'GET',
    path: '/health',
    tags: ['Monitoring'],
    summary: 'Get instance status',
    description:
      "Get the status of Airflow's metadatabase and scheduler. It includes info about\nmetadatabase and last heartbeat of scheduler.\n",
    successDescription: 'Success.',
  })
  .output(HealthInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
