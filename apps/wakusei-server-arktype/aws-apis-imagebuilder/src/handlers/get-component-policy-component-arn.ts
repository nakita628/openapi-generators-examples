import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetComponentPolicyResponseSchema } from '../components'

export const getGetComponentPolicyComponentArn = os
  .route({
    method: 'GET',
    path: '/GetComponentPolicy#componentArn',
    description: 'Gets a component policy.',
    successDescription: 'Success',
  })
  .input(
    type({
      componentArn: type('string').and(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):component\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
      ),
    }),
  )
  .output(GetComponentPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
