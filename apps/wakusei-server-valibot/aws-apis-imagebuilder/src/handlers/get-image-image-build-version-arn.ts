import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetImageResponseSchema } from '../components'

export const getGetImageImageBuildVersionArn = os
  .route({
    method: 'GET',
    path: '/GetImage#imageBuildVersionArn',
    description: 'Gets an image.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      imageBuildVersionArn: v.pipe(
        v.string(),
        v.regex(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image\/[a-z0-9-_]+\/(?:(?:([0-9]+|x)\.([0-9]+|x)\.([0-9]+|x))|(?:[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+))$/,
        ),
      ),
    }),
  )
  .output(GetImageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
