import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ListMLTransformsResponseSchema,
  TagsMapSchema,
  TransformFilterCriteriaSchema,
  TransformSortCriteriaSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueListMLTransformsRouter = t.router({
  postXAmzTargetAWSGlueListMLTransforms: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filter: z
          .intersection(
            TransformFilterCriteriaSchema,
            z
              .any()
              .meta({
                description:
                  'A <code>TransformFilterCriteria</code> used to filter the machine learning transforms.',
              }),
          )
          .exactOptional(),
        Sort: z
          .intersection(
            TransformSortCriteriaSchema,
            z
              .any()
              .meta({
                description:
                  'A <code>TransformSortCriteria</code> used to sort the machine learning transforms.',
              }),
          )
          .exactOptional(),
        Tags: z
          .intersection(
            TagsMapSchema,
            z.any().meta({ description: 'Specifies to return only these tagged resources.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListMLTransformsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
