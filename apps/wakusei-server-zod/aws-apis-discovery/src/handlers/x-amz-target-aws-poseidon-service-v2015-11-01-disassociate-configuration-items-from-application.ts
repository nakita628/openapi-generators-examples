import { os } from '@orpc/server'
import {
  DisassociateConfigurationItemsFromApplicationRequestSchema,
  DisassociateConfigurationItemsFromApplicationResponseSchema,
} from '../components'

export const postXAmzTargetAWSPoseidonServiceV20151101DisassociateConfigurationItemsFromApplication =
  os
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.DisassociateConfigurationItemsFromApplication',
      description: 'Disassociates one or more configuration items from an application.',
      successDescription: 'Success',
    })
    .input(DisassociateConfigurationItemsFromApplicationRequestSchema)
    .output(DisassociateConfigurationItemsFromApplicationResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })
