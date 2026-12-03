import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListTestGridProjectsResultSchema } from '../components'

export const postXAmzTargetDeviceFarm20150623ListTestGridProjects = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.ListTestGridProjects',
    description: 'Gets a list of all Selenium testing projects in your account.',
    successDescription: 'Success',
  })
  .input(v.object({ maxResult: v.optional(v.string()), nextToken: v.optional(v.string()) }))
  .output(ListTestGridProjectsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
