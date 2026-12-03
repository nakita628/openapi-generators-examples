import { os } from '@orpc/server'
import * as z from 'zod'
import { ListRulesPackagesResponseSchema } from '../components'

export const postXAmzTargetInspectorServiceListRulesPackages = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=InspectorService.ListRulesPackages',
    description: 'Lists all available Amazon Inspector rules packages.',
    successDescription: 'Success',
  })
  .input(
    z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
  )
  .output(ListRulesPackagesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
