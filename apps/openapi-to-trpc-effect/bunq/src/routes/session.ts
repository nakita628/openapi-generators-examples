import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SessionDeleteSchema } from '../components'

const t = initTRPC.create()

export const sessionRouter = t.router({
  deleteSessionItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ itemId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(SessionDeleteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
