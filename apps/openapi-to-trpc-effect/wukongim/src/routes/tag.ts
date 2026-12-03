import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SuccessResponseSchema, TagRemoveRequestSchema, TagResponseSchema } from '../components'

const t = initTRPC.create()

export const tagRouter = t.router({
  getTag: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ tag: Schema.String })))
    .output(Schema.toStandardSchemaV1(TagResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagRemove: t.procedure
    .input(Schema.toStandardSchemaV1(TagRemoveRequestSchema))
    .output(Schema.toStandardSchemaV1(SuccessResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
