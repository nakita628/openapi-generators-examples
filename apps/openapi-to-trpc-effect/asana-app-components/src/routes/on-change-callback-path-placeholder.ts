import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { FormMetadataResponseSchema, FormOnChangeRequestSchema } from '../components'

const t = initTRPC.create()

export const onChangeCallbackPathPlaceholderRouter = t.router({
  postOnChangeCallbackPathPlaceholder: t.procedure
    .input(Schema.toStandardSchemaV1(FormOnChangeRequestSchema))
    .output(Schema.toStandardSchemaV1(FormMetadataResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
