import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      DashboardNames: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(DashboardNameSchema),
      ),
      Action: z.literal('DeleteDashboards'),
      Version: z.literal('2010-08-01'),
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
  .input(z.object({ Action: z.literal('DeleteDashboards'), Version: z.literal('2010-08-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
