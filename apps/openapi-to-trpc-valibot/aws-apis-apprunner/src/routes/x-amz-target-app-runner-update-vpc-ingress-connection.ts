import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateVpcIngressConnectionRequestSchema,
  UpdateVpcIngressConnectionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAppRunnerUpdateVpcIngressConnectionRouter = t.router({
  postXAmzTargetAppRunnerUpdateVpcIngressConnection: t.procedure
    .input(UpdateVpcIngressConnectionRequestSchema)
    .output(UpdateVpcIngressConnectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
