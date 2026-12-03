import { os } from '@orpc/server'
import {
  PGServiceDatabaseMetadataQueryResponseSchema,
  PGServiceMetadataValidateRequestBodySchema,
  PGServiceMetadataValidateResponseSchema,
  PGServiceQueryValidateRequestBodySchema,
  PGServiceQueryValidateResponseSchema,
} from '../components'

export const getPgDatabaseMetadataQuery = os
  .route({
    method: 'GET',
    path: '/pg/database-metadata-query',
    tags: ['Service:_PostgreSQL'],
    summary: 'Get the query used to retrieve schema metadata',
    description:
      "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
    successDescription: 'Response',
  })
  .output(PGServiceDatabaseMetadataQueryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPgQueryMetadataValidate = os
  .route({
    method: 'POST',
    path: '/pg/query/metadata-validate',
    tags: ['Service:_PostgreSQL'],
    summary: 'Validate schema metadata structure and statistics',
    description:
      "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
    successDescription: 'Response',
  })
  .input(PGServiceMetadataValidateRequestBodySchema)
  .output(PGServiceMetadataValidateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPgQueryValidate = os
  .route({
    method: 'POST',
    path: '/pg/query/validate',
    tags: ['Service:_PostgreSQL'],
    summary: 'Validate SQL query syntax',
    description:
      "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
    successDescription: 'Response',
  })
  .input(PGServiceQueryValidateRequestBodySchema)
  .output(PGServiceQueryValidateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
