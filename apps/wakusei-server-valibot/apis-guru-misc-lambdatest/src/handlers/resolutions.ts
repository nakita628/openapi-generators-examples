import { os } from '@orpc/server'
import { ResolutionsSchema } from '../components'

export const getResolutions = os
  .route({
    method: 'GET',
    path: '/resolutions',
    tags: ['Get Resolutions'],
    summary: 'Fetch all available resolution on different OS',
    description: 'Fetch all available resolution on different OS',
    successDescription: 'successful operation',
  })
  .output(ResolutionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
