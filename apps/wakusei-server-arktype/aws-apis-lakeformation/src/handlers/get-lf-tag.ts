import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetLFTagResponseSchema } from '../components'

export const postGetLFTag = os
  .route({
    method: 'POST',
    path: '/GetLFTag',
    description: 'Returns an LF-tag definition.',
    successDescription: 'Success',
  })
  .input(
    type({
      'CatalogId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        ),
      TagKey: type('string')
        .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@%]*)$/u)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The key-name for the LF-tag.'),
    }),
  )
  .output(GetLFTagResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
