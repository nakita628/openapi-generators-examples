import { initTRPC, TRPCError } from '@trpc/server'
import { CreateAddressBookRequestSchema, CreateAddressBookResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessCreateAddressBookRouter = t.router({
  postXAmzTargetAlexaForBusinessCreateAddressBook: t.procedure
    .input(CreateAddressBookRequestSchema)
    .output(CreateAddressBookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
