import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const customersRouter = t.router({
  getCustomers: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCustomersAccount: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ account: Schema.Number.check(Schema.isInt()) })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.optionalKey(Schema.String),
          balance: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          city: Schema.optionalKey(Schema.String),
          company_name: Schema.optionalKey(Schema.String),
          company_website: Schema.optionalKey(Schema.String),
          country: Schema.optionalKey(Schema.String),
          creditlimit: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
          fax: Schema.optionalKey(Schema.String),
          firstname: Schema.optionalKey(Schema.String),
          lastname: Schema.optionalKey(Schema.String),
          phone: Schema.optionalKey(Schema.String),
          postcode: Schema.optionalKey(Schema.String),
          state: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersAccountAnnouncements: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ account: Schema.Number.check(Schema.isInt()) })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list: Schema.optionalKey(
            Schema.Array(Paths1announcementsPostResponses201ContentApplication1jsonSchema),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersAccountAnnouncementsAnnouncementId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ announcement_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(Paths1announcementsPostResponses201ContentApplication1jsonSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomersAccountAnnouncementsAnnouncementId: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
