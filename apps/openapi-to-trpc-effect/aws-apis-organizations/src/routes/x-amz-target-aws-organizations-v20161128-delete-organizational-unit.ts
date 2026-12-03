import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteOrganizationalUnitRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128DeleteOrganizationalUnitRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128DeleteOrganizationalUnit: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteOrganizationalUnitRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
