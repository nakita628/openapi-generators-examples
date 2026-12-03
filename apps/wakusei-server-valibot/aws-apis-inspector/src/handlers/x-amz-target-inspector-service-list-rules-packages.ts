import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListRulesPackagesResponseSchema } from '../components'

export const postXAmzTargetInspectorServiceListRulesPackages = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=InspectorService.ListRulesPackages',
    description: 'Lists all available Amazon Inspector rules packages.',
    successDescription: 'Success',
  })
  .input(v.object({ maxResults: v.optional(v.string()), nextToken: v.optional(v.string()) }))
  .output(ListRulesPackagesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
