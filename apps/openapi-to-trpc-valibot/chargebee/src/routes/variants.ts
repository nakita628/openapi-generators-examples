import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { VariantSchema } from '../components'

const t = initTRPC.create()

export const variantsRouter = t.router({
  getVariantsProductVariantId: t.procedure
    .input(v.object({ 'product-variant-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          variant: v.pipe(VariantSchema, v.description('Resource object representing variant\n')),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVariantsProductVariantId: t.procedure
    .input(v.object({ 'product-variant-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          variant: v.pipe(VariantSchema, v.description('Resource object representing variant\n')),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVariantsProductVariantIdDelete: t.procedure
    .input(v.object({ 'product-variant-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          variant: v.pipe(VariantSchema, v.description('Resource object representing variant\n')),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
