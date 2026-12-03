import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AccountRequestSchema,
  AccountSchema,
  AccountUpdateSchema,
  AddressSchema,
  BillingInformationSchema,
} from '../components'

const t = initTRPC.create()

export const accountsRouter = t.router({
  getAccounts: t.procedure
    .input(
      z.object({
        id: z
          .array(z.string())
          .meta({ examples: ['id1,id2,id3'] })
          .exactOptional(),
        state: z.string().exactOptional(),
        state__is_not: z.string().exactOptional(),
        managing_account: z.string().exactOptional(),
        billable: z.int().exactOptional(),
        external_ref: z.string().exactOptional(),
        name: z.string().exactOptional(),
      }),
    )
    .output(z.array(AccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccounts: t.procedure
    .input(AccountRequestSchema)
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsId: t.procedure
    .input(z.object({ id: z.string().meta({ description: '' }) }))
    .output(AccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsId: t.procedure
    .input(z.object({ id: z.string().meta({ description: '' }), body: AccountUpdateSchema }))
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsId: t.procedure
    .input(z.object({ id: z.string().meta({ description: '' }) }))
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        address: AddressSchema.exactOptional(),
        billing_information: BillingInformationSchema.exactOptional(),
        discoverable: z
          .boolean()
          .default(false)
          .meta({
            description:
              'The account will be included for all members of the\nix in the list of accounts.\n\nOnly `id`, `name` and `present_in_metro_area_networks`\nare provided to other members.',
          })
          .exactOptional(),
        external_ref: z
          .string()
          .max(80)
          .nullable()
          .meta({
            description: 'Reference field, free to use for the API user.',
            examples: ['IX:Service:23042'],
          })
          .exactOptional(),
        legal_name: z
          .string()
          .max(80)
          .nullable()
          .meta({
            description:
              "Legal name of the organisation.\nOnly required when it's different from the account name.\n",
            examples: ['Moon Network Services LLS.'],
          })
          .exactOptional(),
        managing_account: z
          .string()
          .nullable()
          .meta({
            description:
              'The `id` of a managing account. Can be used for creating\na customer hierachy.\n',
            examples: ['IX:Account:231'],
          })
          .exactOptional(),
        metro_area_network_presence: z
          .array(z.string())
          .meta({
            description:
              'Informal list of `MetroAreaNetwork` ids, indicating the\npresence to other accounts.\nThe list is maintained by the account and can be empty.\n',
            examples: [['14021', '12939']],
          })
          .exactOptional(),
        name: z
          .string()
          .max(80)
          .meta({
            description:
              'Name of the account, how it gets represented\nin e.g. a "customers list".\n',
            examples: ['Moonpeer Inc.'],
          })
          .exactOptional(),
      }),
    )
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
