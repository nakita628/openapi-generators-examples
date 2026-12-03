import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListConferenceProvidersResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessListConferenceProvidersRouter = t.router({
  postXAmzTargetAlexaForBusinessListConferenceProviders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListConferenceProvidersResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
