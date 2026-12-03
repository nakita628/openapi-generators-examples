import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CreateAllowListResponseSchema,
  DeleteAllowListResponseSchema,
  GetAllowListResponseSchema,
  ListAllowListsResponseSchema,
  S3WordsListSchema,
  StringMin1Max512PatternSSSchema,
  StringSchema,
  UpdateAllowListResponseSchema,
} from '../components'

export const getAllowLists = os
  .route({
    method: 'GET',
    path: '/allow-lists',
    description: 'Retrieves a subset of information about all the allow lists for an account.',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 25'),
      'nextToken?': type('string'),
    }),
  )
  .output(ListAllowListsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAllowLists = os
  .route({
    method: 'POST',
    path: '/allow-lists',
    description: 'Creates and defines the settings for an allow list.',
    successDescription: 'Success',
  })
  .input(
    type({
      clientToken: type('string').describe(
        'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
      ),
      criteria: type({
        'regex?': type(StringMin1Max512PatternSSSchema).and(
          type('unknown').describe(
            'The regular expression (<i>regex</i>) that defines the text pattern to ignore. The expression can contain as many as 512 characters.',
          ),
        ),
        's3WordsList?': type(S3WordsListSchema).and(
          type('unknown').describe(
            'The location and name of the S3 object that lists specific text to ignore.',
          ),
        ),
      }).describe(
        "Specifies the criteria for an allow list. The criteria must specify a regular expression (regex) or an S3 object (s3WordsList). It can't specify both.",
      ),
      'description?': type('string')
        .and(/^[\s\S]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
        .describe(
          'A custom description of the allow list. The description can contain as many as 512 characters.',
        ),
      name: type('string')
        .and(/^.+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe(
          'A custom name for the allow list. The name can contain as many as 128 characters.',
        ),
      'tags?': type({ '[string]': StringSchema }).describe(
        'A string-to-string map of key-value pairs that specifies the tags (keys and values) for an Amazon Macie resource.',
      ),
    }),
  )
  .output(CreateAllowListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAllowListsId = os
  .route({
    method: 'GET',
    path: '/allow-lists/{id}',
    description: 'Retrieves the settings and status of an allow list.',
    successDescription: 'Success',
  })
  .input(type({ id: type('string') }))
  .output(GetAllowListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAllowListsId = os
  .route({
    method: 'PUT',
    path: '/allow-lists/{id}',
    description: 'Updates the settings for an allow list.',
    successDescription: 'Success',
  })
  .input(
    type({
      id: type('string'),
      criteria: type({
        'regex?': type(StringMin1Max512PatternSSSchema).and(
          type('unknown').describe(
            'The regular expression (<i>regex</i>) that defines the text pattern to ignore. The expression can contain as many as 512 characters.',
          ),
        ),
        's3WordsList?': type(S3WordsListSchema).and(
          type('unknown').describe(
            'The location and name of the S3 object that lists specific text to ignore.',
          ),
        ),
      }).describe(
        "Specifies the criteria for an allow list. The criteria must specify a regular expression (regex) or an S3 object (s3WordsList). It can't specify both.",
      ),
      'description?': type('string')
        .and(/^[\s\S]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
        .describe(
          'A custom description of the allow list. The description can contain as many as 512 characters.',
        ),
      name: type('string')
        .and(/^.+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe(
          'A custom name for the allow list. The name can contain as many as 128 characters.',
        ),
    }),
  )
  .output(UpdateAllowListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAllowListsId = os
  .route({
    method: 'DELETE',
    path: '/allow-lists/{id}',
    description: 'Deletes an allow list.',
    successDescription: 'Success',
  })
  .input(type({ id: type('string'), 'ignoreJobChecks?': type('string') }))
  .output(DeleteAllowListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
