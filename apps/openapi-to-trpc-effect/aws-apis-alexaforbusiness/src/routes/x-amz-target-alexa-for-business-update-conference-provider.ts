import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateConferenceProviderRequestSchema,
  UpdateConferenceProviderResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessUpdateConferenceProviderRouter = t.router({
  postXAmzTargetAlexaForBusinessUpdateConferenceProvider: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateConferenceProviderRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateConferenceProviderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
