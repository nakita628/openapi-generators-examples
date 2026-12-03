import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListRulesPackagesResponseSchema } from '../components'

export const postXAmzTargetInspectorServiceListRulesPackages = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=InspectorService.ListRulesPackages',
    description: 'Lists all available Amazon Inspector rules packages.',
    successDescription: 'Success',
  })
  .input(type({ 'maxResults?': type('string'), 'nextToken?': type('string') }))
  .output(ListRulesPackagesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
