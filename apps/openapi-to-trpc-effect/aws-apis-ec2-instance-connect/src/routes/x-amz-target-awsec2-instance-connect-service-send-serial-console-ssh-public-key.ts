import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  SendSerialConsoleSSHPublicKeyRequestSchema,
  SendSerialConsoleSSHPublicKeyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEC2InstanceConnectServiceSendSerialConsoleSSHPublicKeyRouter = t.router({
  postXAmzTargetAWSEC2InstanceConnectServiceSendSerialConsoleSSHPublicKey: t.procedure
    .input(Schema.toStandardSchemaV1(SendSerialConsoleSSHPublicKeyRequestSchema))
    .output(Schema.toStandardSchemaV1(SendSerialConsoleSSHPublicKeyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
