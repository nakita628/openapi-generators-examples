import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  EmploymentVerificationGetRequestSchema,
  EmploymentVerificationGetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const employmentRouter = t.router({
  postEmploymentVerificationGet: t.procedure
    .input(Schema.toStandardSchemaV1(EmploymentVerificationGetRequestSchema))
    .output(Schema.toStandardSchemaV1(EmploymentVerificationGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
