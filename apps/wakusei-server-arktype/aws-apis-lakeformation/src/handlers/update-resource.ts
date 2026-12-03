import { os } from '@orpc/server'
import { type } from 'arktype'
import { UpdateResourceResponseSchema } from '../components'

export const postUpdateResource = os
  .route({
    method: 'POST',
    path: '/UpdateResource',
    description:
      'Updates the data access role used for vending access to the given (registered) resource in Lake Formation. ',
    successDescription: 'Success',
  })
  .input(
    type({
      RoleArn: type('string')
        .and(/arn:aws:iam::[0-9]*:role\/.*/)
        .describe('The new role to use for the given resource registered in Lake Formation.'),
      ResourceArn: type('string').describe('The resource ARN.'),
      'WithFederation?': type('boolean').describe(
        'Whether or not the resource is a federated resource.',
      ),
    }),
  )
  .output(UpdateResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
