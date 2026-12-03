import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ImageNameSchema,
  ImageVersionNumberSchema,
  ListAliasesResponseSchema,
  SageMakerImageVersionAliasSchema,
} from '../components'

export const postXAmzTargetSageMakerListAliases = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListAliases',
    description: 'Lists the aliases of a specified image or image version.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      ImageName: z.intersection(
        ImageNameSchema,
        z.any().meta({ description: 'The name of the image.' }),
      ),
      Alias: z
        .intersection(
          SageMakerImageVersionAliasSchema,
          z.any().meta({ description: 'The alias of the image version.' }),
        )
        .exactOptional(),
      Version: z
        .intersection(
          ImageVersionNumberSchema,
          z
            .any()
            .meta({
              description:
                'The version of the image. If image version is not specified, the aliases of all versions of the image are listed.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListAliasesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
