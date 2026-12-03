import { os } from '@orpc/server'
import { TerminateJobFlowsInputSchema } from '../components'

export const postXAmzTargetElasticMapReduceTerminateJobFlows = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ElasticMapReduce.TerminateJobFlows',
    description:
      '<p>TerminateJobFlows shuts a list of clusters (job flows) down. When a job flow is shut down, any step not yet completed is canceled and the EC2 instances on which the cluster is running are stopped. Any log files not already saved are uploaded to Amazon S3 if a LogUri was specified when the cluster was created.</p> <p>The maximum number of clusters allowed is 10. The call to <code>TerminateJobFlows</code> is asynchronous. Depending on the configuration of the cluster, it may take up to 1-5 minutes for the cluster to completely terminate and release allocated resources, such as Amazon EC2 instances.</p>',
    successDescription: 'Success',
  })
  .input(TerminateJobFlowsInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
