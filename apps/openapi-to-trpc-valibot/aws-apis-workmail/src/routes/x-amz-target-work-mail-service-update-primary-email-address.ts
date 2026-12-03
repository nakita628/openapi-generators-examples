import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdatePrimaryEmailAddressRequestSchema,
  UpdatePrimaryEmailAddressResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceUpdatePrimaryEmailAddressRouter = t.router({
  postXAmzTargetWorkMailServiceUpdatePrimaryEmailAddress: t.procedure
    .input(UpdatePrimaryEmailAddressRequestSchema)
    .output(UpdatePrimaryEmailAddressResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
