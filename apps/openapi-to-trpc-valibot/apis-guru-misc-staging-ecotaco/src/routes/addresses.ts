import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const addressesRouter = t.router({
  postAddressesPlacesAutocomplete: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAddressesPlacesDetails: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
