import { os } from '@orpc/server'
import { LocationUpdateContentSchema, OperationStatusSchema } from '../components'

export const postLocation = os
  .route({
    method: 'POST',
    path: '/location',
    tags: ['User'],
    summary:
      "Log user's current location. This data is used in our Intelligent Project Manager for various data analysis, including project prioritization for vendors and account validation.",
    successDescription: 'Successful operation',
  })
  .input(LocationUpdateContentSchema)
  .output(OperationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
