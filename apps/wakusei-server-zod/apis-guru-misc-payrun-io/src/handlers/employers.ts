import { os } from '@orpc/server'
import * as z from 'zod'
import { EmployerSchema, LinkCollectionSchema, LinkSchema } from '../components'

export const getEmployers = os
  .route({
    method: 'GET',
    path: '/Employers',
    tags: ['Employer'],
    summary: 'Gets all employers',
    description: 'Gets links to all employers contained under the authorised application scope',
    successDescription: 'The link collection object.',
  })
  .output(LinkCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEmployers = os
  .route({
    method: 'POST',
    path: '/Employers',
    tags: ['Employer'],
    summary: 'Create a new Employer',
    description: 'Create a new employer object',
    successStatus: 201,
    successDescription: 'The link object.',
  })
  .input(EmployerSchema)
  .output(LinkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEmployersSummary = os
  .route({
    method: 'GET',
    path: '/Employers/Summary',
    tags: ['Employer'],
    summary: 'Get employer summaries.',
    description: 'Get links to all employer summaries.',
    successDescription: 'The link collection object.',
  })
  .output(LinkCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEmployersTagTagId = os
  .route({
    method: 'GET',
    path: '/Employers/Tag/{TagId}',
    tags: ['Tagging', 'Employer'],
    summary: 'Get employers with tag',
    description: 'Gets the employers with the tag',
    successDescription: 'The link collection object.',
  })
  .input(z.object({ TagId: z.string() }))
  .output(LinkCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEmployersTags = os
  .route({
    method: 'GET',
    path: '/Employers/Tags',
    tags: ['Tagging', 'Employer'],
    summary: 'Get all employer tags',
    description: 'Gets all the employer tags',
    successDescription: 'The link collection object.',
  })
  .output(LinkCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEmployersEffectiveDate = os
  .route({
    method: 'GET',
    path: '/Employers/{EffectiveDate}',
    tags: ['Employer'],
    summary: 'Gets all employers at the specified effective date',
    description:
      'Gets links to all employers contained under the authorised application scope for the specified effective date.',
    successDescription: 'The link collection object.',
  })
  .input(z.object({ EffectiveDate: z.iso.date() }))
  .output(LinkCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEmployersEffectiveDateSummary = os
  .route({
    method: 'GET',
    path: '/Employers/{EffectiveDate}/Summary',
    tags: ['Employer'],
    summary: 'Get employer summaries at a given effective date.',
    description: 'Get links to all employer summaries on specified effective date.',
    successDescription: 'The link collection object.',
  })
  .input(z.object({ EffectiveDate: z.iso.date() }))
  .output(LinkCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
