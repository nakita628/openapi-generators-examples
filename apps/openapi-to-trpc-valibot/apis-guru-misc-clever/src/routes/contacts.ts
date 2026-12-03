import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DistrictResponseSchema,
  StudentContactResponseSchema,
  StudentContactsResponseSchema,
  StudentResponseSchema,
} from '../components'

const t = initTRPC.create()

export const contactsRouter = t.router({
  getContacts: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          starting_after: v.string(),
          ending_before: v.string(),
        }),
      ),
    )
    .output(StudentContactsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(StudentContactResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsIdDistrict: t.procedure
    .input(v.object({ id: v.string() }))
    .output(DistrictResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsIdStudent: t.procedure
    .input(v.object({ id: v.string() }))
    .output(StudentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
