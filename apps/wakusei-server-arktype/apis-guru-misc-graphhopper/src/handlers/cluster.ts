import { os } from '@orpc/server'
import { type } from 'arktype'
import { ClusterRequestSchema, ClusterResponseSchema, JobIdSchema } from '../components'

export const postCluster = os
  .route({
    method: 'POST',
    path: '/cluster',
    tags: ['Cluster API'],
    summary: 'POST Cluster Endpoint',
    description:
      '\nThe Cluster endpoint is used with a POST request towards\n`https://graphhopper.com/api/1/cluster?key=<your_key>`. The solution will be provided in the JSON response.\nPlease note that for problems that take longer than 10 seconds a bad request error is returned.\nIn this case please use the asynchronous [Batch Cluster Endpoint](#operation/asyncClusteringProblem) instead.\n',
    successDescription: 'A response containing the solution',
  })
  .input(ClusterRequestSchema)
  .output(ClusterResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postClusterCalculate = os
  .route({
    method: 'POST',
    path: '/cluster/calculate',
    tags: ['Cluster API'],
    summary: 'Batch Cluster Endpoint',
    description:
      '\nPrefer the [synchronous endpoint](#operation/solveClusteringProblem) and use this Batch Cluster endpoint for\nlong running problems only. The work flow is asynchronous:\n\n- send a POST request towards `https://graphhopper.com/api/1/cluster/calculate?key=<your_key>` and fetch the job_id.\n- poll the solution every 500ms until it gives `status=finished`. Do this with a GET request\n  towards `https://graphhopper.com/api/1/cluster/solution/<job_id>?key=<your_key>`.\n',
    successDescription:
      'A jobId you can use to retrieve your solution from the server - see solution endpoint.',
  })
  .input(ClusterRequestSchema)
  .output(JobIdSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClusterSolutionJobId = os
  .route({
    method: 'GET',
    path: '/cluster/solution/{jobId}',
    tags: ['Cluster API'],
    summary: 'GET Batch Solution Endpoint',
    description:
      'This endpoint returns the solution of the clustering problems submitted to the [Batch Cluster endpoint](#operation/asyncClusteringProblem).\nYou can fetch it with the job_id, you have been sent.\n',
    successDescription: 'A response containing the solution',
  })
  .input(type({ jobId: type('string') }))
  .output(ClusterResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
