import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SetEurekaInfoRequestSchema } from '../components'

const t = initTRPC.create()

export const setEurekaInfoRouter = t.router({
  postSetEurekaInfo: t.procedure
    .input(Schema.toStandardSchemaV1(SetEurekaInfoRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
