import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListTagsResponseSchema } from '../components'

const t = initTRPC.create()

export const tagsRouter = t.router({
  getTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'page[size]': Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListTagsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
