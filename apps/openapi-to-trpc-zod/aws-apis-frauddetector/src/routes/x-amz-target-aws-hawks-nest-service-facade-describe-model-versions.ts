import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        modelId: z
          .intersection(ModelIdentifierSchema, z.any().meta({ description: 'The model ID.' }))
          .exactOptional(),
        modelVersionNumber: z
          .intersection(
            FloatVersionStringSchema,
            z.any().meta({ description: 'The model version number.' }),
          )
          .exactOptional(),
        modelType: z
          .intersection(ModelTypeEnumSchema, z.any().meta({ description: 'The model type.' }))
          .exactOptional(),
      }),
    )
    .output(DescribeModelVersionsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
