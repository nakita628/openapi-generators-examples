import { os } from '@orpc/server'
import { GetOperationsRequestSchema, GetOperationsResultSchema } from '../components'

export const postXAmzTargetLightsail20161128GetOperations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.GetOperations',
    description:
      '<p>Returns information about all operations.</p> <p>Results are returned from oldest to newest, up to a maximum of 200. Results can be paged by making each subsequent call to <code>GetOperations</code> use the maximum (last) <code>statusChangedAt</code> value from the previous request.</p>',
    successDescription: 'Success',
  })
  .input(GetOperationsRequestSchema)
  .output(GetOperationsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
