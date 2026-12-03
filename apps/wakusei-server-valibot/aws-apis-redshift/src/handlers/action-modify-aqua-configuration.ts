import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionModifyAquaConfiguration = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyAquaConfiguration',
    description:
      'This operation is retired. Calling this operation does not change AQUA configuration. Amazon Redshift automatically determines whether to use AQUA (Advanced Query Accelerator). ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ClusterIdentifier: v.pipe(v.string(), v.maxCodePoints(2147483647)),
      AquaConfigurationStatus: v.optional(v.picklist(['enabled', 'disabled', 'auto'])),
      Action: v.literal('ModifyAquaConfiguration'),
      Version: v.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyAquaConfiguration = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyAquaConfiguration',
    description:
      'This operation is retired. Calling this operation does not change AQUA configuration. Amazon Redshift automatically determines whether to use AQUA (Advanced Query Accelerator). ',
    successDescription: 'Success',
  })
  .input(
    v.object({ Action: v.literal('ModifyAquaConfiguration'), Version: v.literal('2012-12-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
