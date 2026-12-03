import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateOrganizationalUnitRequestSchema,
  UpdateOrganizationalUnitResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128UpdateOrganizationalUnitRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128UpdateOrganizationalUnit: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateOrganizationalUnitRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateOrganizationalUnitResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
