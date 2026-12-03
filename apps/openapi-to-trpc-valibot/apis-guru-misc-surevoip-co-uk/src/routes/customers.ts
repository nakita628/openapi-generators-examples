import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const customersRouter = t.router({
  getCustomers: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCustomersAccount: t.procedure
    .input(v.object({ account: v.pipe(v.number(), v.integer()) }))
    .output(
      v.partial(
        v.object({
          address: v.string(),
          balance: v.pipe(v.number(), v.integer()),
          city: v.string(),
          company_name: v.string(),
          company_website: v.string(),
          country: v.string(),
          creditlimit: v.string(),
          email: v.string(),
          fax: v.string(),
          firstname: v.string(),
          lastname: v.string(),
          phone: v.string(),
          postcode: v.string(),
          state: v.string(),
          username: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersAccountAnnouncements: t.procedure
    .input(v.object({ account: v.pipe(v.number(), v.integer()) }))
    .output(
      v.partial(
        v.object({
          list: v.array(Paths1announcementsPostResponses201ContentApplication1jsonSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersAccountAnnouncementsAnnouncementId: t.procedure
    .input(v.object({ announcement_id: v.string() }))
    .output(Paths1announcementsPostResponses201ContentApplication1jsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomersAccountAnnouncementsAnnouncementId: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
