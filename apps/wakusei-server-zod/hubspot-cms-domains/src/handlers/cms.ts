import { os } from '@orpc/server'
import * as z from 'zod'
import { CollectionResponseWithTotalDomainSchema, DomainSchema } from '../components'

export const getCmsDomains202609 = os
  .route({
    method: 'GET',
    path: '/cms/domains/2026-09',
    tags: ['Basic'],
    summary: 'List Domains',
    description:
      'Retrieve a list of content domains associated with your HubSpot account. This endpoint allows filtering by creation and update timestamps, sorting, and pagination. It is useful for managing and reviewing the domains configured in your CMS.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      after: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
      archived: z
        .stringbool()
        .meta({ examples: [null] })
        .exactOptional(),
      createdAfter: z.iso
        .datetime({ offset: true })
        .meta({ examples: [null] })
        .exactOptional(),
      createdAt: z.iso
        .datetime({ offset: true })
        .meta({ examples: [null] })
        .exactOptional(),
      createdBefore: z.iso
        .datetime({ offset: true })
        .meta({ examples: [null] })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] })
        .exactOptional(),
      sort: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().meta({ examples: [null] })),
        )
        .meta({ examples: [null] })
        .exactOptional(),
      updatedAfter: z.iso
        .datetime({ offset: true })
        .meta({ examples: [null] })
        .exactOptional(),
      updatedAt: z.iso
        .datetime({ offset: true })
        .meta({ examples: [null] })
        .exactOptional(),
      updatedBefore: z.iso
        .datetime({ offset: true })
        .meta({ examples: [null] })
        .exactOptional(),
    }),
  )
  .output(CollectionResponseWithTotalDomainSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCmsDomains202609DomainId = os
  .route({
    method: 'GET',
    path: '/cms/domains/2026-09/{domainId}',
    tags: ['Basic'],
    summary: 'Get a single domain',
    description: 'Returns a single domains with the id specified.',
    successDescription: 'successful operation',
  })
  .input(z.object({ domainId: z.string().meta({ examples: [null] }) }))
  .output(DomainSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
