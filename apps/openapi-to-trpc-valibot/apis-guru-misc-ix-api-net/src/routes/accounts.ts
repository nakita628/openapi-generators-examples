import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          id: v.pipe(v.array(v.string()), v.metadata({ examples: ['id1,id2,id3'] })),
          state: v.string(),
          state__is_not: v.string(),
          managing_account: v.string(),
          billable: v.pipe(v.number(), v.integer()),
          external_ref: v.string(),
          name: v.string(),
        }),
      ),
    )
    .output(v.array(AccountSchema))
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
    .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
    .output(AccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('')), body: AccountUpdateSchema }))
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        address: v.optional(AddressSchema),
        billing_information: v.optional(BillingInformationSchema),
        discoverable: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'The account will be included for all members of the\nix in the list of accounts.\n\nOnly `id`, `name` and `present_in_metro_area_networks`\nare provided to other members.',
          ),
        ),
        external_ref: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(80))),
            v.description('Reference field, free to use for the API user.'),
            v.metadata({ examples: ['IX:Service:23042'] }),
          ),
        ),
        legal_name: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(80))),
            v.description(
              "Legal name of the organisation.\nOnly required when it's different from the account name.\n",
            ),
            v.metadata({ examples: ['Moon Network Services LLS.'] }),
          ),
        ),
        managing_account: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The `id` of a managing account. Can be used for creating\na customer hierachy.\n',
            ),
            v.metadata({ examples: ['IX:Account:231'] }),
          ),
        ),
        metro_area_network_presence: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Informal list of `MetroAreaNetwork` ids, indicating the\npresence to other accounts.\nThe list is maintained by the account and can be empty.\n',
            ),
            v.metadata({ examples: [['14021', '12939']] }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(80)),
            v.description(
              'Name of the account, how it gets represented\nin e.g. a "customers list".\n',
            ),
            v.metadata({ examples: ['Moonpeer Inc.'] }),
          ),
        ),
      }),
    )
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
