import { os } from '@orpc/server'
import * as z from 'zod'
import { MicrosoftGraphDomainDnsRecordSchema } from '../components'

export const getDomainDnsRecords = os
  .route({
    method: 'GET',
    path: '/domainDnsRecords',
    tags: ['domainDnsRecords.domainDnsRecord'],
    summary: 'Get entities from domainDnsRecords',
  })
  .input(
    z.object({
      $top: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
      $count: z.stringbool().exactOptional(),
      $orderby: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['id', 'isOptional', 'label', 'recordType', 'supportedService', 'ttl']))
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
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
  .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomainDnsRecordsDomainDnsRecordId = os
  .route({
    method: 'GET',
    path: '/domainDnsRecords/{domainDnsRecord-id}',
    tags: ['domainDnsRecords.domainDnsRecord'],
    summary: 'Get entity from domainDnsRecords by key',
  })
  .input(
    z.object({
      'domainDnsRecord-id': z.string(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['id', 'isOptional', 'label', 'recordType', 'supportedService', 'ttl']))
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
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
  .input(z.object({ 'domainDnsRecord-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDomainDnsRecordsDomainDnsRecordId = os
  .route({
    method: 'PATCH',
    path: '/domainDnsRecords/{domainDnsRecord-id}',
    tags: ['domainDnsRecords.domainDnsRecord'],
    summary: 'Update entity in domainDnsRecords',
  })
  .input(z.object({ 'domainDnsRecord-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
