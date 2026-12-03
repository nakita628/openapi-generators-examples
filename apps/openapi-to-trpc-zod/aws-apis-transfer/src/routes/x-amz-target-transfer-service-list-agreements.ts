import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListAgreementsResponseSchema, ServerIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceListAgreementsRouter = t.router({
  postXAmzTargetTransferServiceListAgreements: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ServerId: z.intersection(
          ServerIdSchema,
          z
            .any()
            .meta({
              description: 'The identifier of the server for which you want a list of agreements.',
            }),
        ),
      }),
    )
    .output(ListAgreementsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
