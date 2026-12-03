import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdatePrimaryEmailAddressRequestSchema,
  UpdatePrimaryEmailAddressResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceUpdatePrimaryEmailAddressRouter = t.router({
  postXAmzTargetWorkMailServiceUpdatePrimaryEmailAddress: t.procedure
    .input(Schema.toStandardSchemaV1(UpdatePrimaryEmailAddressRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdatePrimaryEmailAddressResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
