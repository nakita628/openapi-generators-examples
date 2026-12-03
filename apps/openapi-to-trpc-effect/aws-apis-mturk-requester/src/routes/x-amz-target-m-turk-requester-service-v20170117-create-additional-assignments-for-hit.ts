import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateAdditionalAssignmentsForHITRequestSchema,
  CreateAdditionalAssignmentsForHITResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117CreateAdditionalAssignmentsForHITRouter =
  t.router({
    postXAmzTargetMTurkRequesterServiceV20170117CreateAdditionalAssignmentsForHIT: t.procedure
      .input(Schema.toStandardSchemaV1(CreateAdditionalAssignmentsForHITRequestSchema))
      .output(Schema.toStandardSchemaV1(CreateAdditionalAssignmentsForHITResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
