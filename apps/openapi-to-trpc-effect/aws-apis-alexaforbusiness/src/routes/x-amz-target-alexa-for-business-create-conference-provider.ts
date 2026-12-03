import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateConferenceProviderRequestSchema,
  CreateConferenceProviderResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessCreateConferenceProviderRouter = t.router({
  postXAmzTargetAlexaForBusinessCreateConferenceProvider: t.procedure
    .input(Schema.toStandardSchemaV1(CreateConferenceProviderRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateConferenceProviderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
