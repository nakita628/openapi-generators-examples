import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CancelArchivalInputSchema, CancelArchivalOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630CancelArchivalRouter = t.router({
  postXAmzTargetStorageGateway20130630CancelArchival: t.procedure
    .input(Schema.toStandardSchemaV1(CancelArchivalInputSchema))
    .output(Schema.toStandardSchemaV1(CancelArchivalOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
