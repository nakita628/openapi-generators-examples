import { os } from '@orpc/server'
import {
  IssuesGetRequestSchema,
  IssuesGetResponseSchema,
  IssuesSearchRequestSchema,
  IssuesSearchResponseSchema,
  IssuesSubscribeRequestSchema,
  IssuesSubscribeResponseSchema,
} from '../components'

export const postIssuesSearch = os
  .route({
    method: 'POST',
    path: '/issues/search',
    tags: ['plaid'],
    summary: 'Search for an Issue',
    description:
      'Search for an issue associated with one of the following identifiers:  `item_id`, `link_session_id` or Link session `request_id`. This endpoint returns a list containing at most one issue. If no issues are associated with the provided identifier, `issues` is omitted. At least one of the identifiers must be provided to perform the search.',
  })
  .input(IssuesSearchRequestSchema)
  .output(IssuesSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIssuesGet = os
  .route({
    method: 'POST',
    path: '/issues/get',
    tags: ['plaid'],
    summary: 'Get an Issue',
    description:
      'Retrieve detailed information about a specific `Issue`. This endpoint returns a single `Issue` object.',
  })
  .input(IssuesGetRequestSchema)
  .output(IssuesGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIssuesSubscribe = os
  .route({
    method: 'POST',
    path: '/issues/subscribe',
    tags: ['plaid'],
    summary: 'Subscribe to an Issue',
    description:
      'Allows a user to subscribe to updates on a specific `Issue` using a POST method. Subscribers will receive webhook notifications when the issue status changes, particularly when resolved.',
    successDescription: 'Subscription was successful',
  })
  .input(IssuesSubscribeRequestSchema)
  .output(IssuesSubscribeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
