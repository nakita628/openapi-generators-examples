import { os } from '@orpc/server'
import { type } from 'arktype'
import { OperationSchema, ReverseDnsRecordSchema } from '../components'

export const getReverseDnsElasticIpId = os
  .route({
    method: 'GET',
    path: '/reverse-dns/elastic-ip/{id}',
    tags: ['reverse-dns'],
    summary: 'Query the PTR DNS records for an elastic IP',
    successDescription: '200',
  })
  .input(type({ id: type('string.uuid') }))
  .output(ReverseDnsRecordSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReverseDnsElasticIpId = os
  .route({
    method: 'POST',
    path: '/reverse-dns/elastic-ip/{id}',
    tags: ['reverse-dns'],
    summary: 'Update/Create the PTR DNS record for an elastic IP',
    successDescription: '200',
  })
  .input(
    type({
      id: type('string.uuid'),
      'domain-name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 253 || ctx.mustBe('at most 253 characters')),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReverseDnsElasticIpId = os
  .route({
    method: 'DELETE',
    path: '/reverse-dns/elastic-ip/{id}',
    tags: ['reverse-dns'],
    summary: 'Delete the PTR DNS record for an elastic IP',
    successDescription: '200',
  })
  .input(type({ id: type('string.uuid') }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReverseDnsInstanceId = os
  .route({
    method: 'GET',
    path: '/reverse-dns/instance/{id}',
    tags: ['reverse-dns'],
    summary: 'Query the PTR DNS records for an instance',
    successDescription: '200',
  })
  .input(type({ id: type('string.uuid') }))
  .output(ReverseDnsRecordSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReverseDnsInstanceId = os
  .route({
    method: 'POST',
    path: '/reverse-dns/instance/{id}',
    tags: ['reverse-dns'],
    summary: 'Update/Create the PTR DNS record for an instance',
    successDescription: '200',
  })
  .input(
    type({
      id: type('string.uuid'),
      'domain-name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 253 || ctx.mustBe('at most 253 characters')),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReverseDnsInstanceId = os
  .route({
    method: 'DELETE',
    path: '/reverse-dns/instance/{id}',
    tags: ['reverse-dns'],
    summary: 'Delete the PTR DNS record for an instance',
    successDescription: '200',
  })
  .input(type({ id: type('string.uuid') }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
