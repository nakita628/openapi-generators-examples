import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      RoleArn: v.pipe(
        v.pipe(v.string(), v.regex(/arn:aws:iam::[0-9]*:role\/.*/)),
        v.description('The new role to use for the given resource registered in Lake Formation.'),
      ),
      ResourceArn: v.pipe(v.string(), v.description('The resource ARN.')),
      WithFederation: v.optional(
        v.pipe(v.boolean(), v.description('Whether or not the resource is a federated resource.')),
      ),
    }),
  )
  .output(UpdateResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
