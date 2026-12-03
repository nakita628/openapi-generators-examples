import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DisassociateApplicationFromEntitlementRequestSchema,
  DisassociateApplicationFromEntitlementResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceDisassociateApplicationFromEntitlementRouter =
  t.router({
    postXAmzTargetPhotonAdminProxyServiceDisassociateApplicationFromEntitlement: t.procedure
      .input(Schema.toStandardSchemaV1(DisassociateApplicationFromEntitlementRequestSchema))
      .output(Schema.toStandardSchemaV1(DisassociateApplicationFromEntitlementResultSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
