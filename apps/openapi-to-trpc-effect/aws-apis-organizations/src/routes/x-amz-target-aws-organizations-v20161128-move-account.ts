import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { MoveAccountRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128MoveAccountRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128MoveAccount: t.procedure
    .input(Schema.toStandardSchemaV1(MoveAccountRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
