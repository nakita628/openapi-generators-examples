import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ApiKeyParamSchema, CleanseResponseSchema } from '../components'

const t = initTRPC.create()

export const cleanseRouter = t.router({
  postCleanseAddresses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.optionalKey(ApiKeyParamSchema),
          query: Schema.String.annotate({
            description: 'Freeform address input to cleanse\n',
            jsonSchemaExamples: ['10 Downing Street, London, SW2A 2BN'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CleanseResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
