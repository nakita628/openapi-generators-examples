import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z
        .object({
          ledger_operation: LedgerOperationSchema.meta({
            description:
              '**Deprecated.** Use [`ledger_operations`](#ledger_operations) instead. The single [`ledger_operation`](/docs/api/ledger_operations) resulting from this capture_authorization. Retained for backward compatibility.\n',
          }).exactOptional(),
          ledger_operations: z
            .array(
              LedgerOperationSchema.meta({
                description: 'Resource object representing ledger_operation',
              }),
            )
            .meta({
              description:
                'The resulting [`ledger_operations`](/docs/api/ledger_operations) for this capture_authorization. Array of one or more ledger operations.\n',
              examples: [null],
            }),
          ledger_account_balance: LedgerAccountBalanceSchema.meta({
            description:
              'Summarized real-time [`ledger_account_balance`](/docs/api/ledger_account_balances) after this capture_authorization.\n',
          }),
          grant_blocks: z
            .array(
              GrantBlockSchema.meta({ description: 'Resource object representing grant_block' }),
            )
            .meta({
              description:
                'The [`grant_blocks`](/docs/api/grant_blocks) affected by this operation, each reflecting its updated balances after the operation.\n',
              examples: [null],
            }),
          ledger_entries: z
            .array(
              LedgerEntrySchema.meta({ description: 'Resource object representing ledger_entry' }),
            )
            .meta({
              description:
                'The [`ledger_entries`](/docs/api/ledger_entries) recorded by this operation --- immutable, per-grant-block movements (typically `debit`, and `unhold` when releasing any unused hold) that make up this capture_authorization.\n',
              examples: [null],
            }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLedgerOperationsCapture: t.procedure
    .output(
      z
        .object({
          ledger_operation: LedgerOperationSchema.meta({
            description:
              '**Deprecated.** Use [`ledger_operations`](#ledger_operations) instead. The single [`ledger_operation`](/docs/api/ledger_operations) resulting from this capture_authorization. Retained for backward compatibility.\n',
          }).exactOptional(),
          ledger_operations: z
            .array(
              LedgerOperationSchema.meta({
                description: 'Resource object representing ledger_operation',
              }),
            )
            .meta({
              description:
                'The resulting [`ledger_operations`](/docs/api/ledger_operations) for this capture_authorization. Array of one or more ledger operations.\n',
              examples: [null],
            }),
          ledger_account_balance: LedgerAccountBalanceSchema.meta({
            description:
              'Summarized real-time [`ledger_account_balance`](/docs/api/ledger_account_balances) after this capture_authorization.\n',
          }),
          grant_blocks: z
            .array(
              GrantBlockSchema.meta({ description: 'Resource object representing grant_block' }),
            )
            .meta({
              description:
                'The [`grant_blocks`](/docs/api/grant_blocks) affected by this operation, each reflecting its updated balances after the operation.\n',
              examples: [null],
            }),
          ledger_entries: z
            .array(
              LedgerEntrySchema.meta({ description: 'Resource object representing ledger_entry' }),
            )
            .meta({
              description:
                'The [`ledger_entries`](/docs/api/ledger_entries) recorded by this operation --- immutable, per-grant-block movements (typically `debit`, and `unhold` when releasing any unused hold) that make up this capture_authorization.\n',
              examples: [null],
            }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLedgerOperationsAllocate: t.procedure
    .output(
      z
        .object({
          ledger_account_balance: LedgerAccountBalanceSchema.meta({
            description:
              'Summarized real-time [`ledger_account_balance`](/docs/api/ledger_account_balances) after this capture_authorization.\n',
          }),
          ledger_operations: z
            .array(
              LedgerOperationSchema.meta({
                description: 'Resource object representing ledger_operation',
              }),
            )
            .meta({
              description:
                "The resulting [`ledger_operations`](/docs/api/ledger_operations) resource for this allocate operation. Has `type` `allocation` and reflects the movement of credit grants into the subscription's provisioned balance.\n",
              examples: [null],
            }),
          grant_blocks: z
            .array(
              GrantBlockSchema.meta({ description: 'Resource object representing grant_block' }),
            )
            .meta({
              description:
                'The [`grant_blocks`](/docs/api/grant_blocks) created for this allocation, each tracking the issued credit grants, remaining balance, holds, expiry, and rollover state for the subscription.\n',
              examples: [null],
            }),
          ledger_entries: z
            .array(
              LedgerEntrySchema.meta({ description: 'Resource object representing ledger_entry' }),
            )
            .meta({
              description:
                'The [`ledger_entries`](/docs/api/ledger_entries) recorded by this operation --- immutable, per-grant-block movements of type `credit` that make up this allocation.\n',
              examples: [null],
            }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLedgerOperationsAuthorize: t.procedure
    .output(
      z
        .object({
          ledger_operation: LedgerOperationSchema.meta({
            description:
              '**Deprecated.** Use [`ledger_operations`](#ledger_operations) instead. The single [`ledger_operation`](/docs/api/ledger_operations) resulting from this capture_authorization. Retained for backward compatibility.\n',
          }).exactOptional(),
          ledger_operations: z
            .array(
              LedgerOperationSchema.meta({
                description: 'Resource object representing ledger_operation',
              }),
            )
            .meta({
              description:
                'The resulting [`ledger_operations`](/docs/api/ledger_operations) for this capture_authorization. Array of one or more ledger operations.\n',
              examples: [null],
            }),
          ledger_account_balance: LedgerAccountBalanceSchema.meta({
            description:
              'Summarized real-time [`ledger_account_balance`](/docs/api/ledger_account_balances) after this capture_authorization.\n',
          }),
          grant_blocks: z
            .array(
              GrantBlockSchema.meta({ description: 'Resource object representing grant_block' }),
            )
            .meta({
              description:
                'The [`grant_blocks`](/docs/api/grant_blocks) affected by this operation, each reflecting its updated balances after the operation.\n',
              examples: [null],
            }),
          ledger_entries: z
            .array(
              LedgerEntrySchema.meta({ description: 'Resource object representing ledger_entry' }),
            )
            .meta({
              description:
                'The [`ledger_entries`](/docs/api/ledger_entries) recorded by this operation --- immutable, per-grant-block movements (typically `debit`, and `unhold` when releasing any unused hold) that make up this capture_authorization.\n',
              examples: [null],
            }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLedgerOperations: t.procedure
    .input(
      z.object({
        limit: z
          .int32()
          .min(1)
          .max(100)
          .default(10)
          .meta({ examples: [null] })
          .exactOptional(),
        offset: z
          .string()
          .max(1000)
          .meta({ examples: [null] })
          .exactOptional(),
        subscription_id: z
          .object({
            is: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: [null], deprecated: false }),
        unit_id: z
          .object({
            is: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: [null], deprecated: false })
          .exactOptional(),
        created_at: z
          .object({
            after: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
            before: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
            on: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
            between: z
              .string()
              .regex(/^\[\d{10},\d{10}\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: [null], deprecated: false })
          .exactOptional(),
        type: z
          .object({
            is: z
              .enum([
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
              ])
              .meta({
                description:
                  '* `allocation` - Allocation Operation\n* `capture` - Capture Operation\n* `authorize` - Authorization Operation\n* `release_authorization` - Release Authorization Operation\n* `capture_authorization` - Capture Authorization Operation\n* `expiry` - Expiry Operation\n* `void` - Void Operation\n* `rollover` - Rollover Operation\n* `adjustment` - Overdraft Adjustment Operation\n* `overdraft_settlement` - Settle Overdraft Amount Operation',
                examples: [null],
              })
              .exactOptional(),
            in: z
              .enum([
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
              ])
              .meta({
                description:
                  '* `allocation` - Allocation Operation\n* `capture` - Capture Operation\n* `authorize` - Authorization Operation\n* `release_authorization` - Release Authorization Operation\n* `capture_authorization` - Capture Authorization Operation\n* `expiry` - Expiry Operation\n* `void` - Void Operation\n* `rollover` - Rollover Operation\n* `adjustment` - Overdraft Adjustment Operation\n* `overdraft_settlement` - Settle Overdraft Amount Operation',
                examples: [null],
              })
              .exactOptional(),
          })
          .meta({ examples: [null], deprecated: false })
          .exactOptional(),
        sort_by: z
          .looseObject({
            asc: z
              .literal('created_at')
              .meta({ examples: [null] })
              .exactOptional(),
            desc: z
              .literal('created_at')
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          list: z
            .array(
              z
                .object({
                  ledger_operation: LedgerOperationSchema.meta({
                    description: 'Resource object representing ledger_operation',
                  }),
                })
                .meta({ examples: [null] }),
            )
            .meta({ examples: [null] }),
          next_offset: z
            .string()
            .max(1000)
            .meta({
              description:
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
              examples: [null],
            })
            .exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLedgerOperationsCaptureAuthorization: t.procedure
    .output(
      z
        .object({
          ledger_operation: LedgerOperationSchema.meta({
            description:
              '**Deprecated.** Use [`ledger_operations`](#ledger_operations) instead. The single [`ledger_operation`](/docs/api/ledger_operations) resulting from this capture_authorization. Retained for backward compatibility.\n',
          }).exactOptional(),
          ledger_operations: z
            .array(
              LedgerOperationSchema.meta({
                description: 'Resource object representing ledger_operation',
              }),
            )
            .meta({
              description:
                'The resulting [`ledger_operations`](/docs/api/ledger_operations) for this capture_authorization. Array of one or more ledger operations.\n',
              examples: [null],
            }),
          ledger_account_balance: LedgerAccountBalanceSchema.meta({
            description:
              'Summarized real-time [`ledger_account_balance`](/docs/api/ledger_account_balances) after this capture_authorization.\n',
          }),
          grant_blocks: z
            .array(
              GrantBlockSchema.meta({ description: 'Resource object representing grant_block' }),
            )
            .meta({
              description:
                'The [`grant_blocks`](/docs/api/grant_blocks) affected by this operation, each reflecting its updated balances after the operation.\n',
              examples: [null],
            }),
          ledger_entries: z
            .array(
              LedgerEntrySchema.meta({ description: 'Resource object representing ledger_entry' }),
            )
            .meta({
              description:
                'The [`ledger_entries`](/docs/api/ledger_entries) recorded by this operation --- immutable, per-grant-block movements (typically `debit`, and `unhold` when releasing any unused hold) that make up this capture_authorization.\n',
              examples: [null],
            }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLedgerOperationsLedgerOperationId: t.procedure
    .input(z.object({ 'ledger-operation-id': z.string() }))
    .output(
      z
        .object({
          ledger_operation: LedgerOperationSchema.meta({
            description:
              'The [`ledger_operation`](/docs/api/ledger_operations) resource matching the given `id`, containing the full\ndetails of the operation including its `type`, `amount`, balance snapshots (`provisioned_start_balance`,\n`provisioned_end_balance`, `overdraft_start_balance`, `overdraft_end_balance`),\ntimestamps, and any associated `metadata`.\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
