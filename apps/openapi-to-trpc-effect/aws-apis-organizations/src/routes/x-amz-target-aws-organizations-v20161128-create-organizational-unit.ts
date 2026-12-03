import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateOrganizationalUnitRequestSchema,
  CreateOrganizationalUnitResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128CreateOrganizationalUnitRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128CreateOrganizationalUnit: t.procedure
    .input(Schema.toStandardSchemaV1(CreateOrganizationalUnitRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateOrganizationalUnitResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
