import { initTRPC, TRPCError } from '@trpc/server'
import {
  DisassociateConfigurationItemsFromApplicationRequestSchema,
  DisassociateConfigurationItemsFromApplicationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSPoseidonServiceV20151101DisassociateConfigurationItemsFromApplicationRouter =
  t.router({
    postXAmzTargetAWSPoseidonServiceV20151101DisassociateConfigurationItemsFromApplication:
      t.procedure
        .input(DisassociateConfigurationItemsFromApplicationRequestSchema)
        .output(DisassociateConfigurationItemsFromApplicationResponseSchema)
        .mutation(() => {
          throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
        }),
  })
