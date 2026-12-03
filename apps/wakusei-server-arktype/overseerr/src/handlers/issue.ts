import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'take?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
        ).or('null'),
      ),
      'skip?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
        ).or('null'),
      ),
      'sort?': type("'added' | 'modified'"),
      'filter?': type("'all' | 'open' | 'resolved'"),
      'requestedBy?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
        ).or('null'),
      ),
    }),
  )
  .output(type({ 'pageInfo?': PageInfoSchema, 'results?': type(IssueSchema).array() }))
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
  .input(type({ 'issueType?': 'number', 'message?': 'string', 'mediaId?': 'number' }))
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
    type({
      'total?': 'number',
      'video?': 'number',
      'audio?': 'number',
      'subtitles?': 'number',
      'others?': 'number',
      'open?': 'number',
      'closed?': 'number',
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
    type({
      issueId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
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
  .input(type({ issueId: type('string') }))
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
    type({
      issueId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      message: type('string'),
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
  .input(type({ issueId: type('string'), status: type("'open' | 'resolved'") }))
  .output(IssueSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
