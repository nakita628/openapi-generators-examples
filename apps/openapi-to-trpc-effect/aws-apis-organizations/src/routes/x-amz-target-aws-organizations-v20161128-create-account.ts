import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateAccountRequestSchema, CreateAccountResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128CreateAccountRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128CreateAccount: t.procedure
    .input(Schema.toStandardSchemaV1(CreateAccountRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateAccountResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
