import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { VariantSchema } from '../components'

const t = initTRPC.create()

export const variantsRouter = t.router({
  getVariantsProductVariantId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'product-variant-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          variant: VariantSchema.annotate({
            description: 'Resource object representing variant\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVariantsProductVariantId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'product-variant-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          variant: VariantSchema.annotate({
            description: 'Resource object representing variant\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVariantsProductVariantIdDelete: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'product-variant-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          variant: VariantSchema.annotate({
            description: 'Resource object representing variant\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
