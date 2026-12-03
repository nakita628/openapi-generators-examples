import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { VariantSchema } from '../components'

const t = initTRPC.create()

export const variantsRouter = t.router({
  getVariantsProductVariantId: t.procedure
    .input(z.object({ 'product-variant-id': z.string() }))
    .output(
      z
        .object({
          variant: VariantSchema.meta({ description: 'Resource object representing variant\n' }),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVariantsProductVariantId: t.procedure
    .input(z.object({ 'product-variant-id': z.string() }))
    .output(
      z
        .object({
          variant: VariantSchema.meta({ description: 'Resource object representing variant\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVariantsProductVariantIdDelete: t.procedure
    .input(z.object({ 'product-variant-id': z.string() }))
    .output(
      z
        .object({
          variant: VariantSchema.meta({ description: 'Resource object representing variant\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
