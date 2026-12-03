import { initTRPC, TRPCError } from '@trpc/server'
import { MoveAccountRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128MoveAccountRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128MoveAccount: t.procedure
    .input(MoveAccountRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
