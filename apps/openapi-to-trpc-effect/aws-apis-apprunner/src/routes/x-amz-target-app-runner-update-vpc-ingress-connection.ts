import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateVpcIngressConnectionRequestSchema,
  UpdateVpcIngressConnectionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAppRunnerUpdateVpcIngressConnectionRouter = t.router({
  postXAmzTargetAppRunnerUpdateVpcIngressConnection: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateVpcIngressConnectionRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateVpcIngressConnectionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
