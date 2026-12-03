import { os } from '@orpc/server'
import * as z from 'zod'
import { IssueSchema, PageInfoSchema } from '../components'

export const getIssue = os
  .route({
    method: 'GET',
    path: '/issue',
    tags: ['issue'],
    summary: 'Get all issues',
    description: 'Returns a list of issues in JSON format.\n',
    successDescription: 'Issues returned',
  })
  .input(
    z.object({
      take: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .nullable()
            .meta({ examples: [20] }),
        )
        .exactOptional(),
      skip: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .nullable()
            .meta({ examples: [0] }),
        )
        .exactOptional(),
      sort: z.enum(['added', 'modified']).default('added').exactOptional(),
      filter: z.enum(['all', 'open', 'resolved']).default('open').exactOptional(),
      requestedBy: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .nullable()
            .meta({ examples: [1] }),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      pageInfo: PageInfoSchema.exactOptional(),
      results: z.array(IssueSchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIssue = os
  .route({
    method: 'POST',
    path: '/issue',
    tags: ['issue'],
    summary: 'Create new issue',
    description: 'Creates a new issue\n',
    successStatus: 201,
    successDescription: 'Succesfully created the issue',
  })
  .input(
    z.object({
      issueType: z.number().exactOptional(),
      message: z.string().exactOptional(),
      mediaId: z.number().exactOptional(),
    }),
  )
  .output(IssueSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIssueCount = os
  .route({
    method: 'GET',
    path: '/issue/count',
    tags: ['issue'],
    summary: 'Gets issue counts',
    description:
      'Returns the number of open and closed issues, as well as the number of issues of each type.\n',
    successDescription: 'Issue counts returned',
  })
  .output(
    z.object({
      total: z.number().exactOptional(),
      video: z.number().exactOptional(),
      audio: z.number().exactOptional(),
      subtitles: z.number().exactOptional(),
      others: z.number().exactOptional(),
      open: z.number().exactOptional(),
      closed: z.number().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIssueIssueId = os
  .route({
    method: 'GET',
    path: '/issue/{issueId}',
    tags: ['issue'],
    summary: 'Get issue',
    description: 'Returns a single issue in JSON format.\n',
    successDescription: 'Issues returned',
  })
  .input(
    z.object({
      issueId: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [1] }),
    }),
  )
  .output(IssueSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIssueIssueId = os
  .route({
    method: 'DELETE',
    path: '/issue/{issueId}',
    tags: ['issue'],
    summary: 'Delete issue',
    description:
      'Removes an issue. If the user has the `MANAGE_ISSUES` permission, any issue can be removed. Otherwise, only a users own issues can be removed.',
    successStatus: 204,
    successDescription: 'Succesfully removed issue',
  })
  .input(z.object({ issueId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIssueIssueIdComment = os
  .route({
    method: 'POST',
    path: '/issue/{issueId}/comment',
    tags: ['issue'],
    summary: 'Create a comment',
    description: 'Creates a comment and returns associated issue in JSON format.\n',
    successDescription: 'Issue returned with new comment',
  })
  .input(
    z.object({
      issueId: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [1] }),
      message: z.string(),
    }),
  )
  .output(IssueSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIssueIssueIdStatus = os
  .route({
    method: 'POST',
    path: '/issue/{issueId}/{status}',
    tags: ['issue'],
    summary: "Update an issue's status",
    description:
      "Updates an issue's status to approved or declined. Also returns the issue in a JSON object.\n\nRequires the `MANAGE_ISSUES` permission or `ADMIN`.\n",
    successDescription: 'Issue status changed',
  })
  .input(
    z.object({
      issueId: z.string().meta({ examples: ['1'] }),
      status: z.enum(['open', 'resolved']),
    }),
  )
  .output(IssueSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
