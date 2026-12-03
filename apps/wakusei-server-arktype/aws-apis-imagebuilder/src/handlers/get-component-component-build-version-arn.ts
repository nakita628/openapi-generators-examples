import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetComponentResponseSchema } from '../components'

export const getGetComponentComponentBuildVersionArn = os
  .route({
    method: 'GET',
    path: '/GetComponent#componentBuildVersionArn',
    description: 'Gets a component object.',
    successDescription: 'Success',
  })
  .input(
    type({
      componentBuildVersionArn: type('string').and(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):component\/[a-z0-9-_]+\/(?:(?:([0-9]+|x)\.([0-9]+|x)\.([0-9]+|x))|(?:[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+))$/,
      ),
    }),
  )
  .output(GetComponentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
