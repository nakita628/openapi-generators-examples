import { os } from '@orpc/server'
import { type } from 'arktype'
import { DnsDomainRecordSchema, DnsDomainSchema, OperationSchema } from '../components'

export const getDnsDomainDomainIdRecord = os
  .route({
    method: 'GET',
    path: '/dns-domain/{domain-id}/record',
    tags: ['record'],
    summary: 'List DNS domain records',
    successDescription: '200',
  })
  .input(type({ 'domain-id': type('string.uuid') }))
  .output(type({ 'dns-domain-records?': type(DnsDomainRecordSchema).array() }))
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
    type({
      'domain-id': type('string.uuid'),
      name: type('string').describe('DNS domain record name'),
      type: type(
        "'NS' | 'CAA' | 'NAPTR' | 'POOL' | 'A' | 'HINFO' | 'CNAME' | 'SSHFP' | 'SRV' | 'AAAA' | 'MX' | 'TXT' | 'ALIAS' | 'URL'",
      ).describe('DNS domain record type'),
      content: type('string').describe('DNS domain record content'),
      'ttl?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .describe('DNS domain record TTL'),
      'priority?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .describe('DNS domain record priority'),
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
  .output(type({ 'dns-domains?': type(DnsDomainSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDnsDomain = os
  .route({
    method: 'POST',
    path: '/dns-domain',
    tags: ['domain'],
    summary: 'Create DNS domain',
    successDescription: '200',
  })
  .input(type({ 'unicode-name?': type('string').describe('Domain name') }).describe('DNS Domain'))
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
  .input(type({ 'domain-id': type('string.uuid'), 'record-id': type('string.uuid') }))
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
    type({
      'domain-id': type('string.uuid'),
      'record-id': type('string.uuid'),
      'name?': type('string').describe('DNS domain record name'),
      'content?': type('string').describe('DNS domain record content'),
      'ttl?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data > 0n || ctx.mustBe('more than 0'))
        .describe('DNS domain record TTL'),
      'priority?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data > 0n || ctx.mustBe('more than 0'))
        .describe('DNS domain record priority'),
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
  .input(type({ 'domain-id': type('string.uuid'), 'record-id': type('string.uuid') }))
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
  .input(type({ id: type('string.uuid') }))
  .output(type({ 'zone-file?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDnsDomainId = os
  .route({
    method: 'GET',
    path: '/dns-domain/{id}',
    tags: ['domain'],
    summary: 'Retrieve DNS domain details',
    successDescription: '200',
  })
  .input(type({ id: type('string.uuid') }))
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
  .input(type({ id: type('string.uuid') }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
