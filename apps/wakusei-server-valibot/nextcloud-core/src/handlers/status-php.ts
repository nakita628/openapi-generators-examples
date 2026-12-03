import { os } from '@orpc/server'
import { StatusSchema } from '../components'

export const getStatusPhp = os
  .route({ method: 'GET', path: '/status.php', successDescription: 'Status returned' })
  .output(StatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
