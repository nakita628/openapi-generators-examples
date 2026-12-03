import { os } from '@orpc/server'
import {
  MySQLServiceDatabaseMetadataQueryResponseSchema,
  MySQLServiceMetadataValidateRequestBodySchema,
  MySQLServiceMetadataValidateResponseSchema,
  MySQLServiceQueryValidateRequestBodySchema,
  MySQLServiceQueryValidateResponseSchema,
} from '../components'

export const getMysqlDatabaseMetadataQuery = os
  .route({
    method: 'GET',
    path: '/mysql/database-metadata-query',
    tags: ['Service:_MySQL'],
    summary: 'Retrieve metadata query for MySQL database',
    description:
      "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
    successDescription: 'Response',
  })
  .output(MySQLServiceDatabaseMetadataQueryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMysqlQueryMetadataValidate = os
  .route({
    method: 'POST',
    path: '/mysql/query/metadata-validate',
    tags: ['Service:_MySQL'],
    summary: 'Validate schema metadata structure and statistics',
    description:
      "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
    successDescription: 'Response',
  })
  .input(MySQLServiceMetadataValidateRequestBodySchema)
  .output(MySQLServiceMetadataValidateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMysqlQueryValidate = os
  .route({
    method: 'POST',
    path: '/mysql/query/validate',
    tags: ['Service:_MySQL'],
    summary: 'Validate SQL query syntax',
    description:
      "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
    successDescription: 'Response',
  })
  .input(MySQLServiceQueryValidateRequestBodySchema)
  .output(MySQLServiceQueryValidateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
