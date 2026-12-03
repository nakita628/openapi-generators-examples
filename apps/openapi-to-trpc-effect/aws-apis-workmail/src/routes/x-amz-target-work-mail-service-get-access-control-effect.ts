import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetAccessControlEffectRequestSchema,
  GetAccessControlEffectResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceGetAccessControlEffectRouter = t.router({
  postXAmzTargetWorkMailServiceGetAccessControlEffect: t.procedure
    .input(Schema.toStandardSchemaV1(GetAccessControlEffectRequestSchema))
    .output(Schema.toStandardSchemaV1(GetAccessControlEffectResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
