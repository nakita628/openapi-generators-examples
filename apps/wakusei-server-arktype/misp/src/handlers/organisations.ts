import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  OrganisationIdSchema,
  OrganisationListSchema,
  OrganisationSchema,
  UUIDSchema,
} from '../components'

export const getOrganisations = os
  .route({
    method: 'GET',
    path: '/organisations',
    tags: ['Organisations'],
    summary: 'Get organisations',
    successDescription: 'Organisation list response',
  })
  .output(OrganisationListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsViewOrganisationId = os
  .route({
    method: 'GET',
    path: '/organisations/view/{organisationId}',
    tags: ['Organisations'],
    summary: 'Get organisation by ID',
    successDescription: 'Organisation list response',
  })
  .input(type({ organisationId: type(OrganisationIdSchema).or(UUIDSchema) }))
  .output(OrganisationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
