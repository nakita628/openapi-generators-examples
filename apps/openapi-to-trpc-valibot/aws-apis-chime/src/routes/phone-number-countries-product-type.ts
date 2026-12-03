import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListSupportedPhoneNumberCountriesResponseSchema } from '../components'

const t = initTRPC.create()

export const phoneNumberCountriesProductTypeRouter = t.router({
  getPhoneNumberCountriesProductType: t.procedure
    .input(
      v.object({
        'product-type': v.picklist([
          'BusinessCalling',
          'VoiceConnector',
          'SipMediaApplicationDialIn',
        ]),
      }),
    )
    .output(ListSupportedPhoneNumberCountriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
