import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateOrganizationalUnitRequestSchema,
  CreateOrganizationalUnitResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128CreateOrganizationalUnitRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128CreateOrganizationalUnit: t.procedure
    .input(CreateOrganizationalUnitRequestSchema)
    .output(CreateOrganizationalUnitResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
