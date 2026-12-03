import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AnswerSchema,
  AuthorSchema,
  EmptySchema,
  ListAnswersResponseSchema,
  ListQuestionsResponseSchema,
  QuestionSchema,
} from './components'

export const contract = {
  deleteV1Name: oc
    .route({
      method: 'DELETE',
      path: '/v1/{name}',
      tags: ['locations'],
      description: 'Deletes a specific question written by the current user.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(EmptySchema),
  patchV1Name: oc
    .route({
      method: 'PATCH',
      path: '/v1/{name}',
      tags: ['locations'],
      description: 'Updates a specific question written by the current user.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        updateMask: z.string().exactOptional(),
        author: AuthorSchema.exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. The timestamp for when the question was written.',
            readOnly: true,
          })
          .exactOptional(),
        text: z
          .string()
          .meta({
            description:
              'Required. The text of the question. It should contain at least three words and the total length should be greater than or equal to 10 characters. The maximum length is 4096 characters.',
          })
          .exactOptional(),
        topAnswers: z
          .array(AnswerSchema)
          .meta({
            description:
              'Output only. A list of answers to the question, sorted by upvotes. This may not be a complete list of answers depending on the request parameters (answers_per_question)',
            readOnly: true,
          })
          .exactOptional(),
        totalAnswerCount: z
          .int32()
          .meta({
            description: 'Output only. The total number of answers posted for this question.',
            readOnly: true,
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. The timestamp for when the question was last modified.',
            readOnly: true,
          })
          .exactOptional(),
        upvoteCount: z
          .int32()
          .meta({
            description: 'Output only. The number of upvotes for the question.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(QuestionSchema),
  deleteV1NameAnswersDelete: oc
    .route({
      method: 'DELETE',
      path: '/v1/{name}/answers:delete',
      tags: ['locations'],
      description: 'Deletes the answer written by the current user to a question.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(EmptySchema),
  getV1Parent: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}',
      tags: ['locations'],
      description:
        'Returns the paginated list of questions and some of its answers for a specified location. This operation is only valid if the specified location is verified.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        answersPerQuestion: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListQuestionsResponseSchema),
  postV1Parent: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}',
      tags: ['locations'],
      description: 'Adds a question for the specified location.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        author: AuthorSchema.exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. The timestamp for when the question was written.',
            readOnly: true,
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Immutable. The unique name for the question. locations/*/questions/* This field will be ignored if set during question creation.',
          })
          .exactOptional(),
        text: z
          .string()
          .meta({
            description:
              'Required. The text of the question. It should contain at least three words and the total length should be greater than or equal to 10 characters. The maximum length is 4096 characters.',
          })
          .exactOptional(),
        topAnswers: z
          .array(AnswerSchema)
          .meta({
            description:
              'Output only. A list of answers to the question, sorted by upvotes. This may not be a complete list of answers depending on the request parameters (answers_per_question)',
            readOnly: true,
          })
          .exactOptional(),
        totalAnswerCount: z
          .int32()
          .meta({
            description: 'Output only. The total number of answers posted for this question.',
            readOnly: true,
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. The timestamp for when the question was last modified.',
            readOnly: true,
          })
          .exactOptional(),
        upvoteCount: z
          .int32()
          .meta({
            description: 'Output only. The number of upvotes for the question.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(QuestionSchema),
  getV1ParentAnswers: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/answers',
      tags: ['locations'],
      description: 'Returns the paginated list of answers for a specified question.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListAnswersResponseSchema),
  postV1ParentAnswersUpsert: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/answers:upsert',
      tags: ['locations'],
      description:
        'Creates an answer or updates the existing answer written by the user for the specified question. A user can only create one answer per question.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        answer: AnswerSchema.exactOptional(),
      }),
    )
    .output(AnswerSchema),
}
