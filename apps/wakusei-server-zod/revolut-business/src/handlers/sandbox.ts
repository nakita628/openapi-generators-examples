import { os } from '@orpc/server'
import * as z from 'zod'
import { CurrencySchema } from '../components'

export const postSandboxTransactionsIdAction = os
  .route({
    method: 'POST',
    path: '/sandbox/transactions/{id}/{action}',
    tags: ['Simulations'],
    summary: 'Simulate a transfer state update (Sandbox only)',
    description:
      'Simulate a transfer state change in the Sandbox environment. \n\nFor example, after you make a transfer in Sandbox, you can change its state to `completed`. The resulting state is final and cannot be changed.\n\nFor more information, see the guides: [Test your flows with simulations (Sandbox only)](https://developer.revolut.com/docs/guides/manage-accounts/api-usage-and-testing/test-flows-with-simulations).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Sandbox simulations** | Simulations | Write | `simulations:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
    successDescription: 'Information about the updated transfer state',
  })
  .input(
    z.object({
      id: z.uuid(),
      action: z
        .enum(['complete', 'revert', 'decline', 'fail'])
        .meta({
          description:
            'Indicates the transaction state update. Possible values:\n- `complete` - Transaction is successfully processed.\n- `revert` - Transaction is reverted by the system or company, but not the user. This can happen for a variety of reasons, for example, the receiver being inaccessible.\n- `decline` - Transaction is declined to the user for a good reason, such as insufficient account balance, wrong receiver information, etc.\n- `fail` - Transaction fails during initiation or completion. This can happen for a variety of reasons, for example, invalid API calls, blocked payments, etc.',
        }),
    }),
  )
  .output(
    z.object({
      id: z.uuid().meta({ description: 'The ID of the transfer whose state was updated.' }),
      state: z
        .enum(['completed', 'reverted', 'declined', 'failed'])
        .meta({
          description:
            'Indicates the simulated transaction state. Possible values:\n- `completed` - Transaction was successfully processed.\n- `reverted` - Transaction was reverted by the system or company, but not the user. This can happen for a variety of reasons, for example, the receiver being inaccessible.\n- `declined` - Transaction was declined to the user for a good reason, such as insufficient account balance, wrong receiver information, etc.\n- `failed` - Transaction failed during initiation or completion. This can happen for a variety of reasons, for example, invalid API calls, blocked payments, etc.',
        }),
      created_at: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'The date and time the transfer was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
        }),
      completed_at: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'The date and time the transfer was completed in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSandboxTopup = os
  .route({
    method: 'POST',
    path: '/sandbox/topup',
    tags: ['Simulations'],
    summary: 'Simulate an account top-up (Sandbox only)',
    description:
      'Simulate a top-up of your account in the Sandbox environment. \n\nThis is useful during testing, when you run out of money in your test account and need to add more.\n\nFor more information, see the guides: [Test your flows with simulations (Sandbox only)](https://developer.revolut.com/docs/guides/manage-accounts/api-usage-and-testing/test-flows-with-simulations).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Sandbox simulations** | Simulations | Write | `simulations:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
    successDescription: 'Information about the top-up state',
  })
  .input(
    z.object({
      account_id: z.uuid().meta({ description: 'The ID of the account that you want to top up.' }),
      amount: z
        .number()
        .max(10000)
        .meta({ description: 'The amount with which you want to top up the account.' }),
      currency: CurrencySchema.meta({
        description: 'The currency of the account that you want to top up.',
      }),
      reference: z
        .string()
        .default('Test Top-up')
        .meta({ description: 'A short description for your top up.' })
        .exactOptional(),
      state: z
        .enum(['pending', 'completed', 'reverted', 'failed'])
        .default('completed')
        .meta({ description: 'The state to which you want to set the top-up transaction.' })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      id: z.uuid().meta({ description: 'The ID of the account that was topped up.' }),
      state: z
        .enum(['pending', 'completed', 'reverted', 'failed'])
        .meta({ description: 'The state of the top-up transaction.' }),
      created_at: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'The date and time the transaction was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
        }),
      completed_at: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'The date and time the transaction was completed in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
