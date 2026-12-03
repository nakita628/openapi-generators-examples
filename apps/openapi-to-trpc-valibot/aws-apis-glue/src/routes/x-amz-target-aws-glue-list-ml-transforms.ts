import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          Filter: v.intersect([
            TransformFilterCriteriaSchema,
            v.pipe(
              v.any(),
              v.description(
                'A <code>TransformFilterCriteria</code> used to filter the machine learning transforms.',
              ),
            ),
          ]),
          Sort: v.intersect([
            TransformSortCriteriaSchema,
            v.pipe(
              v.any(),
              v.description(
                'A <code>TransformSortCriteria</code> used to sort the machine learning transforms.',
              ),
            ),
          ]),
          Tags: v.intersect([
            TagsMapSchema,
            v.pipe(v.any(), v.description('Specifies to return only these tagged resources.')),
          ]),
        }),
      ),
    )
    .output(ListMLTransformsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
