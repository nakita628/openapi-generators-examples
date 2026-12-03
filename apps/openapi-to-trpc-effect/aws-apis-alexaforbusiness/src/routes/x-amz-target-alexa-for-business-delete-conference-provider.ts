import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteConferenceProviderRequestSchema,
  DeleteConferenceProviderResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessDeleteConferenceProviderRouter = t.router({
  postXAmzTargetAlexaForBusinessDeleteConferenceProvider: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteConferenceProviderRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteConferenceProviderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
