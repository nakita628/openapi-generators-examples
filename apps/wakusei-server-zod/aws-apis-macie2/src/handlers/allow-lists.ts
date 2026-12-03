import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(25),
        )
        .exactOptional(),
      nextToken: z.string().exactOptional(),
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
    z.object({
      clientToken: z
        .string()
        .meta({
          description:
            'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
        }),
      criteria: z
        .object({
          regex: z
            .intersection(
              StringMin1Max512PatternSSSchema,
              z
                .any()
                .meta({
                  description:
                    'The regular expression (<i>regex</i>) that defines the text pattern to ignore. The expression can contain as many as 512 characters.',
                }),
            )
            .exactOptional(),
          s3WordsList: z
            .intersection(
              S3WordsListSchema,
              z
                .any()
                .meta({
                  description:
                    'The location and name of the S3 object that lists specific text to ignore.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            "Specifies the criteria for an allow list. The criteria must specify a regular expression (regex) or an S3 object (s3WordsList). It can't specify both.",
        }),
      description: z
        .string()
        .regex(/^[\s\S]+$/)
        .min(1)
        .max(512)
        .meta({
          description:
            'A custom description of the allow list. The description can contain as many as 512 characters.',
        })
        .exactOptional(),
      name: z
        .string()
        .regex(/^.+$/)
        .min(1)
        .max(128)
        .meta({
          description:
            'A custom name for the allow list. The name can contain as many as 128 characters.',
        }),
      tags: z
        .record(z.string(), StringSchema)
        .meta({
          description:
            'A string-to-string map of key-value pairs that specifies the tags (keys and values) for an Amazon Macie resource.',
        })
        .exactOptional(),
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
  .input(z.object({ id: z.string() }))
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
    z.object({
      id: z.string(),
      criteria: z
        .object({
          regex: z
            .intersection(
              StringMin1Max512PatternSSSchema,
              z
                .any()
                .meta({
                  description:
                    'The regular expression (<i>regex</i>) that defines the text pattern to ignore. The expression can contain as many as 512 characters.',
                }),
            )
            .exactOptional(),
          s3WordsList: z
            .intersection(
              S3WordsListSchema,
              z
                .any()
                .meta({
                  description:
                    'The location and name of the S3 object that lists specific text to ignore.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            "Specifies the criteria for an allow list. The criteria must specify a regular expression (regex) or an S3 object (s3WordsList). It can't specify both.",
        }),
      description: z
        .string()
        .regex(/^[\s\S]+$/)
        .min(1)
        .max(512)
        .meta({
          description:
            'A custom description of the allow list. The description can contain as many as 512 characters.',
        })
        .exactOptional(),
      name: z
        .string()
        .regex(/^.+$/)
        .min(1)
        .max(128)
        .meta({
          description:
            'A custom name for the allow list. The name can contain as many as 128 characters.',
        }),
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
  .input(z.object({ id: z.string(), ignoreJobChecks: z.string().exactOptional() }))
  .output(DeleteAllowListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
