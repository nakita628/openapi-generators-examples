import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ApiKeyParamSchema, PhoneNumberResponseSchema } from '../components'

const t = initTRPC.create()

export const phoneNumbersRouter = t.router({
  getPhoneNumbers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ api_key: ApiKeyParamSchema, query: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PhoneNumberResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
