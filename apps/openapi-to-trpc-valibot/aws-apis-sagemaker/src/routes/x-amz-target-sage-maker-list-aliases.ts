import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        ImageName: v.intersect([
          ImageNameSchema,
          v.pipe(v.any(), v.description('The name of the image.')),
        ]),
        Alias: v.optional(
          v.intersect([
            SageMakerImageVersionAliasSchema,
            v.pipe(v.any(), v.description('The alias of the image version.')),
          ]),
        ),
        Version: v.optional(
          v.intersect([
            ImageVersionNumberSchema,
            v.pipe(
              v.any(),
              v.description(
                'The version of the image. If image version is not specified, the aliases of all versions of the image are listed.',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(ListAliasesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
