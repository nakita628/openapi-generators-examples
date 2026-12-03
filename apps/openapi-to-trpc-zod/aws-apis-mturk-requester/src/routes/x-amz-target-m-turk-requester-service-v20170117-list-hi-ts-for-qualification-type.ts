import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EntityIdSchema, ListHITsForQualificationTypeResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117ListHITsForQualificationTypeRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117ListHITsForQualificationType: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        QualificationTypeId: z.intersection(
          EntityIdSchema,
          z
            .any()
            .meta({ description: ' The ID of the Qualification type to use when querying HITs. ' }),
        ),
      }),
    )
    .output(ListHITsForQualificationTypeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
