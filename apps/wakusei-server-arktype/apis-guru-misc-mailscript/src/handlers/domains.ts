import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AddDomainRequestSchema,
  CheckDomainVerifySchema,
  DomainResponseSchema,
  GetAllDomainsResponseSchema,
} from '../components'

export const getDomains = os
  .route({
    method: 'GET',
    path: '/domains',
    tags: ['domains'],
    summary: 'Get all domains you have access to',
    successDescription: 'successful operation',
  })
  .output(GetAllDomainsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDomains = os
  .route({
    method: 'POST',
    path: '/domains',
    tags: ['domains'],
    summary: 'Claim a new Domain',
    successDescription: 'successful operation',
  })
  .input(AddDomainRequestSchema)
  .output(DomainResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomainsVerifyDomain = os
  .route({
    method: 'GET',
    path: '/domains/verify/{domain}',
    tags: ['domains'],
    summary: 'Get domain verification',
    successDescription: 'successful operation',
  })
  .input(type({ domain: type('string') }))
  .output(DomainResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDomainsVerifyDomain = os
  .route({
    method: 'POST',
    path: '/domains/verify/{domain}',
    tags: ['domains'],
    summary: 'Check a new Domain',
    successDescription: 'successful operation',
  })
  .input(type({ domain: type('string') }))
  .output(CheckDomainVerifySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDomainsDomain = os
  .route({
    method: 'DELETE',
    path: '/domains/{domain}',
    tags: ['domains'],
    summary: 'Remove a domain',
    successDescription: 'successful operation',
  })
  .input(type({ domain: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
