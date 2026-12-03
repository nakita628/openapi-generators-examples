import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      RoleArn: z
        .string()
        .regex(/arn:aws:iam::[0-9]*:role\/.*/)
        .meta({
          description: 'The new role to use for the given resource registered in Lake Formation.',
        }),
      ResourceArn: z.string().meta({ description: 'The resource ARN.' }),
      WithFederation: z
        .boolean()
        .meta({ description: 'Whether or not the resource is a federated resource.' })
        .exactOptional(),
    }),
  )
  .output(UpdateResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
