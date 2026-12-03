import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InitializeServiceResponseSchema } from '../components'

const t = initTRPC.create()

export const InitializeServiceRouter = t.router({
  postInitializeService: t.procedure
    .output(Schema.toStandardSchemaV1(InitializeServiceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
