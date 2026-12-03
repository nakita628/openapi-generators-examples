import { os } from '@orpc/server'
import { GetDomainsRequestSchema, GetDomainsResultSchema } from '../components'

export const postXAmzTargetLightsail20161128GetDomains = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.GetDomains',
    description: "Returns a list of all domains in the user's account.",
    successDescription: 'Success',
  })
  .input(GetDomainsRequestSchema)
  .output(GetDomainsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
