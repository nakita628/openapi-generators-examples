import { os } from '@orpc/server'
import {
  UserOrganizationCreateRequestBodySchema,
  UserOrganizationCreateResponseSchema,
  UserOrganizationsListResponseSchema,
} from '../components'

export const getOrganizations = os
  .route({
    method: 'GET',
    path: '/organizations',
    tags: ['Organizations'],
    summary: 'List organizations the user belongs to',
    successDescription: 'Response',
  })
  .output(UserOrganizationsListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizations = os
  .route({
    method: 'POST',
    path: '/organizations',
    tags: ['Organizations'],
    summary: 'Create an organization',
    successDescription: 'Response',
  })
  .input(UserOrganizationCreateRequestBodySchema)
  .output(UserOrganizationCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
