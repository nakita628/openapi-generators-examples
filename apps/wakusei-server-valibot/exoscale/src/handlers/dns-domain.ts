import { os } from '@orpc/server'
import * as v from 'valibot'
import { DnsDomainRecordSchema, DnsDomainSchema, OperationSchema } from '../components'

export const getDnsDomainDomainIdRecord = os
  .route({
    method: 'GET',
    path: '/dns-domain/{domain-id}/record',
    tags: ['record'],
    summary: 'List DNS domain records',
    successDescription: '200',
  })
  .input(
    v.object({
      'domain-id': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ 'dns-domain-records': v.array(DnsDomainRecordSchema) })))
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
    v.object({
      'domain-id': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.pipe(v.string(), v.description('DNS domain record name')),
      type: v.pipe(
        v.picklist([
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
        ]),
        v.description('DNS domain record type'),
      ),
      content: v.pipe(v.string(), v.description('DNS domain record content')),
      ttl: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
          v.description('DNS domain record TTL'),
        ),
      ),
      priority: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
          v.description('DNS domain record priority'),
        ),
      ),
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
  .output(v.partial(v.object({ 'dns-domains': v.array(DnsDomainSchema) })))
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
    v.pipe(
      v.partial(v.object({ 'unicode-name': v.pipe(v.string(), v.description('Domain name')) })),
      v.description('DNS Domain'),
    ),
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
  .input(
    v.object({
      'domain-id': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      'record-id': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      'domain-id': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      'record-id': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.description('DNS domain record name'))),
      content: v.optional(v.pipe(v.string(), v.description('DNS domain record content'))),
      ttl: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.gtValue(0n),
          ),
          v.description('DNS domain record TTL'),
        ),
      ),
      priority: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.gtValue(0n),
          ),
          v.description('DNS domain record priority'),
        ),
      ),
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
  .input(
    v.object({
      'domain-id': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      'record-id': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ 'zone-file': v.string() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDnsDomainId = os
  .route({
    method: 'GET',
    path: '/dns-domain/{id}',
    tags: ['domain'],
    summary: 'Retrieve DNS domain details',
    successDescription: '200',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
