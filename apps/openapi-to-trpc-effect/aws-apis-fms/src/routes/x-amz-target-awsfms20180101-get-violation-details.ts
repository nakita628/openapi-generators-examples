import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetViolationDetailsRequestSchema, GetViolationDetailsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101GetViolationDetailsRouter = t.router({
  postXAmzTargetAWSFMS20180101GetViolationDetails: t.procedure
    .input(Schema.toStandardSchemaV1(GetViolationDetailsRequestSchema))
    .output(Schema.toStandardSchemaV1(GetViolationDetailsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
