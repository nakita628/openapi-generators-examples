import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetDetectorsResultSchema, IdentifierSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeGetDetectorsRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeGetDetectors: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          detectorId: v.intersect([
            IdentifierSchema,
            v.pipe(v.any(), v.description('The detector ID.')),
          ]),
        }),
      ),
    )
    .output(GetDetectorsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
