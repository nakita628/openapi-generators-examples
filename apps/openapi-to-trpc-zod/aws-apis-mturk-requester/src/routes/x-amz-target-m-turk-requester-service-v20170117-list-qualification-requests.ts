import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EntityIdSchema, ListQualificationRequestsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117ListQualificationRequestsRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117ListQualificationRequests: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        QualificationTypeId: z
          .intersection(
            EntityIdSchema,
            z.any().meta({ description: 'The ID of the QualificationType.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListQualificationRequestsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
