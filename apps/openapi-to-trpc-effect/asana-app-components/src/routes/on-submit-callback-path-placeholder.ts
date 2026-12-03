import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AttachedResourceResponseSchema, OnSubmitCallbackRequestSchema } from '../components'

const t = initTRPC.create()

export const onSubmitCallbackPathPlaceholderRouter = t.router({
  postOnSubmitCallbackPathPlaceholder: t.procedure
    .input(Schema.toStandardSchemaV1(OnSubmitCallbackRequestSchema))
    .output(Schema.toStandardSchemaV1(AttachedResourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
