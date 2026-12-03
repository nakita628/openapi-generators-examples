import { initTRPC, TRPCError } from '@trpc/server'
import { OperationSchema } from '../components'

const t = initTRPC.create()

export const iamOrganizationPolicyResetRouter = t.router({
  postIamOrganizationPolicyReset: t.procedure.output(OperationSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
