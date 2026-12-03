import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { MarkupOptionSchema } from '../components'

const t = initTRPC.create()

export const markupRouter = t.router({
  postMarkup: t.procedure
    .input(Schema.toStandardSchemaV1(MarkupOptionSchema))
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
