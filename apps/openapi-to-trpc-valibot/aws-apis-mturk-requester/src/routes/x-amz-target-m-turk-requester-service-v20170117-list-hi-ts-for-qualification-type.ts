import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { EntityIdSchema, ListHITsForQualificationTypeResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117ListHITsForQualificationTypeRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117ListHITsForQualificationType: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        QualificationTypeId: v.intersect([
          EntityIdSchema,
          v.pipe(
            v.any(),
            v.description(' The ID of the Qualification type to use when querying HITs. '),
          ),
        ]),
      }),
    )
    .output(ListHITsForQualificationTypeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
