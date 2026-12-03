import { os } from '@orpc/server'
import { ServerSchema } from '../components'

export const getServer = os
  .route({ method: 'GET', path: '/server', tags: ['Server'], summary: 'Fetch Server information' })
  .output(ServerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServer = os
  .route({ method: 'PUT', path: '/server', tags: ['Server'], summary: 'Update Server information' })
  .input(ServerSchema)
  .output(ServerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
