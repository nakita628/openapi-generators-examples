import { os } from '@orpc/server'
import { GetDomainRequestSchema, GetDomainResultSchema } from '../components'

export const postXAmzTargetLightsail20161128GetDomain = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.GetDomain',
    description: 'Returns information about a specific domain recordset.',
    successDescription: 'Success',
  })
  .input(GetDomainRequestSchema)
  .output(GetDomainResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
