import { os } from '@orpc/server'
import { SystemStatusSchema } from '../components'

export const getStatus = os
  .route({
    method: 'GET',
    path: '/status',
    tags: ['status'],
    summary: 'Check Portainer status',
    description:
      'Deprecated: use the `/system/status` endpoint instead.\nRetrieve Portainer status\n**Access policy**: public',
    deprecated: true,
    successDescription: 'Success',
  })
  .output(SystemStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
