import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 25 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(25),
        ),
      ),
      nextToken: v.optional(v.string()),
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
    v.object({
      clientToken: v.pipe(
        v.string(),
        v.description(
          'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
        ),
      ),
      criteria: v.pipe(
        v.partial(
          v.object({
            regex: v.intersect([
              StringMin1Max512PatternSSSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The regular expression (<i>regex</i>) that defines the text pattern to ignore. The expression can contain as many as 512 characters.',
                ),
              ),
            ]),
            s3WordsList: v.intersect([
              S3WordsListSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The location and name of the S3 object that lists specific text to ignore.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          "Specifies the criteria for an allow list. The criteria must specify a regular expression (regex) or an S3 object (s3WordsList). It can't specify both.",
        ),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\s\S]+$/), v.minCodePoints(1), v.maxCodePoints(512)),
          v.description(
            'A custom description of the allow list. The description can contain as many as 512 characters.',
          ),
        ),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.regex(/^.+$/), v.minCodePoints(1), v.maxCodePoints(128)),
        v.description(
          'A custom name for the allow list. The name can contain as many as 128 characters.',
        ),
      ),
      tags: v.optional(
        v.pipe(
          v.record(v.string(), StringSchema),
          v.description(
            'A string-to-string map of key-value pairs that specifies the tags (keys and values) for an Amazon Macie resource.',
          ),
        ),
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
  .input(v.object({ id: v.string() }))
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
    v.object({
      id: v.string(),
      criteria: v.pipe(
        v.partial(
          v.object({
            regex: v.intersect([
              StringMin1Max512PatternSSSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The regular expression (<i>regex</i>) that defines the text pattern to ignore. The expression can contain as many as 512 characters.',
                ),
              ),
            ]),
            s3WordsList: v.intersect([
              S3WordsListSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The location and name of the S3 object that lists specific text to ignore.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          "Specifies the criteria for an allow list. The criteria must specify a regular expression (regex) or an S3 object (s3WordsList). It can't specify both.",
        ),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\s\S]+$/), v.minCodePoints(1), v.maxCodePoints(512)),
          v.description(
            'A custom description of the allow list. The description can contain as many as 512 characters.',
          ),
        ),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.regex(/^.+$/), v.minCodePoints(1), v.maxCodePoints(128)),
        v.description(
          'A custom name for the allow list. The name can contain as many as 128 characters.',
        ),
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
  .input(v.object({ id: v.string(), ignoreJobChecks: v.optional(v.string()) }))
  .output(DeleteAllowListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
