import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateVpcIngressConnectionRequestSchema,
  CreateVpcIngressConnectionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAppRunnerCreateVpcIngressConnectionRouter = t.router({
  postXAmzTargetAppRunnerCreateVpcIngressConnection: t.procedure
    .input(Schema.toStandardSchemaV1(CreateVpcIngressConnectionRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateVpcIngressConnectionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
