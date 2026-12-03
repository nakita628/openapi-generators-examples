import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  GrantBlockSchema,
  LedgerAccountBalanceSchema,
  LedgerEntrySchema,
  LedgerOperationSchema,
} from '../components'

export const postLedgerOperationsReleaseAuthorization = os
  .route({
    method: 'POST',
    path: '/ledger_operations/release_authorization',
    tags: ['ledger_operations'],
    summary: 'Release authorization',
    description:
      'The release_authorization operation releases previously held credits back to the usable balance, effectively canceling an existing authorization (hold).  \n**API Behavior**\n\n* Reverses an earlier `authorize` operation.\n* Moves credits from held (reserved) → usable balance.\n* No consumption occurs as part of this operation.\n* Always releases the entire remaining held amount; partial releases are not supported.\n* Once released, the hold is considered closed.  \n**Requirements**\n\nRequires the `authorization_id` of the original authorize request.  \n**Business Use Cases**\n\nCancellation flows\nWhen an authorized action is no longer needed.\n\nFailure recovery\nDownstream processing fails after authorization.\n\nTimeout handling\nManual alternative to auto-release on hold expiry.  \n**Usage**\n\nEnsures held credits are fully returned to the usable balance, preventing funds from remaining locked.\n\nThe response returns `ledger_operations` (and, for compatibility, a deprecated singular `ledger_operation`), the updated `ledger_account_balance`, the affected `grant_blocks`, and the `ledger_entries` recorded by this operation.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLedgerOperationsCapture = os
  .route({
    method: 'POST',
    path: '/ledger_operations/capture',
    tags: ['ledger_operations'],
    summary: 'Capture',
    description:
      'The capture operation immediately consumes credits for a completed action.  \n**Behavior**\n\n* Credits are directly moved from usable → consumed.\n* No intermediate hold or reservation is created.  \n**Usage**\n\nIdeal for simple, immediate consumption scenarios where there is no need for multi-step confirmation or concurrency control.\n\nThe response returns `ledger_operations` (and, for compatibility, a deprecated singular `ledger_operation`), the updated `ledger_account_balance`, the affected `grant_blocks`, and the `ledger_entries` recorded by this operation.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLedgerOperationsAllocate = os
  .route({
    method: 'POST',
    path: '/ledger_operations/allocate',
    tags: ['ledger_operations'],
    summary: 'Allocate',
    description:
      "The allocate operation allocates credit grants to a subscription's provisioned balance.  \n**Behavior**\n\n* Allocates the specified `amount` to the subscription's provisioned balance for the given `unit_id`.\n* Creates one [grant block](/docs/api/grant_blocks) to track the credit-grant lifecycle, including balance, holds, expiry, and rollover.\n* Creates a [ledger operation](/docs/api/ledger_operations) of type `allocation` to record the movement of credit grants.  \n**Usage**\n\nUse this operation to allocate ad-hoc credit grants to a subscription --- for example, to reward subscribers with bonus credit grants or compensate for service disruptions.\n\nThe response returns the created `ledger_operations`, the updated `ledger_account_balance`, the created `grant_blocks`, and the `ledger_entries` recorded by this operation.\n",
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLedgerOperationsAuthorize = os
  .route({
    method: 'POST',
    path: '/ledger_operations/authorize',
    tags: ['ledger_operations'],
    summary: 'Authorize',
    description:
      'Reserves credit grants at the time of request for later finalization via `capture_authorization` or `release_authorization`.\n\nUse this operation when the final amount is unknown while a job is in progress, or when multiple concurrent operations or users draw from the same credit pool. Authorization holds credits during an operation so concurrent requests cannot spend the same held credits. When the job begins, credits move from the usable balance to a held state. When the job completes, `capture_authorization` converts the captured amount from held credits into consumed credits and releases any unused held credits.  \n**API Behavior**\n\n* Moves credits from usable balance → held (reserved) state.\n* No consumption occurs at this stage; only reservation.\n* Final state is determined later:\n  * `capture_authorization`: converts held credits into consumed.\n* `release_authorization`: returns held credits to usable balance.  \n**Reserved Credits Behavior**\n\n* Held credits are not consumable by other operations.\n* Held credits are not counted as used until captured.\n* Unreleased holds are automatically returned to usable balance upon expiry.\n\n**Use Cases**\n\n* Concurrency control\n* Prevents concurrent operations from spending the same held credits.\n* Ensures credits are reserved for a specific flow while other requests see reduced availability.\n* The final captured amount may be unknown while a job is in progress, but the authorize request still requires an `amount` to reserve credits. Authorization holds those credits until the job completes.\n\nTwo-step workflows\nSupports "check now, finalize later" flows. When the job begins, authorization reserves credits. When the job completes, `capture_authorization` uses the original `authorization_id`, converts only the captured amount into consumed credits, and releases any unused held credits.\n\nThe response returns `ledger_operations` (and, for compatibility, a deprecated singular `ledger_operation`), the updated `ledger_account_balance`, the affected `grant_blocks`, and the `ledger_entries` recorded by this operation.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLedgerOperations = os
  .route({
    method: 'GET',
    path: '/ledger_operations',
    tags: ['ledger_operations'],
    summary: 'List ledger operations',
    description:
      'Returns a list of operations meeting all the conditions specified in the filter parameters below.\n',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ examples: [null], default: 10 }),
        ),
      ),
      offset: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.metadata({ examples: [null] })),
      ),
      subscription_id: v.pipe(
        v.unknown(),
        v.transform((input) => {
          if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
          const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
            (acc, [key, value]) => {
              const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
              return name === undefined ? acc : { ...acc, [name]: value }
            },
            {},
          )
          return Object.keys(out).length > 0 ? out : input
        }),
        v.partial(
          v.object({
            is: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: [null] })),
          }),
        ),
        v.metadata({ examples: [null], deprecated: false }),
      ),
      unit_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.partial(
            v.object({
              is: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: [null] })),
            }),
          ),
          v.metadata({ examples: [null], deprecated: false }),
        ),
      ),
      created_at: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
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
              on: v.pipe(v.pipe(v.string(), v.regex(/^\d{10}$/)), v.metadata({ examples: [null] })),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLedgerOperationsCaptureAuthorization = os
  .route({
    method: 'POST',
    path: '/ledger_operations/capture_authorization',
    tags: ['ledger_operations'],
    summary: 'Capture authorization',
    description:
      'The capture_authorization operation finalizes a previously created hold by converting reserved credits into consumed credits.  \n**API Behavior**\n\n* Completes an earlier authorize operation.\n* Moves credits from held (reserved) → consumed (debited).\n* Any unused portion of the hold is automatically released back to the usable balance.\n* Once fully captured (and remainder released, if any), the hold is considered closed.  \n**Requirement**\n\nRequires the `authorization_id` (i.e., the `ledger_operation_id` of the original authorize operation).  \n**Note**\n\n* In case of a partial capture (where the amount held in the authorize call is greater than the amount in the capture call), the remaining held credits are released via a separate internal release operation.\n* This internal operation is not included in the immediate response, but is visible via the list operations API.\n* The internal release will have a different `ledger_operation_id` (system-generated), but will share the same `authorization_id` as the capture operation for correlation.\n\nThe response returns `ledger_operations` (and, for compatibility, a deprecated singular `ledger_operation`), the updated `ledger_account_balance`, the affected `grant_blocks`, and the `ledger_entries` recorded by this operation.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLedgerOperationsLedgerOperationId = os
  .route({
    method: 'GET',
    path: '/ledger_operations/{ledger-operation-id}',
    tags: ['ledger_operations'],
    summary: 'Retrieve ledger operation',
    description: 'Returns the details of a specific ledger operation by its unique identifier.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
