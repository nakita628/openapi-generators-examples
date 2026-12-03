import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateRotationOverrideRequestSchema,
  CreateRotationOverrideResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsCreateRotationOverrideRouter = t.router({
  postXAmzTargetSSMContactsCreateRotationOverride: t.procedure
    .input(CreateRotationOverrideRequestSchema)
    .output(CreateRotationOverrideResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
