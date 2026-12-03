import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetListsMetadataResultSchema, NoDashIdentifierSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeGetListsMetadataRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeGetListsMetadata: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          name: v.intersect([
            NoDashIdentifierSchema,
            v.pipe(v.any(), v.description(' The name of the list. ')),
          ]),
        }),
      ),
    )
    .output(GetListsMetadataResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
