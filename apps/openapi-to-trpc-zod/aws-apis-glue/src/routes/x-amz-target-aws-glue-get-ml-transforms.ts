import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  GetMLTransformsResponseSchema,
  TransformFilterCriteriaSchema,
  TransformSortCriteriaSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetMLTransformsRouter = t.router({
  postXAmzTargetAWSGlueGetMLTransforms: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filter: z
          .intersection(
            TransformFilterCriteriaSchema,
            z.any().meta({ description: 'The filter transformation criteria.' }),
          )
          .exactOptional(),
        Sort: z
          .intersection(
            TransformSortCriteriaSchema,
            z.any().meta({ description: 'The sorting criteria.' }),
          )
          .exactOptional(),
      }),
    )
    .output(GetMLTransformsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
