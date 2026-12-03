import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  GrantBlockSchema,
  LedgerAccountBalanceSchema,
  LedgerEntrySchema,
  LedgerOperationSchema,
} from '../components'

const t = initTRPC.create()

export const ledgerOperationsRouter = t.router({
  postLedgerOperationsReleaseAuthorization: t.procedure
    .output(
      v.pipe(
        v.object({
          ledger_operation: v.optional(
            v.pipe(
              LedgerOperationSchema,
              v.description(
                '**Deprecated.** Use [`ledger_operations`](#ledger_operations) instead. The single [`ledger_operation`](/docs/api/ledger_operations) resulting from this capture_authorization. Retained for backward compatibility.\n',
              ),
            ),
          ),
          ledger_operations: v.pipe(
            v.array(
              v.pipe(
                LedgerOperationSchema,
                v.description('Resource object representing ledger_operation'),
              ),
            ),
            v.description(
              'The resulting [`ledger_operations`](/docs/api/ledger_operations) for this capture_authorization. Array of one or more ledger operations.\n',
            ),
            v.metadata({ examples: [null] }),
          ),
          ledger_account_balance: v.pipe(
            LedgerAccountBalanceSchema,
            v.description(
              'Summarized real-time [`ledger_account_balance`](/docs/api/ledger_account_balances) after this capture_authorization.\n',
            ),
          ),
          grant_blocks: v.pipe(
            v.array(
              v.pipe(GrantBlockSchema, v.description('Resource object representing grant_block')),
            ),
            v.description(
              'The [`grant_blocks`](/docs/api/grant_blocks) affected by this operation, each reflecting its updated balances after the operation.\n',
            ),
            v.metadata({ examples: [null] }),
          ),
          ledger_entries: v.pipe(
            v.array(
              v.pipe(LedgerEntrySchema, v.description('Resource object representing ledger_entry')),
            ),
            v.description(
              'The [`ledger_entries`](/docs/api/ledger_entries) recorded by this operation --- immutable, per-grant-block movements (typically `debit`, and `unhold` when releasing any unused hold) that make up this capture_authorization.\n',
            ),
            v.metadata({ examples: [null] }),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLedgerOperationsCapture: t.procedure
    .output(
      v.pipe(
        v.object({
          ledger_operation: v.optional(
            v.pipe(
              LedgerOperationSchema,
              v.description(
                '**Deprecated.** Use [`ledger_operations`](#ledger_operations) instead. The single [`ledger_operation`](/docs/api/ledger_operations) resulting from this capture_authorization. Retained for backward compatibility.\n',
              ),
            ),
          ),
          ledger_operations: v.pipe(
            v.array(
              v.pipe(
                LedgerOperationSchema,
                v.description('Resource object representing ledger_operation'),
              ),
            ),
            v.description(
              'The resulting [`ledger_operations`](/docs/api/ledger_operations) for this capture_authorization. Array of one or more ledger operations.\n',
            ),
            v.metadata({ examples: [null] }),
          ),
          ledger_account_balance: v.pipe(
            LedgerAccountBalanceSchema,
            v.description(
              'Summarized real-time [`ledger_account_balance`](/docs/api/ledger_account_balances) after this capture_authorization.\n',
            ),
          ),
          grant_blocks: v.pipe(
            v.array(
              v.pipe(GrantBlockSchema, v.description('Resource object representing grant_block')),
            ),
            v.description(
              'The [`grant_blocks`](/docs/api/grant_blocks) affected by this operation, each reflecting its updated balances after the operation.\n',
            ),
            v.metadata({ examples: [null] }),
          ),
          ledger_entries: v.pipe(
            v.array(
              v.pipe(LedgerEntrySchema, v.description('Resource object representing ledger_entry')),
            ),
            v.description(
              'The [`ledger_entries`](/docs/api/ledger_entries) recorded by this operation --- immutable, per-grant-block movements (typically `debit`, and `unhold` when releasing any unused hold) that make up this capture_authorization.\n',
            ),
            v.metadata({ examples: [null] }),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLedgerOperationsAllocate: t.procedure
    .output(
      v.pipe(
        v.object({
          ledger_account_balance: v.pipe(
            LedgerAccountBalanceSchema,
            v.description(
              'Summarized real-time [`ledger_account_balance`](/docs/api/ledger_account_balances) after this capture_authorization.\n',
            ),
          ),
          ledger_operations: v.pipe(
            v.array(
              v.pipe(
                LedgerOperationSchema,
                v.description('Resource object representing ledger_operation'),
              ),
            ),
            v.description(
              "The resulting [`ledger_operations`](/docs/api/ledger_operations) resource for this allocate operation. Has `type` `allocation` and reflects the movement of credit grants into the subscription's provisioned balance.\n",
            ),
            v.metadata({ examples: [null] }),
          ),
          grant_blocks: v.pipe(
            v.array(
              v.pipe(GrantBlockSchema, v.description('Resource object representing grant_block')),
            ),
            v.description(
              'The [`grant_blocks`](/docs/api/grant_blocks) created for this allocation, each tracking the issued credit grants, remaining balance, holds, expiry, and rollover state for the subscription.\n',
            ),
            v.metadata({ examples: [null] }),
          ),
          ledger_entries: v.pipe(
            v.array(
              v.pipe(LedgerEntrySchema, v.description('Resource object representing ledger_entry')),
            ),
            v.description(
              'The [`ledger_entries`](/docs/api/ledger_entries) recorded by this operation --- immutable, per-grant-block movements of type `credit` that make up this allocation.\n',
            ),
            v.metadata({ examples: [null] }),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLedgerOperationsAuthorize: t.procedure
    .output(
      v.pipe(
        v.object({
          ledger_operation: v.optional(
            v.pipe(
              LedgerOperationSchema,
              v.description(
                '**Deprecated.** Use [`ledger_operations`](#ledger_operations) instead. The single [`ledger_operation`](/docs/api/ledger_operations) resulting from this capture_authorization. Retained for backward compatibility.\n',
              ),
            ),
          ),
          ledger_operations: v.pipe(
            v.array(
              v.pipe(
                LedgerOperationSchema,
                v.description('Resource object representing ledger_operation'),
              ),
            ),
            v.description(
              'The resulting [`ledger_operations`](/docs/api/ledger_operations) for this capture_authorization. Array of one or more ledger operations.\n',
            ),
            v.metadata({ examples: [null] }),
          ),
          ledger_account_balance: v.pipe(
            LedgerAccountBalanceSchema,
            v.description(
              'Summarized real-time [`ledger_account_balance`](/docs/api/ledger_account_balances) after this capture_authorization.\n',
            ),
          ),
          grant_blocks: v.pipe(
            v.array(
              v.pipe(GrantBlockSchema, v.description('Resource object representing grant_block')),
            ),
            v.description(
              'The [`grant_blocks`](/docs/api/grant_blocks) affected by this operation, each reflecting its updated balances after the operation.\n',
            ),
            v.metadata({ examples: [null] }),
          ),
          ledger_entries: v.pipe(
            v.array(
              v.pipe(LedgerEntrySchema, v.description('Resource object representing ledger_entry')),
            ),
            v.description(
              'The [`ledger_entries`](/docs/api/ledger_entries) recorded by this operation --- immutable, per-grant-block movements (typically `debit`, and `unhold` when releasing any unused hold) that make up this capture_authorization.\n',
            ),
            v.metadata({ examples: [null] }),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLedgerOperations: t.procedure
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
        subscription_id: v.pipe(
          v.partial(
            v.object({
              is: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: [null] })),
            }),
          ),
          v.metadata({ examples: [null], deprecated: false }),
        ),
        unit_id: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: [null], deprecated: false }),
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
            v.metadata({ examples: [null], deprecated: false }),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(
                  v.picklist([
                    'allocation',
                    'capture',
                    'authorize',
                    'release_authorization',
                    'capture_authorization',
                    'expiry',
                    'void',
                    'rollover',
                    'adjustment',
                    'overdraft_settlement',
                  ]),
                  v.description(
                    '* `allocation` - Allocation Operation\n* `capture` - Capture Operation\n* `authorize` - Authorization Operation\n* `release_authorization` - Release Authorization Operation\n* `capture_authorization` - Capture Authorization Operation\n* `expiry` - Expiry Operation\n* `void` - Void Operation\n* `rollover` - Rollover Operation\n* `adjustment` - Overdraft Adjustment Operation\n* `overdraft_settlement` - Settle Overdraft Amount Operation',
                  ),
                  v.metadata({ examples: [null] }),
                ),
                in: v.pipe(
                  v.picklist([
                    'allocation',
                    'capture',
                    'authorize',
                    'release_authorization',
                    'capture_authorization',
                    'expiry',
                    'void',
                    'rollover',
                    'adjustment',
                    'overdraft_settlement',
                  ]),
                  v.description(
                    '* `allocation` - Allocation Operation\n* `capture` - Capture Operation\n* `authorize` - Authorization Operation\n* `release_authorization` - Release Authorization Operation\n* `capture_authorization` - Capture Authorization Operation\n* `expiry` - Expiry Operation\n* `void` - Void Operation\n* `rollover` - Rollover Operation\n* `adjustment` - Overdraft Adjustment Operation\n* `overdraft_settlement` - Settle Overdraft Amount Operation',
                  ),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: [null], deprecated: false }),
          ),
        ),
        sort_by: v.optional(
          v.pipe(
            v.partial(
              v.looseObject({
                asc: v.pipe(v.literal('created_at'), v.metadata({ examples: [null] })),
                desc: v.pipe(v.literal('created_at'), v.metadata({ examples: [null] })),
              }),
            ),
            v.metadata({ examples: [null] }),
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
                  ledger_operation: v.pipe(
                    LedgerOperationSchema,
                    v.description('Resource object representing ledger_operation'),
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
  postLedgerOperationsCaptureAuthorization: t.procedure
    .output(
      v.pipe(
        v.object({
          ledger_operation: v.optional(
            v.pipe(
              LedgerOperationSchema,
              v.description(
                '**Deprecated.** Use [`ledger_operations`](#ledger_operations) instead. The single [`ledger_operation`](/docs/api/ledger_operations) resulting from this capture_authorization. Retained for backward compatibility.\n',
              ),
            ),
          ),
          ledger_operations: v.pipe(
            v.array(
              v.pipe(
                LedgerOperationSchema,
                v.description('Resource object representing ledger_operation'),
              ),
            ),
            v.description(
              'The resulting [`ledger_operations`](/docs/api/ledger_operations) for this capture_authorization. Array of one or more ledger operations.\n',
            ),
            v.metadata({ examples: [null] }),
          ),
          ledger_account_balance: v.pipe(
            LedgerAccountBalanceSchema,
            v.description(
              'Summarized real-time [`ledger_account_balance`](/docs/api/ledger_account_balances) after this capture_authorization.\n',
            ),
          ),
          grant_blocks: v.pipe(
            v.array(
              v.pipe(GrantBlockSchema, v.description('Resource object representing grant_block')),
            ),
            v.description(
              'The [`grant_blocks`](/docs/api/grant_blocks) affected by this operation, each reflecting its updated balances after the operation.\n',
            ),
            v.metadata({ examples: [null] }),
          ),
          ledger_entries: v.pipe(
            v.array(
              v.pipe(LedgerEntrySchema, v.description('Resource object representing ledger_entry')),
            ),
            v.description(
              'The [`ledger_entries`](/docs/api/ledger_entries) recorded by this operation --- immutable, per-grant-block movements (typically `debit`, and `unhold` when releasing any unused hold) that make up this capture_authorization.\n',
            ),
            v.metadata({ examples: [null] }),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLedgerOperationsLedgerOperationId: t.procedure
    .input(v.object({ 'ledger-operation-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          ledger_operation: v.pipe(
            LedgerOperationSchema,
            v.description(
              'The [`ledger_operation`](/docs/api/ledger_operations) resource matching the given `id`, containing the full\ndetails of the operation including its `type`, `amount`, balance snapshots (`provisioned_start_balance`,\n`provisioned_end_balance`, `overdraft_start_balance`, `overdraft_end_balance`),\ntimestamps, and any associated `metadata`.\n',
            ),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
