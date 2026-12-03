import { os } from '@orpc/server'
import {
  CurrentUserInfoResponseSchema,
  EmptyResponseSchema,
  OrganizationsResponseSchema,
  TransferProjectsToOrganizationRequestSchema,
} from '../components'

export const getUsersMe = os
  .route({
    method: 'GET',
    path: '/users/me',
    tags: ['Users'],
    summary: 'Get current user details',
    description: 'Retrieves information about the current Neon user account.\n',
    successDescription: 'Returned information about the current user\n',
  })
  .output(CurrentUserInfoResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersMeOrganizations = os
  .route({
    method: 'GET',
    path: '/users/me/organizations',
    tags: ['Users', 'Organizations'],
    summary: 'Get current user organizations list',
    description: "Retrieves information about the current Neon user's organizations\n",
    successDescription: 'Returned information about the current user organizations\n',
  })
  .output(OrganizationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersMeProjectsTransfer = os
  .route({
    method: 'POST',
    path: '/users/me/projects/transfer',
    tags: ['Users'],
    summary: 'Transfer projects from your personal account to a specified destination account',
    description:
      'Transfers selected projects, identified by their IDs, from your personal account to a specified organization.\n',
    successDescription: 'Projects successfully transferred from personal account to organization',
  })
  .input(TransferProjectsToOrganizationRequestSchema)
  .output(EmptyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
