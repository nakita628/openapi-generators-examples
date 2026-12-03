import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionModifyAquaConfiguration = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyAquaConfiguration',
    description:
      'This operation is retired. Calling this operation does not change AQUA configuration. Amazon Redshift automatically determines whether to use AQUA (Advanced Query Accelerator). ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ClusterIdentifier: z.string().max(2147483647),
      AquaConfigurationStatus: z.enum(['enabled', 'disabled', 'auto']).exactOptional(),
      Action: z.literal('ModifyAquaConfiguration'),
      Version: z.literal('2012-12-01'),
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
    z.object({ Action: z.literal('ModifyAquaConfiguration'), Version: z.literal('2012-12-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
