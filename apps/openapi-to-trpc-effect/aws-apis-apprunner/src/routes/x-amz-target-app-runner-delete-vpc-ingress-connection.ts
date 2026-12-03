import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteVpcIngressConnectionRequestSchema,
  DeleteVpcIngressConnectionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAppRunnerDeleteVpcIngressConnectionRouter = t.router({
  postXAmzTargetAppRunnerDeleteVpcIngressConnection: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteVpcIngressConnectionRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteVpcIngressConnectionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
