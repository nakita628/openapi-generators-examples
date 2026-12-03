import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetConferenceProviderRequestSchema,
  GetConferenceProviderResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessGetConferenceProviderRouter = t.router({
  postXAmzTargetAlexaForBusinessGetConferenceProvider: t.procedure
    .input(Schema.toStandardSchemaV1(GetConferenceProviderRequestSchema))
    .output(Schema.toStandardSchemaV1(GetConferenceProviderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
