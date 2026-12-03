import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetModelsResultSchema, ModelIdentifierSchema, ModelTypeEnumSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeGetModelsRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeGetModels: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        modelId: z
          .intersection(ModelIdentifierSchema, z.any().meta({ description: 'The model ID.' }))
          .exactOptional(),
        modelType: z
          .intersection(ModelTypeEnumSchema, z.any().meta({ description: 'The model type.' }))
          .exactOptional(),
      }),
    )
    .output(GetModelsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
