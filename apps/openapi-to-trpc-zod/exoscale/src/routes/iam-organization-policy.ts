import { initTRPC, TRPCError } from '@trpc/server'
import { IamPolicySchema, OperationSchema } from '../components'

const t = initTRPC.create()

export const iamOrganizationPolicyRouter = t.router({
  getIamOrganizationPolicy: t.procedure.output(IamPolicySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putIamOrganizationPolicy: t.procedure
    .input(IamPolicySchema)
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
