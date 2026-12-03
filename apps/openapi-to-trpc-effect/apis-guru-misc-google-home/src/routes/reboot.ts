import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RebootandFactoryResetRequestSchema } from '../components'

const t = initTRPC.create()

export const rebootRouter = t.router({
  postReboot: t.procedure
    .input(Schema.toStandardSchemaV1(RebootandFactoryResetRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
