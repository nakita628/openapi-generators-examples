import { os } from '@orpc/server'
import {
  DashboardUserGetRequestSchema,
  DashboardUserGetResponseSchema,
  DashboardUserListRequestSchema,
  DashboardUserListResponseSchema,
} from '../components'

export const postDashboardUserGet = os
  .route({
    method: 'POST',
    path: '/dashboard_user/get',
    tags: ['plaid'],
    summary: 'Retrieve a Dashboard user',
    description:
      'The `/dashboard_user/get` endpoint provides details (such as email address) about a specific Dashboard user based on the `dashboard_user_id` field, which is returned in the `audit_trail` object of certain Monitor and Beacon endpoints. This can be used to identify the specific reviewer who performed a Dashboard action.',
  })
  .input(DashboardUserGetRequestSchema)
  .output(DashboardUserGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDashboardUserList = os
  .route({
    method: 'POST',
    path: '/dashboard_user/list',
    tags: ['plaid'],
    summary: 'List Dashboard users',
    description:
      'The `/dashboard_user/list` endpoint provides details (such as email address) about all Dashboard users associated with your account. This can be used to audit or track the list of reviewers for Monitor, Beacon, and Identity Verification products.',
  })
  .input(DashboardUserListRequestSchema)
  .output(DashboardUserListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
