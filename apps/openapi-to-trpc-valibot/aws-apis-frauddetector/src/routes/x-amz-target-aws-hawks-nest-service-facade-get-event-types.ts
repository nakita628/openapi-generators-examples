import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetEventTypesResultSchema, IdentifierSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeGetEventTypesRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeGetEventTypes: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          name: v.intersect([IdentifierSchema, v.pipe(v.any(), v.description('The name.'))]),
        }),
      ),
    )
    .output(GetEventTypesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
