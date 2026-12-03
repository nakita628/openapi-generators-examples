import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AssociateConfigurationItemsToApplicationRequestSchema,
  AssociateConfigurationItemsToApplicationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSPoseidonServiceV20151101AssociateConfigurationItemsToApplicationRouter =
  t.router({
    postXAmzTargetAWSPoseidonServiceV20151101AssociateConfigurationItemsToApplication: t.procedure
      .input(Schema.toStandardSchemaV1(AssociateConfigurationItemsToApplicationRequestSchema))
      .output(Schema.toStandardSchemaV1(AssociateConfigurationItemsToApplicationResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
