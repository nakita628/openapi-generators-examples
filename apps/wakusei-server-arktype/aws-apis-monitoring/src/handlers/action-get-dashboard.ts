import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionGetDashboard = os
  .route({
    method: 'GET',
    path: '/#Action=GetDashboard',
    description:
      '<p>Displays the details of the dashboard that you specify.</p> <p>To copy an existing dashboard, use <code>GetDashboard</code>, and then use the data returned within <code>DashboardBody</code> as the template for the new dashboard when you call <code>PutDashboard</code> to create the copy.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      DashboardName: type('string'),
      Action: type("'GetDashboard'"),
      Version: type("'2010-08-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionGetDashboard = os
  .route({
    method: 'POST',
    path: '/#Action=GetDashboard',
    description:
      '<p>Displays the details of the dashboard that you specify.</p> <p>To copy an existing dashboard, use <code>GetDashboard</code>, and then use the data returned within <code>DashboardBody</code> as the template for the new dashboard when you call <code>PutDashboard</code> to create the copy.</p>',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'GetDashboard'"), Version: type("'2010-08-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
