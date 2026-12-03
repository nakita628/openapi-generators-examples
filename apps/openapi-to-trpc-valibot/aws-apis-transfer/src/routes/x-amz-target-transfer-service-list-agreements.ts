import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListAgreementsResponseSchema, ServerIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceListAgreementsRouter = t.router({
  postXAmzTargetTransferServiceListAgreements: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        ServerId: v.intersect([
          ServerIdSchema,
          v.pipe(
            v.any(),
            v.description('The identifier of the server for which you want a list of agreements.'),
          ),
        ]),
      }),
    )
    .output(ListAgreementsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
