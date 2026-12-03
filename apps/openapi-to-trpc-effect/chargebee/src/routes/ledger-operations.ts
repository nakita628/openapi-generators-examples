import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ledger_operation: Schema.optionalKey(
            LedgerOperationSchema.annotate({
              description:
                '**Deprecated.** Use [`ledger_operations`](#ledger_operations) instead. The single [`ledger_operation`](/docs/api/ledger_operations) resulting from this capture_authorization. Retained for backward compatibility.\n',
            }),
          ),
          ledger_operations: Schema.Array(
            LedgerOperationSchema.annotate({
              description: 'Resource object representing ledger_operation',
            }),
          ).annotate({
            description:
              'The resulting [`ledger_operations`](/docs/api/ledger_operations) for this capture_authorization. Array of one or more ledger operations.\n',
            jsonSchemaExamples: [null],
          }),
          ledger_account_balance: LedgerAccountBalanceSchema.annotate({
            description:
              'Summarized real-time [`ledger_account_balance`](/docs/api/ledger_account_balances) after this capture_authorization.\n',
          }),
          grant_blocks: Schema.Array(
            GrantBlockSchema.annotate({ description: 'Resource object representing grant_block' }),
          ).annotate({
            description:
              'The [`grant_blocks`](/docs/api/grant_blocks) affected by this operation, each reflecting its updated balances after the operation.\n',
            jsonSchemaExamples: [null],
          }),
          ledger_entries: Schema.Array(
            LedgerEntrySchema.annotate({
              description: 'Resource object representing ledger_entry',
            }),
          ).annotate({
            description:
              'The [`ledger_entries`](/docs/api/ledger_entries) recorded by this operation --- immutable, per-grant-block movements (typically `debit`, and `unhold` when releasing any unused hold) that make up this capture_authorization.\n',
            jsonSchemaExamples: [null],
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLedgerOperationsCapture: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ledger_operation: Schema.optionalKey(
            LedgerOperationSchema.annotate({
              description:
                '**Deprecated.** Use [`ledger_operations`](#ledger_operations) instead. The single [`ledger_operation`](/docs/api/ledger_operations) resulting from this capture_authorization. Retained for backward compatibility.\n',
            }),
          ),
          ledger_operations: Schema.Array(
            LedgerOperationSchema.annotate({
              description: 'Resource object representing ledger_operation',
            }),
          ).annotate({
            description:
              'The resulting [`ledger_operations`](/docs/api/ledger_operations) for this capture_authorization. Array of one or more ledger operations.\n',
            jsonSchemaExamples: [null],
          }),
          ledger_account_balance: LedgerAccountBalanceSchema.annotate({
            description:
              'Summarized real-time [`ledger_account_balance`](/docs/api/ledger_account_balances) after this capture_authorization.\n',
          }),
          grant_blocks: Schema.Array(
            GrantBlockSchema.annotate({ description: 'Resource object representing grant_block' }),
          ).annotate({
            description:
              'The [`grant_blocks`](/docs/api/grant_blocks) affected by this operation, each reflecting its updated balances after the operation.\n',
            jsonSchemaExamples: [null],
          }),
          ledger_entries: Schema.Array(
            LedgerEntrySchema.annotate({
              description: 'Resource object representing ledger_entry',
            }),
          ).annotate({
            description:
              'The [`ledger_entries`](/docs/api/ledger_entries) recorded by this operation --- immutable, per-grant-block movements (typically `debit`, and `unhold` when releasing any unused hold) that make up this capture_authorization.\n',
            jsonSchemaExamples: [null],
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLedgerOperationsAllocate: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ledger_account_balance: LedgerAccountBalanceSchema.annotate({
            description:
              'Summarized real-time [`ledger_account_balance`](/docs/api/ledger_account_balances) after this capture_authorization.\n',
          }),
          ledger_operations: Schema.Array(
            LedgerOperationSchema.annotate({
              description: 'Resource object representing ledger_operation',
            }),
          ).annotate({
            description:
              "The resulting [`ledger_operations`](/docs/api/ledger_operations) resource for this allocate operation. Has `type` `allocation` and reflects the movement of credit grants into the subscription's provisioned balance.\n",
            jsonSchemaExamples: [null],
          }),
          grant_blocks: Schema.Array(
            GrantBlockSchema.annotate({ description: 'Resource object representing grant_block' }),
          ).annotate({
            description:
              'The [`grant_blocks`](/docs/api/grant_blocks) created for this allocation, each tracking the issued credit grants, remaining balance, holds, expiry, and rollover state for the subscription.\n',
            jsonSchemaExamples: [null],
          }),
          ledger_entries: Schema.Array(
            LedgerEntrySchema.annotate({
              description: 'Resource object representing ledger_entry',
            }),
          ).annotate({
            description:
              'The [`ledger_entries`](/docs/api/ledger_entries) recorded by this operation --- immutable, per-grant-block movements of type `credit` that make up this allocation.\n',
            jsonSchemaExamples: [null],
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLedgerOperationsAuthorize: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ledger_operation: Schema.optionalKey(
            LedgerOperationSchema.annotate({
              description:
                '**Deprecated.** Use [`ledger_operations`](#ledger_operations) instead. The single [`ledger_operation`](/docs/api/ledger_operations) resulting from this capture_authorization. Retained for backward compatibility.\n',
            }),
          ),
          ledger_operations: Schema.Array(
            LedgerOperationSchema.annotate({
              description: 'Resource object representing ledger_operation',
            }),
          ).annotate({
            description:
              'The resulting [`ledger_operations`](/docs/api/ledger_operations) for this capture_authorization. Array of one or more ledger operations.\n',
            jsonSchemaExamples: [null],
          }),
          ledger_account_balance: LedgerAccountBalanceSchema.annotate({
            description:
              'Summarized real-time [`ledger_account_balance`](/docs/api/ledger_account_balances) after this capture_authorization.\n',
          }),
          grant_blocks: Schema.Array(
            GrantBlockSchema.annotate({ description: 'Resource object representing grant_block' }),
          ).annotate({
            description:
              'The [`grant_blocks`](/docs/api/grant_blocks) affected by this operation, each reflecting its updated balances after the operation.\n',
            jsonSchemaExamples: [null],
          }),
          ledger_entries: Schema.Array(
            LedgerEntrySchema.annotate({
              description: 'Resource object representing ledger_entry',
            }),
          ).annotate({
            description:
              'The [`ledger_entries`](/docs/api/ledger_entries) recorded by this operation --- immutable, per-grant-block movements (typically `debit`, and `unhold` when releasing any unused hold) that make up this capture_authorization.\n',
            jsonSchemaExamples: [null],
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLedgerOperations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [null] }),
          offset: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
          subscription_id: Schema.Struct({
            is: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ).annotate({ jsonSchemaExamples: [null] }),
            ),
          }).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
          unit_id: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
            }).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
          ),
          created_at: Schema.optionalKey(
            Schema.Struct({
              after: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d{10}$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              before: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d{10}$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              on: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d{10}$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              between: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[\d{10},\d{10}\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
          ),
          type: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.Literals([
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
                ]).annotate({
                  description:
                    '* `allocation` - Allocation Operation\n* `capture` - Capture Operation\n* `authorize` - Authorization Operation\n* `release_authorization` - Release Authorization Operation\n* `capture_authorization` - Capture Authorization Operation\n* `expiry` - Expiry Operation\n* `void` - Void Operation\n* `rollover` - Rollover Operation\n* `adjustment` - Overdraft Adjustment Operation\n* `overdraft_settlement` - Settle Overdraft Amount Operation',
                  jsonSchemaExamples: [null],
                }),
              ),
              in: Schema.optionalKey(
                Schema.Literals([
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
                ]).annotate({
                  description:
                    '* `allocation` - Allocation Operation\n* `capture` - Capture Operation\n* `authorize` - Authorization Operation\n* `release_authorization` - Release Authorization Operation\n* `capture_authorization` - Capture Authorization Operation\n* `expiry` - Expiry Operation\n* `void` - Void Operation\n* `rollover` - Rollover Operation\n* `adjustment` - Overdraft Adjustment Operation\n* `overdraft_settlement` - Settle Overdraft Amount Operation',
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
          ),
          sort_by: Schema.optionalKey(
            Schema.Struct({
              asc: Schema.optionalKey(
                Schema.Literal('created_at').annotate({ jsonSchemaExamples: [null] }),
              ),
              desc: Schema.optionalKey(
                Schema.Literal('created_at').annotate({ jsonSchemaExamples: [null] }),
              ),
            }).annotate({ jsonSchemaExamples: [null] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list: Schema.Array(
            Schema.Struct({
              ledger_operation: LedgerOperationSchema.annotate({
                description: 'Resource object representing ledger_operation',
              }),
            }).annotate({ jsonSchemaExamples: [null] }),
          ).annotate({ jsonSchemaExamples: [null] }),
          next_offset: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({
              description:
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
              jsonSchemaExamples: [null],
            }),
          ),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLedgerOperationsCaptureAuthorization: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ledger_operation: Schema.optionalKey(
            LedgerOperationSchema.annotate({
              description:
                '**Deprecated.** Use [`ledger_operations`](#ledger_operations) instead. The single [`ledger_operation`](/docs/api/ledger_operations) resulting from this capture_authorization. Retained for backward compatibility.\n',
            }),
          ),
          ledger_operations: Schema.Array(
            LedgerOperationSchema.annotate({
              description: 'Resource object representing ledger_operation',
            }),
          ).annotate({
            description:
              'The resulting [`ledger_operations`](/docs/api/ledger_operations) for this capture_authorization. Array of one or more ledger operations.\n',
            jsonSchemaExamples: [null],
          }),
          ledger_account_balance: LedgerAccountBalanceSchema.annotate({
            description:
              'Summarized real-time [`ledger_account_balance`](/docs/api/ledger_account_balances) after this capture_authorization.\n',
          }),
          grant_blocks: Schema.Array(
            GrantBlockSchema.annotate({ description: 'Resource object representing grant_block' }),
          ).annotate({
            description:
              'The [`grant_blocks`](/docs/api/grant_blocks) affected by this operation, each reflecting its updated balances after the operation.\n',
            jsonSchemaExamples: [null],
          }),
          ledger_entries: Schema.Array(
            LedgerEntrySchema.annotate({
              description: 'Resource object representing ledger_entry',
            }),
          ).annotate({
            description:
              'The [`ledger_entries`](/docs/api/ledger_entries) recorded by this operation --- immutable, per-grant-block movements (typically `debit`, and `unhold` when releasing any unused hold) that make up this capture_authorization.\n',
            jsonSchemaExamples: [null],
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLedgerOperationsLedgerOperationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'ledger-operation-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ledger_operation: LedgerOperationSchema.annotate({
            description:
              'The [`ledger_operation`](/docs/api/ledger_operations) resource matching the given `id`, containing the full\ndetails of the operation including its `type`, `amount`, balance snapshots (`provisioned_start_balance`,\n`provisioned_end_balance`, `overdraft_start_balance`, `overdraft_end_balance`),\ntimestamps, and any associated `metadata`.\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
