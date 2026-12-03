import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const subaccountsRouter = t.router({
  getSubaccounts: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSubaccounts: t.procedure
    .input(
      v.pipe(
        v.object({
          access_billing: v.optional(
            v.pipe(v.number(), v.description('Your access billing flag value, must be 1 or 0.')),
          ),
          access_contacts: v.optional(
            v.pipe(v.number(), v.description('Your access contacts flag value, must be 1 or 0.')),
          ),
          access_reporting: v.optional(
            v.pipe(v.number(), v.description('Your access reporting flag value, must be 1 or 0.')),
          ),
          access_settings: v.optional(
            v.pipe(v.number(), v.description('Your access settings flag value, must be 1 or 0.')),
          ),
          access_users: v.optional(
            v.pipe(v.number(), v.description('Your access users flag value, must be 1 or 0.')),
          ),
          api_username: v.pipe(v.string(), v.description('Your new api username.')),
          email: v.pipe(v.string(), v.description('Your new email.')),
          first_name: v.pipe(v.string(), v.description('Your firstname.')),
          last_name: v.pipe(v.string(), v.description('Your lastname.')),
          password: v.pipe(v.string(), v.description('Your new password.')),
          phone_number: v.pipe(v.string(), v.description('Your phone number in E.164 format.')),
          share_campaigns: v.optional(
            v.pipe(v.number(), v.description('Your share campaigns flag value, must be 1 or 0.')),
          ),
        }),
        v.metadata({
          examples: [
            {
              api_username: 'nameP99',
              email: 'testvrq@gmail.com',
              first_name: 'FirstnameeGPqV',
              last_name: 'LastnamePvjJp',
              password: 'pass',
              phone_number: '941-751-3278',
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubaccountsSubaccountId: t.procedure
    .input(v.object({ subaccount_id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubaccountsSubaccountId: t.procedure
    .input(
      v.object({
        subaccount_id: v.number(),
        access_billing: v.optional(
          v.pipe(v.number(), v.description('Your access billing flag value, must be 1 or 0.')),
        ),
        access_contacts: v.optional(
          v.pipe(v.number(), v.description('Your access contacts flag value, must be 1 or 0.')),
        ),
        access_reporting: v.optional(
          v.pipe(v.number(), v.description('Your access reporting flag value, must be 1 or 0.')),
        ),
        access_settings: v.optional(
          v.pipe(v.number(), v.description('Your access settings flag value, must be 1 or 0.')),
        ),
        access_users: v.optional(
          v.pipe(v.number(), v.description('Your access users flag value, must be 1 or 0.')),
        ),
        email: v.optional(v.pipe(v.string(), v.description('Your new email.'))),
        first_name: v.optional(v.pipe(v.string(), v.description('Your firstname.'))),
        last_name: v.optional(v.pipe(v.string(), v.description('Your lastname.'))),
        password: v.optional(v.pipe(v.string(), v.description('Your new password.'))),
        phone_number: v.optional(
          v.pipe(v.string(), v.description('Your phone number in E.164 format.')),
        ),
        share_campaigns: v.optional(
          v.pipe(v.number(), v.description('Your share campaigns flag value, must be 1 or 0.')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubaccountsSubaccountId: t.procedure
    .input(v.object({ subaccount_id: v.number() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubaccountsSubaccountIdRegenApiKey: t.procedure
    .input(v.object({ subaccount_id: v.number() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
