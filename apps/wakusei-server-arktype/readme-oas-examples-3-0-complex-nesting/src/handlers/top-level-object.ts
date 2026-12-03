import { os } from '@orpc/server'
import { ObjectOfEverythingSchema } from '../components'

export const postTopLevelObjectOfEverything = os
  .route({
    method: 'POST',
    path: '/top-level-object/of-everything',
    summary: 'Object of Everything',
  })
  .input(ObjectOfEverythingSchema)
  .output(ObjectOfEverythingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
