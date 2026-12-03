import { os } from '@orpc/server'
import { MultischemaOfEverythingSchema } from '../components'

export const postMultischemaOfEverything = os
  .route({
    method: 'POST',
    path: '/multischema/of-everything',
    summary: 'Multischema of Everything',
  })
  .input(MultischemaOfEverythingSchema)
  .output(MultischemaOfEverythingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
