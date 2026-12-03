import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
        z.object({
          MaxResults: z.string().exactOptional(),
          NextToken: z.string().exactOptional(),
          QualificationTypeId: z.intersection(
            EntityIdSchema,
            z
              .any()
              .meta({
                description: 'The ID of the Qualification type of the Qualifications to return.',
              }),
          ),
          Status: z
            .intersection(
              QualificationStatusSchema,
              z
                .any()
                .meta({
                  description:
                    ' The status of the Qualifications to return. Can be <code>Granted | Revoked</code>. ',
                }),
            )
            .exactOptional(),
        }),
      )
      .output(ListWorkersWithQualificationTypeResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
