import { os } from '@orpc/server'
import { type } from 'arktype'
import { CreateLFTagResponseSchema, LFTagValueSchema } from '../components'

export const postCreateLFTag = os
  .route({
    method: 'POST',
    path: '/CreateLFTag',
    description: 'Creates an LF-tag with the specified name and values.',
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
      TagValues: type(type(LFTagValueSchema).array())
        .and(type('1 <= unknown[] <= 50'))
        .describe('A list of possible values an attribute can take.'),
    }),
  )
  .output(CreateLFTagResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
