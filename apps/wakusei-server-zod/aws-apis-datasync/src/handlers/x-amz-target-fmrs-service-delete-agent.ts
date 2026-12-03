import { os } from '@orpc/server'
import { DeleteAgentRequestSchema, DeleteAgentResponseSchema } from '../components'

export const postXAmzTargetFmrsServiceDeleteAgent = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=FmrsService.DeleteAgent',
    description:
      "Deletes an agent. To specify which agent to delete, use the Amazon Resource Name (ARN) of the agent in your request. The operation disassociates the agent from your Amazon Web Services account. However, it doesn't delete the agent virtual machine (VM) from your on-premises environment.",
    successDescription: 'Success',
  })
  .input(DeleteAgentRequestSchema)
  .output(DeleteAgentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
