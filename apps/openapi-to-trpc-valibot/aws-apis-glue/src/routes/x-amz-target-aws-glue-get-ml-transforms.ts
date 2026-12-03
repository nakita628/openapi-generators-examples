import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  GetMLTransformsResponseSchema,
  TransformFilterCriteriaSchema,
  TransformSortCriteriaSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetMLTransformsRouter = t.router({
  postXAmzTargetAWSGlueGetMLTransforms: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          Filter: v.intersect([
            TransformFilterCriteriaSchema,
            v.pipe(v.any(), v.description('The filter transformation criteria.')),
          ]),
          Sort: v.intersect([
            TransformSortCriteriaSchema,
            v.pipe(v.any(), v.description('The sorting criteria.')),
          ]),
        }),
      ),
    )
    .output(GetMLTransformsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
