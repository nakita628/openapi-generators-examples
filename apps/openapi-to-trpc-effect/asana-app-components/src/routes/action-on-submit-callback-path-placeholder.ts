import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ActionFormSubmissionRequestSchema } from '../components'

const t = initTRPC.create()

export const actionOnSubmitCallbackPathPlaceholderRouter = t.router({
  postActionOnSubmitCallbackPathPlaceholder: t.procedure
    .input(Schema.toStandardSchemaV1(ActionFormSubmissionRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
