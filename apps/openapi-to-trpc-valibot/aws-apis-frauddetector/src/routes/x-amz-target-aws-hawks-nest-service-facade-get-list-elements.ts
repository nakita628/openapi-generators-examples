import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetListElementsResultSchema, NoDashIdentifierSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeGetListElementsRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeGetListElements: t.procedure
    .input(
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        name: v.intersect([
          NoDashIdentifierSchema,
          v.pipe(v.any(), v.description(' The name of the list. ')),
        ]),
      }),
    )
    .output(GetListElementsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
