import { os } from '@orpc/server'
import { type } from 'arktype'
import { DashboardNameSchema } from '../components'

export const getActionDeleteDashboards = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteDashboards',
    description:
      'Deletes all dashboards that you specify. You can specify up to 100 dashboards to delete. If there is an error during this call, no dashboards are deleted.',
    successDescription: 'Success',
  })
  .input(
    type({
      DashboardNames: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(DashboardNameSchema).array(),
      ),
      Action: type("'DeleteDashboards'"),
      Version: type("'2010-08-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteDashboards = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteDashboards',
    description:
      'Deletes all dashboards that you specify. You can specify up to 100 dashboards to delete. If there is an error during this call, no dashboards are deleted.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteDashboards'"), Version: type("'2010-08-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
