import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetModelsResultSchema, ModelIdentifierSchema, ModelTypeEnumSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeGetModelsRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeGetModels: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          modelId: v.intersect([
            ModelIdentifierSchema,
            v.pipe(v.any(), v.description('The model ID.')),
          ]),
          modelType: v.intersect([
            ModelTypeEnumSchema,
            v.pipe(v.any(), v.description('The model type.')),
          ]),
        }),
      ),
    )
    .output(GetModelsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
