import { os } from '@orpc/server'
import { type } from 'arktype'
import { JobIdSchema, RequestSchema, ResponseSchema } from '../components'

export const postVrp = os
  .route({
    method: 'POST',
    path: '/vrp',
    tags: ['Route Optimization API'],
    summary: 'POST route optimization problem',
    description:
      '\nTo get started with the Route Optimization API, please read the [introduction](#tag/Route-Optimization-API).\n\nTo solve a new vehicle routing problem, make a HTTP POST to this URL\n\n```\nhttps://graphhopper.com/api/1/vrp?key=<your_key>\n```\n\nIt returns the solution to this problem in the JSON response.\n\nPlease note that this URL is very well suited to solve minor problems.\nLarger vehicle routing problems, which take longer than 10 seconds to solve, cannot be solved.\nTo solve them, please use the [batch mode URL](#operation/asyncVRP) instead.\n',
    successDescription: 'A response containing the solution',
  })
  .input(RequestSchema)
  .output(ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVrpOptimize = os
  .route({
    method: 'POST',
    path: '/vrp/optimize',
    tags: ['Route Optimization API'],
    summary: 'POST route optimization problem (batch mode)',
    description:
      "\nTo solve a vehicle routing problem, perform the following steps:\n\n1.) Make a HTTP POST to this URL\n\n```\nhttps://graphhopper.com/api/1/vrp/optimize?key=<your_key>\n```\n\nIt returns a job id (job_id).\n\n2.) Take the job id and fetch the solution for the vehicle routing problem from this URL:\n\n```\nhttps://graphhopper.com/api/1/vrp/solution/<job_id>?key=<your_key>\n```\n\nWe recommend to query the solution every 500ms until it returns 'status=finished'.\n\n**Note**: Since the workflow is a bit more cumbersome and since you lose some time in fetching the solution, you should always prefer\nthe [synchronous endpoint](#operation/solveVRP). You should use the batch mode only for long running problems.\n",
    successDescription:
      'A jobId you can use to retrieve your solution from the server - see solution endpoint.',
  })
  .input(RequestSchema)
  .output(JobIdSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVrpSolutionJobId = os
  .route({
    method: 'GET',
    path: '/vrp/solution/{jobId}',
    tags: ['Route Optimization API'],
    summary: 'GET the solution (batch mode)',
    description:
      '\nTake the job id and fetch the solution for the vehicle routing problem from this URL:\n\n```\nhttps://graphhopper.com/api/1/vrp/solution/<job_id>?key=<your_key>\n```\n\nYou get the job id by sending a vehicle routing problem to the [batch mode URL](#operation/asyncVRP).\n',
    successDescription: 'A response containing the solution',
  })
  .input(type({ jobId: type('string') }))
  .output(ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
