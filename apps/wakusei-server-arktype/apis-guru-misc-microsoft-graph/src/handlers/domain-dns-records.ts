import { os } from '@orpc/server'
import { type } from 'arktype'
import { MicrosoftGraphDomainDnsRecordSchema } from '../components'

export const getDomainDnsRecords = os
  .route({
    method: 'GET',
    path: '/domainDnsRecords',
    tags: ['domainDnsRecords.domainDnsRecord'],
    summary: 'Get entities from domainDnsRecords',
  })
  .input(
    type({
      '$top?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$search?': type('string'),
      '$filter?': type('string'),
      '$count?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      '$orderby?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'id' | 'id desc' | 'isOptional' | 'isOptional desc' | 'label' | 'label desc' | 'recordType' | 'recordType desc' | 'supportedService' | 'supportedService desc' | 'ttl' | 'ttl desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id' | 'isOptional' | 'label' | 'recordType' | 'supportedService' | 'ttl'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDomainDnsRecords = os
  .route({
    method: 'POST',
    path: '/domainDnsRecords',
    tags: ['domainDnsRecords.domainDnsRecord'],
    summary: 'Add new entity to domainDnsRecords',
    successStatus: 201,
  })
  .input(MicrosoftGraphDomainDnsRecordSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomainDnsRecordsCount = os
  .route({
    method: 'GET',
    path: '/domainDnsRecords/$count',
    summary: 'Get the number of the resource',
  })
  .input(type({ '$search?': type('string'), '$filter?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomainDnsRecordsDomainDnsRecordId = os
  .route({
    method: 'GET',
    path: '/domainDnsRecords/{domainDnsRecord-id}',
    tags: ['domainDnsRecords.domainDnsRecord'],
    summary: 'Get entity from domainDnsRecords by key',
  })
  .input(
    type({
      'domainDnsRecord-id': type('string'),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id' | 'isOptional' | 'label' | 'recordType' | 'supportedService' | 'ttl'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDomainDnsRecordsDomainDnsRecordId = os
  .route({
    method: 'DELETE',
    path: '/domainDnsRecords/{domainDnsRecord-id}',
    tags: ['domainDnsRecords.domainDnsRecord'],
    summary: 'Delete entity from domainDnsRecords',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(type({ 'domainDnsRecord-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDomainDnsRecordsDomainDnsRecordId = os
  .route({
    method: 'PATCH',
    path: '/domainDnsRecords/{domainDnsRecord-id}',
    tags: ['domainDnsRecords.domainDnsRecord'],
    summary: 'Update entity in domainDnsRecords',
  })
  .input(type({ 'domainDnsRecord-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
