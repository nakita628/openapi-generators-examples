import { os } from '@orpc/server'
import {
  ListVirtualInterfaceTestHistoryRequestSchema,
  ListVirtualInterfaceTestHistoryResponseSchema,
} from '../components'

export const postXAmzTargetOvertureServiceListVirtualInterfaceTestHistory = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OvertureService.ListVirtualInterfaceTestHistory',
    description: 'Lists the virtual interface failover test history.',
    successDescription: 'Success',
  })
  .input(ListVirtualInterfaceTestHistoryRequestSchema)
  .output(ListVirtualInterfaceTestHistoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
