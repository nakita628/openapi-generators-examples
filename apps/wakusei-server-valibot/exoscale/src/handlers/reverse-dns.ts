import { os } from '@orpc/server'
import * as v from 'valibot'
import { OperationSchema, ReverseDnsRecordSchema } from '../components'

export const getReverseDnsElasticIpId = os
  .route({
    method: 'GET',
    path: '/reverse-dns/elastic-ip/{id}',
    tags: ['reverse-dns'],
    summary: 'Query the PTR DNS records for an elastic IP',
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      'domain-name': v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(253))),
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

export const getReverseDnsInstanceId = os
  .route({
    method: 'GET',
    path: '/reverse-dns/instance/{id}',
    tags: ['reverse-dns'],
    summary: 'Query the PTR DNS records for an instance',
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      'domain-name': v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(253))),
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
