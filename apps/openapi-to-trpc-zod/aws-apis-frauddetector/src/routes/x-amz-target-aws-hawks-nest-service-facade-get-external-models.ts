import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetExternalModelsResultSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeGetExternalModelsRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeGetExternalModels: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        modelEndpoint: z
          .intersection(
            StringSchema,
            z.any().meta({ description: 'The Amazon SageMaker model endpoint.' }),
          )
          .exactOptional(),
      }),
    )
    .output(GetExternalModelsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
