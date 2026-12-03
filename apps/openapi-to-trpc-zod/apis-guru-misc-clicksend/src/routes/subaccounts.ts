import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const subaccountsRouter = t.router({
  getSubaccounts: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSubaccounts: t.procedure
    .input(
      z
        .object({
          access_billing: z
            .number()
            .meta({ description: 'Your access billing flag value, must be 1 or 0.' })
            .exactOptional(),
          access_contacts: z
            .number()
            .meta({ description: 'Your access contacts flag value, must be 1 or 0.' })
            .exactOptional(),
          access_reporting: z
            .number()
            .meta({ description: 'Your access reporting flag value, must be 1 or 0.' })
            .exactOptional(),
          access_settings: z
            .number()
            .meta({ description: 'Your access settings flag value, must be 1 or 0.' })
            .exactOptional(),
          access_users: z
            .number()
            .meta({ description: 'Your access users flag value, must be 1 or 0.' })
            .exactOptional(),
          api_username: z.string().meta({ description: 'Your new api username.' }),
          email: z.string().meta({ description: 'Your new email.' }),
          first_name: z.string().meta({ description: 'Your firstname.' }),
          last_name: z.string().meta({ description: 'Your lastname.' }),
          password: z.string().meta({ description: 'Your new password.' }),
          phone_number: z.string().meta({ description: 'Your phone number in E.164 format.' }),
          share_campaigns: z
            .number()
            .meta({ description: 'Your share campaigns flag value, must be 1 or 0.' })
            .exactOptional(),
        })
        .meta({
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubaccountsSubaccountId: t.procedure
    .input(z.object({ subaccount_id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubaccountsSubaccountId: t.procedure
    .input(
      z.object({
        subaccount_id: z.number(),
        access_billing: z
          .number()
          .meta({ description: 'Your access billing flag value, must be 1 or 0.' })
          .exactOptional(),
        access_contacts: z
          .number()
          .meta({ description: 'Your access contacts flag value, must be 1 or 0.' })
          .exactOptional(),
        access_reporting: z
          .number()
          .meta({ description: 'Your access reporting flag value, must be 1 or 0.' })
          .exactOptional(),
        access_settings: z
          .number()
          .meta({ description: 'Your access settings flag value, must be 1 or 0.' })
          .exactOptional(),
        access_users: z
          .number()
          .meta({ description: 'Your access users flag value, must be 1 or 0.' })
          .exactOptional(),
        email: z.string().meta({ description: 'Your new email.' }).exactOptional(),
        first_name: z.string().meta({ description: 'Your firstname.' }).exactOptional(),
        last_name: z.string().meta({ description: 'Your lastname.' }).exactOptional(),
        password: z.string().meta({ description: 'Your new password.' }).exactOptional(),
        phone_number: z
          .string()
          .meta({ description: 'Your phone number in E.164 format.' })
          .exactOptional(),
        share_campaigns: z
          .number()
          .meta({ description: 'Your share campaigns flag value, must be 1 or 0.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubaccountsSubaccountId: t.procedure
    .input(z.object({ subaccount_id: z.number() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubaccountsSubaccountIdRegenApiKey: t.procedure
    .input(z.object({ subaccount_id: z.number() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
