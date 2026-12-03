import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DescribeModelVersionsResultSchema,
  FloatVersionStringSchema,
  ModelIdentifierSchema,
  ModelTypeEnumSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeDescribeModelVersionsRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeDescribeModelVersions: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          modelId: v.intersect([
            ModelIdentifierSchema,
            v.pipe(v.any(), v.description('The model ID.')),
          ]),
          modelVersionNumber: v.intersect([
            FloatVersionStringSchema,
            v.pipe(v.any(), v.description('The model version number.')),
          ]),
          modelType: v.intersect([
            ModelTypeEnumSchema,
            v.pipe(v.any(), v.description('The model type.')),
          ]),
        }),
      ),
    )
    .output(DescribeModelVersionsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
