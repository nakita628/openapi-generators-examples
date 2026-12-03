import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      'page[number]': v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      'page[size]': v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      'filter[email][contains]': v.optional(v.optional(v.string(), 'null')),
      'filter[email][eq]': v.optional(v.optional(v.string(), 'null')),
      sort: v.optional(
        v.pipe(
          v.optional(v.picklist(['created_at', 'email']), 'created_at'),
          v.metadata({ examples: ['email'] }),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: v.array(ManagedAccountSchema), meta: PaginationMetaSchema })))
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
  .output(v.partial(v.object({ data: ManagedAccountSchema })))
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
  .input(v.object({ id: v.string() }))
  .output(v.partial(v.object({ data: ManagedAccountSchema })))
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
  .input(v.object({ id: v.string() }))
  .output(v.partial(v.object({ data: ManagedAccountSchema })))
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
  .input(v.object({ id: v.string() }))
  .output(v.partial(v.object({ data: ManagedAccountSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
