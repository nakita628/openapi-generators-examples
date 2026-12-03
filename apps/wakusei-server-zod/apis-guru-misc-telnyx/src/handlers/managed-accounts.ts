import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CreateManagedAccountRequestSchema,
  ManagedAccountSchema,
  PaginationMetaSchema,
} from '../components'

export const getManagedAccounts = os
  .route({
    method: 'GET',
    path: '/managed_accounts',
    tags: ['Managed Accounts'],
    summary: 'Lists accounts managed by the current user.',
    description:
      'Lists the accounts managed by the current user. Users need to be explictly approved by Telnyx in order to become manager accounts.',
    successDescription: 'Successful response with a list of managed accounts.',
  })
  .input(
    z.object({
      'page[number]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      'page[size]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(20)
        .exactOptional(),
      'filter[email][contains]': z.string().default('null').exactOptional(),
      'filter[email][eq]': z.string().default('null').exactOptional(),
      sort: z
        .enum(['created_at', 'email'])
        .default('created_at')
        .meta({ examples: ['email'] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(ManagedAccountSchema).exactOptional(),
      meta: PaginationMetaSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postManagedAccounts = os
  .route({
    method: 'POST',
    path: '/managed_accounts',
    tags: ['Managed Accounts'],
    summary: 'Create a new managed account.',
    description:
      'Create a new managed account owned by the authenticated user. You need to be explictly approved by Telnyx in order to become a manager account.',
    successDescription: 'Successful response with information about a single managed account.',
  })
  .input(CreateManagedAccountRequestSchema)
  .output(z.object({ data: ManagedAccountSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getManagedAccountsId = os
  .route({
    method: 'GET',
    path: '/managed_accounts/{id}',
    tags: ['Managed Accounts'],
    summary: 'Retrieve a managed account',
    description: 'Retrieves the details of a single managed account.',
    successDescription: 'Successful response with information about a single managed account.',
  })
  .input(z.object({ id: z.string() }))
  .output(z.object({ data: ManagedAccountSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postManagedAccountsIdActionsDisable = os
  .route({
    method: 'POST',
    path: '/managed_accounts/{id}/actions/disable',
    tags: ['Managed Accounts'],
    summary: 'Disables a managed account',
    description:
      'Disables a managed account, forbidding it to use Telnyx services, including sending or receiving phone calls and SMS messages. Ongoing phone calls will not be affected. The managed account and its sub-users will still be able to log in via the mission control portal.',
    successDescription: 'Successful response with information about a single managed account.',
  })
  .input(z.object({ id: z.string() }))
  .output(z.object({ data: ManagedAccountSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postManagedAccountsIdActionsEnable = os
  .route({
    method: 'POST',
    path: '/managed_accounts/{id}/actions/enable',
    tags: ['Managed Accounts'],
    summary: 'Enables a managed account',
    description: 'Enables a managed account and its sub-users to use Telnyx services.',
    successDescription: 'Successful response with information about a single managed account.',
  })
  .input(z.object({ id: z.string() }))
  .output(z.object({ data: ManagedAccountSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
