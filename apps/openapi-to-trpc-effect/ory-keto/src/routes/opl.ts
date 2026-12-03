import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CheckOplSyntaxResultSchema } from '../components'

const t = initTRPC.create()

export const oplRouter = t.router({
  postOplSyntaxCheck: t.procedure
    .output(Schema.toStandardSchemaV1(CheckOplSyntaxResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
