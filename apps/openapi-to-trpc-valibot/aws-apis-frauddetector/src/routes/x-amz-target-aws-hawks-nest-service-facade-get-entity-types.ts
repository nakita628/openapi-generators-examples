import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetEntityTypesResultSchema, IdentifierSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeGetEntityTypesRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeGetEntityTypes: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          name: v.intersect([IdentifierSchema, v.pipe(v.any(), v.description('The name.'))]),
        }),
      ),
    )
    .output(GetEntityTypesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
