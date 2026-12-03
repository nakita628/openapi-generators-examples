import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      DashboardNames: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(DashboardNameSchema),
      ),
      Action: v.literal('DeleteDashboards'),
      Version: v.literal('2010-08-01'),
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
  .input(v.object({ Action: v.literal('DeleteDashboards'), Version: v.literal('2010-08-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
