import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListSupportedPhoneNumberCountriesResponseSchema } from '../components'

const t = initTRPC.create()

export const phoneNumberCountriesProductTypeRouter = t.router({
  getPhoneNumberCountriesProductType: t.procedure
    .input(
      z.object({
        'product-type': z.enum(['BusinessCalling', 'VoiceConnector', 'SipMediaApplicationDialIn']),
      }),
    )
    .output(ListSupportedPhoneNumberCountriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
