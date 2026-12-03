import { os } from '@orpc/server'
import { type } from 'arktype'
import { DeleteComponentResponseSchema } from '../components'

export const deleteDeleteComponentComponentBuildVersionArn = os
  .route({
    method: 'DELETE',
    path: '/DeleteComponent#componentBuildVersionArn',
    description: 'Deletes a component build version.',
    successDescription: 'Success',
  })
  .input(
    type({
      componentBuildVersionArn: type('string').and(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):component\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
      ),
    }),
  )
  .output(DeleteComponentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
