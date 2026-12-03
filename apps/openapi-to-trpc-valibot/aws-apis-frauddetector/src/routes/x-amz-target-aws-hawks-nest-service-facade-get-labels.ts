import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetLabelsResultSchema, IdentifierSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeGetLabelsRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeGetLabels: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          name: v.intersect([
            IdentifierSchema,
            v.pipe(v.any(), v.description('The name of the label or labels to get.')),
          ]),
        }),
      ),
    )
    .output(GetLabelsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
