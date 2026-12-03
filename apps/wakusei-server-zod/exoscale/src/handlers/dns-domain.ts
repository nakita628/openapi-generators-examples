import { os } from '@orpc/server'
import * as z from 'zod'
import { DnsDomainRecordSchema, DnsDomainSchema, OperationSchema } from '../components'

export const getDnsDomainDomainIdRecord = os
  .route({
    method: 'GET',
    path: '/dns-domain/{domain-id}/record',
    tags: ['record'],
    summary: 'List DNS domain records',
    successDescription: '200',
  })
  .input(z.object({ 'domain-id': z.uuid() }))
  .output(z.object({ 'dns-domain-records': z.array(DnsDomainRecordSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDnsDomainDomainIdRecord = os
  .route({
    method: 'POST',
    path: '/dns-domain/{domain-id}/record',
    tags: ['record'],
    summary: 'Create DNS domain record',
    successDescription: '200',
  })
  .input(
    z.object({
      'domain-id': z.uuid(),
      name: z.string().meta({ description: 'DNS domain record name' }),
      type: z
        .enum([
          'NS',
          'CAA',
          'NAPTR',
          'POOL',
          'A',
          'HINFO',
          'CNAME',
          'SSHFP',
          'SRV',
          'AAAA',
          'MX',
          'TXT',
          'ALIAS',
          'URL',
        ])
        .meta({ description: 'DNS domain record type' }),
      content: z.string().meta({ description: 'DNS domain record content' }),
      ttl: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().nonnegative())
        .meta({ description: 'DNS domain record TTL' })
        .exactOptional(),
      priority: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().nonnegative())
        .meta({ description: 'DNS domain record priority' })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDnsDomain = os
  .route({
    method: 'GET',
    path: '/dns-domain',
    tags: ['domain'],
    summary: 'List DNS domains',
    successDescription: '200',
  })
  .output(z.object({ 'dns-domains': z.array(DnsDomainSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDnsDomain = os
  .route({
    method: 'POST',
    path: '/dns-domain',
    tags: ['domain'],
    summary: 'Create DNS domain',
    successDescription: '200',
  })
  .input(
    z
      .object({ 'unicode-name': z.string().meta({ description: 'Domain name' }).exactOptional() })
      .meta({ description: 'DNS Domain' }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDnsDomainDomainIdRecordRecordId = os
  .route({
    method: 'GET',
    path: '/dns-domain/{domain-id}/record/{record-id}',
    tags: ['record'],
    summary: 'Retrieve DNS domain record details',
    successDescription: '200',
  })
  .input(z.object({ 'domain-id': z.uuid(), 'record-id': z.uuid() }))
  .output(DnsDomainRecordSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDnsDomainDomainIdRecordRecordId = os
  .route({
    method: 'PUT',
    path: '/dns-domain/{domain-id}/record/{record-id}',
    tags: ['record'],
    summary: 'Update DNS domain record',
    successDescription: '200',
  })
  .input(
    z.object({
      'domain-id': z.uuid(),
      'record-id': z.uuid(),
      name: z.string().meta({ description: 'DNS domain record name' }).exactOptional(),
      content: z.string().meta({ description: 'DNS domain record content' }).exactOptional(),
      ttl: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().positive())
        .meta({ description: 'DNS domain record TTL' })
        .exactOptional(),
      priority: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().positive())
        .meta({ description: 'DNS domain record priority' })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDnsDomainDomainIdRecordRecordId = os
  .route({
    method: 'DELETE',
    path: '/dns-domain/{domain-id}/record/{record-id}',
    tags: ['record'],
    summary: 'Delete DNS domain record',
    successDescription: '200',
  })
  .input(z.object({ 'domain-id': z.uuid(), 'record-id': z.uuid() }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDnsDomainIdZone = os
  .route({
    method: 'GET',
    path: '/dns-domain/{id}/zone',
    tags: ['domain'],
    summary: 'Retrieve DNS domain zone file',
    successDescription: '200',
  })
  .input(z.object({ id: z.uuid() }))
  .output(z.object({ 'zone-file': z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDnsDomainId = os
  .route({
    method: 'GET',
    path: '/dns-domain/{id}',
    tags: ['domain'],
    summary: 'Retrieve DNS domain details',
    successDescription: '200',
  })
  .input(z.object({ id: z.uuid() }))
  .output(DnsDomainSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDnsDomainId = os
  .route({
    method: 'DELETE',
    path: '/dns-domain/{id}',
    tags: ['domain'],
    summary: 'Delete DNS Domain',
    successDescription: '200',
  })
  .input(z.object({ id: z.uuid() }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
