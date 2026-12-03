import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BadWordFilterResponseSchema } from '../components'

const t = initTRPC.create()

export const badWordFilterRouter = t.router({
  postBadWordFilter: t.procedure
    .output(Schema.toStandardSchemaV1(BadWordFilterResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
