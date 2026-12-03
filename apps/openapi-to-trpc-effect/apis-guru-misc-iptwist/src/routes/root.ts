import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RequestSchema, ResponseSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  post: t.procedure
    .input(Schema.toStandardSchemaV1(RequestSchema))
    .output(Schema.toStandardSchemaV1(ResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
