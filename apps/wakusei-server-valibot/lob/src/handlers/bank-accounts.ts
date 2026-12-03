import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  BankAccountBaseSchema,
  BankAccountSchema,
  BankDeletionSchema,
  BankIdSchema,
  DateFilterSchema,
  ListSchema,
  MetadataSchema,
} from '../components'

export const postBankAccountsBankIdVerify = os
  .route({
    method: 'POST',
    path: '/bank_accounts/{bank_id}/verify',
    tags: ['Bank Accounts'],
    summary: 'Verify',
    description:
      "Verify a bank account in order to create a check.\n\nCheck the `microdeposit_type` field returned by `GET /v1/bank_accounts/:id` to determine which parameter to submit:\n- `amounts` — provide the two microdeposit amounts (in cents) that appeared\n  in the bank account statement.\n\n- `descriptor_code` — provide the 6-character code (beginning with `SM`)\n  from the bank statement descriptor of the single $0.01 microdeposit.\n\n\nSubmitting the wrong parameter type for the account's `microdeposit_type` will return an error.",
    successDescription: 'Returns a bank_account object',
  })
  .input(v.object({ bank_id: BankIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBankAccountsBankId = os
  .route({
    method: 'GET',
    path: '/bank_accounts/{bank_id}',
    tags: ['Bank Accounts'],
    summary: 'Retrieve',
    description:
      'Retrieves the details of an existing bank account. You need only supply the unique bank account identifier that was returned upon bank account creation.',
    successDescription: 'Returns a bank account object',
  })
  .input(v.object({ bank_id: BankIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBankAccountsBankId = os
  .route({
    method: 'DELETE',
    path: '/bank_accounts/{bank_id}',
    tags: ['Bank Accounts'],
    summary: 'Delete',
    description: 'Permanently deletes a bank account. It cannot be undone.',
    successDescription: 'Deleted',
  })
  .input(v.object({ bank_id: BankIdSchema }))
  .output(BankDeletionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBankAccounts = os
  .route({
    method: 'GET',
    path: '/bank_accounts',
    tags: ['Bank Accounts'],
    summary: 'List',
    description:
      'Returns a list of your bank accounts. The bank accounts are returned sorted by creation date, with the most recently created bank accounts appearing first.',
    successDescription:
      'A dictionary with a data property that contains an array of up to `limit` bank_accounts. Each entry in the array is a separate bank_account. The previous and next page of bank_accounts can be retrieved by calling the endpoint contained in the `previous_url` and `next_url` fields in the API response respectively.<br>If no more bank_accounts are available beyond the current set of returned results, the `next_url` field will be empty.',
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
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ examples: [10], default: 10 }),
        ),
      ),
      'before/after': v.optional(
        v.intersect([
          v.partial(
            v.object({
              before: v.pipe(
                v.string(),
                v.description(
                  'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                ),
              ),
              after: v.pipe(
                v.string(),
                v.description(
                  'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                ),
              ),
            }),
          ),
          v.union([v.any(), v.any()]),
        ]),
      ),
      include: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      date_created: v.optional(DateFilterSchema),
      metadata: v.optional(MetadataSchema),
    }),
  )
  .output(
    v.intersect([
      ListSchema,
      v.partial(
        v.object({
          data: v.pipe(v.array(BankAccountSchema), v.description('list of bank_accounts')),
        }),
      ),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBankAccounts = os
  .route({
    method: 'POST',
    path: '/bank_accounts',
    tags: ['Bank Accounts'],
    summary: 'Create',
    description:
      'Creates a new bank account with the provided properties. Bank accounts created in live mode will need to be verified via micro deposits before being able to send live checks. The deposits will appear in the bank account in 2-3 business days and have the description "VERIFICATION".',
    successDescription: 'Returns a bank_account object',
  })
  .input(BankAccountBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
