import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DisassociateConfigurationItemsFromApplicationRequestSchema,
  DisassociateConfigurationItemsFromApplicationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSPoseidonServiceV20151101DisassociateConfigurationItemsFromApplicationRouter =
  t.router({
    postXAmzTargetAWSPoseidonServiceV20151101DisassociateConfigurationItemsFromApplication:
      t.procedure
        .input(
          Schema.toStandardSchemaV1(DisassociateConfigurationItemsFromApplicationRequestSchema),
        )
        .output(
          Schema.toStandardSchemaV1(DisassociateConfigurationItemsFromApplicationResponseSchema),
        )
        .mutation(() => {
          throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
        }),
  })
