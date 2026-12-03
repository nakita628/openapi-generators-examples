import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ organisationId: v.union([OrganisationIdSchema, UUIDSchema]) }))
  .output(OrganisationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
