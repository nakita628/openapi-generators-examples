import { os } from '@orpc/server'
import * as v from 'valibot'
import { MicrosoftGraphDomainDnsRecordSchema } from '../components'

export const getDomainDnsRecords = os
  .route({
    method: 'GET',
    path: '/domainDnsRecords',
    tags: ['domainDnsRecords.domainDnsRecord'],
    summary: 'Get entities from domainDnsRecords',
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'id desc',
              'isOptional',
              'isOptional desc',
              'label',
              'label desc',
              'recordType',
              'recordType desc',
              'supportedService',
              'supportedService desc',
              'ttl',
              'ttl desc',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist(['id', 'isOptional', 'label', 'recordType', 'supportedService', 'ttl']),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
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
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomainDnsRecordsDomainDnsRecordId = os
  .route({
    method: 'GET',
    path: '/domainDnsRecords/{domainDnsRecord-id}',
    tags: ['domainDnsRecords.domainDnsRecord'],
    summary: 'Get entity from domainDnsRecords by key',
  })
  .input(
    v.object({
      'domainDnsRecord-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist(['id', 'isOptional', 'label', 'recordType', 'supportedService', 'ttl']),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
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
  .input(v.object({ 'domainDnsRecord-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDomainDnsRecordsDomainDnsRecordId = os
  .route({
    method: 'PATCH',
    path: '/domainDnsRecords/{domainDnsRecord-id}',
    tags: ['domainDnsRecords.domainDnsRecord'],
    summary: 'Update entity in domainDnsRecords',
  })
  .input(v.object({ 'domainDnsRecord-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
