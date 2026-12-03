import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RenderRequestSchema, RenderResponseSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1RenderSync: t.procedure
    .input(Schema.toStandardSchemaV1(RenderRequestSchema))
    .output(Schema.toStandardSchemaV1(RenderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
