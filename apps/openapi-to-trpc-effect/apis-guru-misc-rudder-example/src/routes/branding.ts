import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BrandingConfSchema } from '../components'

const t = initTRPC.create()

export const brandingRouter = t.router({
  getBranding: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('getBrandingConf').annotate({
            description: 'The id of the action',
          }),
          data: Schema.Struct({ branding: BrandingConfSchema }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBranding: t.procedure
    .input(Schema.toStandardSchemaV1(BrandingConfSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('updateBRandingConf').annotate({
            description: 'The id of the action',
          }),
          data: Schema.Struct({ branding: BrandingConfSchema }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBrandingReload: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('getBrandingConf').annotate({
            description: 'The id of the action',
          }),
          data: Schema.Struct({ branding: BrandingConfSchema }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
