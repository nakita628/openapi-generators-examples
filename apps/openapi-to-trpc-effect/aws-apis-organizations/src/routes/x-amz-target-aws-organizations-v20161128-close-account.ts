import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CloseAccountRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128CloseAccountRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128CloseAccount: t.procedure
    .input(Schema.toStandardSchemaV1(CloseAccountRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
