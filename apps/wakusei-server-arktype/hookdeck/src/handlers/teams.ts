import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AddCustomHostnameSchema,
  DeleteCustomDomainSchemaSchema,
  ListCustomDomainSchemaSchema,
} from '../components'

export const getTeamsCurrentCustomDomains = os
  .route({
    method: 'GET',
    path: '/teams/current/custom_domains',
    tags: ['Notifications'],
    summary: 'List all custom domains and their verification statuses for the project',
    successDescription: 'List of custom domains',
  })
  .output(ListCustomDomainSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTeamsCurrentCustomDomains = os
  .route({
    method: 'POST',
    path: '/teams/current/custom_domains',
    tags: ['Notifications'],
    summary: 'Add a custom domain to the project',
    successDescription: 'Custom domain successfuly added',
  })
  .input(AddCustomHostnameSchema)
  .output(AddCustomHostnameSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTeamsCurrentCustomDomainsDomainId = os
  .route({
    method: 'DELETE',
    path: '/teams/current/custom_domains/{domain_id}',
    tags: ['Notifications'],
    summary: 'Removes a custom domain from the project',
    successDescription: 'Custom domain successfuly removed',
  })
  .input(type({ domain_id: type('string') }))
  .output(DeleteCustomDomainSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
