import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      take: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
            ),
          ),
          v.metadata({ examples: [20] }),
        ),
      ),
      skip: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
            ),
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      sort: v.optional(v.optional(v.picklist(['added', 'modified']), 'added')),
      filter: v.optional(v.optional(v.picklist(['all', 'open', 'resolved']), 'open')),
      requestedBy: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
            ),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ pageInfo: PageInfoSchema, results: v.array(IssueSchema) })))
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
  .input(v.partial(v.object({ issueType: v.number(), message: v.string(), mediaId: v.number() })))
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
    v.partial(
      v.object({
        total: v.number(),
        video: v.number(),
        audio: v.number(),
        subtitles: v.number(),
        others: v.number(),
        open: v.number(),
        closed: v.number(),
      }),
    ),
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
    v.object({
      issueId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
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
  .input(v.object({ issueId: v.string() }))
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
    v.object({
      issueId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1] }),
      ),
      message: v.string(),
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
    v.object({
      issueId: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
      status: v.picklist(['open', 'resolved']),
    }),
  )
  .output(IssueSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
