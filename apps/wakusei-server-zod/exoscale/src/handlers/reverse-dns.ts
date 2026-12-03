import { os } from '@orpc/server'
import * as z from 'zod'
import { OperationSchema, ReverseDnsRecordSchema } from '../components'

export const getReverseDnsElasticIpId = os
  .route({
    method: 'GET',
    path: '/reverse-dns/elastic-ip/{id}',
    tags: ['reverse-dns'],
    summary: 'Query the PTR DNS records for an elastic IP',
    successDescription: '200',
  })
  .input(z.object({ id: z.uuid() }))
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
  .input(z.object({ id: z.uuid(), 'domain-name': z.string().min(1).max(253).exactOptional() }))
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
  .input(z.object({ id: z.uuid() }))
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
  .input(z.object({ id: z.uuid() }))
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
  .input(z.object({ id: z.uuid(), 'domain-name': z.string().min(1).max(253).exactOptional() }))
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
  .input(z.object({ id: z.uuid() }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
