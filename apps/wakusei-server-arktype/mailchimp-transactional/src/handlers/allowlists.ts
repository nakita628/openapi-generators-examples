import { os } from '@orpc/server'
import {
  AllowlistsAddRequestSchema,
  AllowlistsAddResponseSchema,
  AllowlistsDeleteRequestSchema,
  AllowlistsDeleteResponseSchema,
  AllowlistsListRequestSchema,
  AllowlistsListResponseSchema,
} from '../components'

export const postAllowlistsAdd = os
  .route({
    method: 'POST',
    path: '/allowlists/add',
    tags: ['Allowlist'],
    summary: 'Add email to allowlist',
    description:
      'Adds an email to your email rejection allowlist. If the address is currently on your denylist, that denylist entry will be removed automatically.',
    successDescription: 'Success',
  })
  .input(AllowlistsAddRequestSchema)
  .output(AllowlistsAddResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAllowlistsList = os
  .route({
    method: 'POST',
    path: '/allowlists/list',
    tags: ['Allowlist'],
    summary: 'List allowlist entries',
    description:
      'Retrieves your email rejection allowlist. You can provide an email address or search prefix to limit the results. Returns up to 1000 results.',
    successDescription: 'Success',
  })
  .input(AllowlistsListRequestSchema)
  .output(AllowlistsListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAllowlistsDelete = os
  .route({
    method: 'POST',
    path: '/allowlists/delete',
    tags: ['Allowlist'],
    summary: 'Remove email from allowlist',
    description: 'Removes an email address from the allowlist.',
    successDescription: 'Success',
  })
  .input(AllowlistsDeleteRequestSchema)
  .output(AllowlistsDeleteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
