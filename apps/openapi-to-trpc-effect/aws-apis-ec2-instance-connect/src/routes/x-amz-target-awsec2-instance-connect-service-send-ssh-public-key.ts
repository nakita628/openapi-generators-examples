import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SendSSHPublicKeyRequestSchema, SendSSHPublicKeyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEC2InstanceConnectServiceSendSSHPublicKeyRouter = t.router({
  postXAmzTargetAWSEC2InstanceConnectServiceSendSSHPublicKey: t.procedure
    .input(Schema.toStandardSchemaV1(SendSSHPublicKeyRequestSchema))
    .output(Schema.toStandardSchemaV1(SendSSHPublicKeyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
