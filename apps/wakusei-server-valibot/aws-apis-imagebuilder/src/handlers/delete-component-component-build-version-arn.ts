import { os } from '@orpc/server'
import * as v from 'valibot'
import { DeleteComponentResponseSchema } from '../components'

export const deleteDeleteComponentComponentBuildVersionArn = os
  .route({
    method: 'DELETE',
    path: '/DeleteComponent#componentBuildVersionArn',
    description: 'Deletes a component build version.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      componentBuildVersionArn: v.pipe(
        v.string(),
        v.regex(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):component\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
        ),
      ),
    }),
  )
  .output(DeleteComponentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
