import { os } from '@orpc/server'
import { CreateWorkteamRequestSchema, CreateWorkteamResponseSchema } from '../components'

export const postXAmzTargetSageMakerCreateWorkteam = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.CreateWorkteam',
    description:
      '<p>Creates a new work team for labeling your data. A work team is defined by one or more Amazon Cognito user pools. You must first create the user pools before you can create a work team.</p> <p>You cannot create more than 25 work teams in an account and region.</p>',
    successDescription: 'Success',
  })
  .input(CreateWorkteamRequestSchema)
  .output(CreateWorkteamResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
