import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListWorldTemplatesResponseSchema } from '../components'

const t = initTRPC.create()

export const listWorldTemplatesRouter = t.router({
  postListWorldTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListWorldTemplatesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
