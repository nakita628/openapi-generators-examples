import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetImagePolicyResponseSchema } from '../components'

export const getGetImagePolicyImageArn = os
  .route({
    method: 'GET',
    path: '/GetImagePolicy#imageArn',
    description: 'Gets an image policy.',
    successDescription: 'Success',
  })
  .input(
    type({
      imageArn: type('string').and(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
      ),
    }),
  )
  .output(GetImagePolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
