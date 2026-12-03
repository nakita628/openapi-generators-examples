import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ImageNameSchema,
  ImageVersionNumberSchema,
  ListAliasesResponseSchema,
  SageMakerImageVersionAliasSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListAliasesRouter = t.router({
  postXAmzTargetSageMakerListAliases: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
