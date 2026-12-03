import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetExternalModelsResultSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeGetExternalModelsRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeGetExternalModels: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          modelEndpoint: v.intersect([
            StringSchema,
            v.pipe(v.any(), v.description('The Amazon SageMaker model endpoint.')),
          ]),
        }),
      ),
    )
    .output(GetExternalModelsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
