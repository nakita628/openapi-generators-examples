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
    summary: 'Retrieve a dashboard user',
    description: 'Retrieve information about a dashboard user.',
  })
  .input(DashboardUserGetRequestSchema)
  .output(DashboardUserGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDashboardUserList = os
  .route({
    method: 'POST',
    path: '/dashboard_user/list',
    tags: ['plaid'],
    summary: 'List dashboard users',
    description: 'List all dashboard users associated with your account.',
  })
  .input(DashboardUserListRequestSchema)
  .output(DashboardUserListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
