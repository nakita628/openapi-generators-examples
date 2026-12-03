import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const customersRouter = t.router({
  getCustomers: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCustomersAccount: t.procedure
    .input(z.object({ account: z.int() }))
    .output(
      z.object({
        address: z.string().exactOptional(),
        balance: z.int().exactOptional(),
        city: z.string().exactOptional(),
        company_name: z.string().exactOptional(),
        company_website: z.string().exactOptional(),
        country: z.string().exactOptional(),
        creditlimit: z.string().exactOptional(),
        email: z.string().exactOptional(),
        fax: z.string().exactOptional(),
        firstname: z.string().exactOptional(),
        lastname: z.string().exactOptional(),
        phone: z.string().exactOptional(),
        postcode: z.string().exactOptional(),
        state: z.string().exactOptional(),
        username: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersAccountAnnouncements: t.procedure
    .input(z.object({ account: z.int() }))
    .output(
      z.object({
        list: z
          .array(Paths1announcementsPostResponses201ContentApplication1jsonSchema)
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersAccountAnnouncementsAnnouncementId: t.procedure
    .input(z.object({ announcement_id: z.string() }))
    .output(Paths1announcementsPostResponses201ContentApplication1jsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomersAccountAnnouncementsAnnouncementId: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
