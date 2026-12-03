import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  EntityIdSchema,
  ListWorkersWithQualificationTypeResponseSchema,
  QualificationStatusSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117ListWorkersWithQualificationTypeRouter =
  t.router({
    postXAmzTargetMTurkRequesterServiceV20170117ListWorkersWithQualificationType: t.procedure
      .input(
        v.object({
          MaxResults: v.optional(v.string()),
          NextToken: v.optional(v.string()),
          QualificationTypeId: v.intersect([
            EntityIdSchema,
            v.pipe(
              v.any(),
              v.description('The ID of the Qualification type of the Qualifications to return.'),
            ),
          ]),
          Status: v.optional(
            v.intersect([
              QualificationStatusSchema,
              v.pipe(
                v.any(),
                v.description(
                  ' The status of the Qualifications to return. Can be <code>Granted | Revoked</code>. ',
                ),
              ),
            ]),
          ),
        }),
      )
      .output(ListWorkersWithQualificationTypeResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
