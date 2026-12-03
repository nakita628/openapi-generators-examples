import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListSupportedPhoneNumberCountriesResponseSchema } from '../components'

const t = initTRPC.create()

export const phoneNumberCountriesProductTypeRouter = t.router({
  getPhoneNumberCountriesProductType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'product-type': Schema.Literals([
            'BusinessCalling',
            'VoiceConnector',
            'SipMediaApplicationDialIn',
          ]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListSupportedPhoneNumberCountriesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
