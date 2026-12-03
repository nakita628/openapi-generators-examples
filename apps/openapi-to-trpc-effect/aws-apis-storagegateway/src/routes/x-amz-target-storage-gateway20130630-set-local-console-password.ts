import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  SetLocalConsolePasswordInputSchema,
  SetLocalConsolePasswordOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630SetLocalConsolePasswordRouter = t.router({
  postXAmzTargetStorageGateway20130630SetLocalConsolePassword: t.procedure
    .input(Schema.toStandardSchemaV1(SetLocalConsolePasswordInputSchema))
    .output(Schema.toStandardSchemaV1(SetLocalConsolePasswordOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
