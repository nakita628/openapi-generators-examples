import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ActionFormOnChangeRequestSchema, FormMetadataResponseSchema } from '../components'

const t = initTRPC.create()

export const actionOnChangeCallbackPathPlaceholderRouter = t.router({
  postActionOnChangeCallbackPathPlaceholder: t.procedure
    .input(Schema.toStandardSchemaV1(ActionFormOnChangeRequestSchema))
    .output(Schema.toStandardSchemaV1(FormMetadataResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
