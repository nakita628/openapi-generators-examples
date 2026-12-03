import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { LinkCollectionSchema, LinkSchema, TransformDefinitionSchema } from '../components'

const t = initTRPC.create()

export const TransformsRouter = t.router({
  getTransforms: t.procedure.output(Schema.toStandardSchemaV1(LinkCollectionSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postTransforms: t.procedure
    .input(Schema.toStandardSchemaV1(TransformDefinitionSchema))
    .output(Schema.toStandardSchemaV1(LinkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
