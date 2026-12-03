import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateAddressBookRequestSchema, UpdateAddressBookResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessUpdateAddressBookRouter = t.router({
  postXAmzTargetAlexaForBusinessUpdateAddressBook: t.procedure
    .input(UpdateAddressBookRequestSchema)
    .output(UpdateAddressBookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
