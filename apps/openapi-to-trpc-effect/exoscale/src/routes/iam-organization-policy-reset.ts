import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { OperationSchema } from '../components'

const t = initTRPC.create()

export const iamOrganizationPolicyResetRouter = t.router({
  postIamOrganizationPolicyReset: t.procedure
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
