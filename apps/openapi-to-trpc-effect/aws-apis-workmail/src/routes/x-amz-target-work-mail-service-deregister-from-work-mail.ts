import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeregisterFromWorkMailRequestSchema,
  DeregisterFromWorkMailResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceDeregisterFromWorkMailRouter = t.router({
  postXAmzTargetWorkMailServiceDeregisterFromWorkMail: t.procedure
    .input(Schema.toStandardSchemaV1(DeregisterFromWorkMailRequestSchema))
    .output(Schema.toStandardSchemaV1(DeregisterFromWorkMailResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
