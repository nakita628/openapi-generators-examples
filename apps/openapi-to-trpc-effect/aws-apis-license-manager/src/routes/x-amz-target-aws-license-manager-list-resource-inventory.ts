import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListResourceInventoryRequestSchema,
  ListResourceInventoryResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerListResourceInventoryRouter = t.router({
  postXAmzTargetAWSLicenseManagerListResourceInventory: t.procedure
    .input(Schema.toStandardSchemaV1(ListResourceInventoryRequestSchema))
    .output(Schema.toStandardSchemaV1(ListResourceInventoryResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
