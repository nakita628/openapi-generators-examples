import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateOrganizationalUnitRequestSchema,
  UpdateOrganizationalUnitResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128UpdateOrganizationalUnitRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128UpdateOrganizationalUnit: t.procedure
    .input(UpdateOrganizationalUnitRequestSchema)
    .output(UpdateOrganizationalUnitResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
