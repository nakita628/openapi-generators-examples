import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { IamPolicySchema, OperationSchema } from '../components'

const t = initTRPC.create()

export const iamOrganizationPolicyRouter = t.router({
  getIamOrganizationPolicy: t.procedure
    .output(Schema.toStandardSchemaV1(IamPolicySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIamOrganizationPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(IamPolicySchema))
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
