import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PortainerTagSchema, TagsTagCreatePayloadSchema } from '../components'

const t = initTRPC.create()

export const tagsRouter = t.router({
  getTags: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(PortainerTagSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTags: t.procedure
    .input(Schema.toStandardSchemaV1(TagsTagCreatePayloadSchema))
    .output(Schema.toStandardSchemaV1(PortainerTagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTagsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
