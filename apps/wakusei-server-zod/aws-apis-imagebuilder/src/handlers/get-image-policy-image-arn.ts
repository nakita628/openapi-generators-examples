import { os } from '@orpc/server'
import * as z from 'zod'
import { GetImagePolicyResponseSchema } from '../components'

export const getGetImagePolicyImageArn = os
  .route({
    method: 'GET',
    path: '/GetImagePolicy#imageArn',
    description: 'Gets an image policy.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      imageArn: z
        .string()
        .regex(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
        ),
    }),
  )
  .output(GetImagePolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
