import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CustomerSchema, VirtualBankAccountSchema } from '../components'

const t = initTRPC.create()

export const virtualBankAccountsRouter = t.router({
  postVirtualBankAccountsVirtualBankAccountIdDeleteLocal: t.procedure
    .input(v.object({ 'virtual-bank-account-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          virtual_bank_account: v.pipe(
            VirtualBankAccountSchema,
            v.description('Resource object representing virtual_bank_account\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVirtualBankAccountsVirtualBankAccountIdDelete: t.procedure
    .input(v.object({ 'virtual-bank-account-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          virtual_bank_account: v.pipe(
            VirtualBankAccountSchema,
            v.description('Resource object representing virtual_bank_account\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVirtualBankAccounts: t.procedure
    .input(
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            10,
          ),
          v.metadata({ examples: [null] }),
        ),
        offset: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.metadata({ examples: [null] })),
        ),
        customer_id: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
                is_not: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
                starts_with: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
                in: v.pipe(
                  v.pipe(v.string(), v.regex(/^\[(.*)(,.*)*\]$/)),
                  v.metadata({ examples: [null] }),
                ),
                not_in: v.pipe(
                  v.pipe(v.string(), v.regex(/^\[(.*)(,.*)*\]$/)),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['3bdjnDnsdQn'], deprecated: false }),
          ),
        ),
        updated_at: v.optional(
          v.pipe(
            v.partial(
              v.object({
                after: v.pipe(
                  v.pipe(v.string(), v.regex(/^\d{10}$/)),
                  v.metadata({ examples: [null] }),
                ),
                before: v.pipe(
                  v.pipe(v.string(), v.regex(/^\d{10}$/)),
                  v.metadata({ examples: [null] }),
                ),
                on: v.pipe(
                  v.pipe(v.string(), v.regex(/^\d{10}$/)),
                  v.metadata({ examples: [null] }),
                ),
                between: v.pipe(
                  v.pipe(v.string(), v.regex(/^\[\d{10},\d{10}\]$/)),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['1435054328'], deprecated: false }),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.partial(
              v.object({
                after: v.pipe(
                  v.pipe(v.string(), v.regex(/^\d{10}$/)),
                  v.metadata({ examples: [null] }),
                ),
                before: v.pipe(
                  v.pipe(v.string(), v.regex(/^\d{10}$/)),
                  v.metadata({ examples: [null] }),
                ),
                on: v.pipe(
                  v.pipe(v.string(), v.regex(/^\d{10}$/)),
                  v.metadata({ examples: [null] }),
                ),
                between: v.pipe(
                  v.pipe(v.string(), v.regex(/^\[\d{10},\d{10}\]$/)),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['1435054328'], deprecated: false }),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          list: v.pipe(
            v.array(
              v.pipe(
                v.object({
                  virtual_bank_account: v.pipe(
                    VirtualBankAccountSchema,
                    v.description('Resource object representing virtual_bank_account'),
                  ),
                }),
                v.metadata({ examples: [null] }),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
          next_offset: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(1000)),
              v.description(
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
              ),
              v.metadata({ examples: [null] }),
            ),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVirtualBankAccounts: t.procedure
    .output(
      v.pipe(
        v.object({
          virtual_bank_account: v.pipe(
            VirtualBankAccountSchema,
            v.description('Resource object representing virtual_bank_account\n'),
          ),
          customer: v.optional(
            v.pipe(CustomerSchema, v.description('Resource object representing customer\n')),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVirtualBankAccountsVirtualBankAccountId: t.procedure
    .input(v.object({ 'virtual-bank-account-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          virtual_bank_account: v.pipe(
            VirtualBankAccountSchema,
            v.description('Resource object representing virtual_bank_account\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVirtualBankAccountsCreateUsingPermanentToken: t.procedure
    .output(
      v.pipe(
        v.object({
          virtual_bank_account: v.pipe(
            VirtualBankAccountSchema,
            v.description('Resource object representing virtual_bank_account\n'),
          ),
          customer: v.optional(
            v.pipe(CustomerSchema, v.description('Resource object representing customer\n')),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
