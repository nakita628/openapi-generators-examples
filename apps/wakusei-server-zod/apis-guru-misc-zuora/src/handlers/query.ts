import { os } from '@orpc/server'
import * as z from 'zod'

export const getQueryJobs = os
  .route({
    method: 'GET',
    path: '/query/jobs',
    tags: ['Data Queries'],
    summary: 'List data query jobs',
    description:
      'Returns a list of [data query](https://knowledgecenter.zuora.com/DC_Developers/BA_Data_Query) jobs that have been created in your Zuora tenant. You can filter the list by status.\n\nIf you are an administrator, you can retrieve all the query jobs in your tenant. Otherwise, you can only retrieve your own query jobs.\n',
  })
  .input(
    z.object({
      queryStatus: z
        .enum(['accepted', 'in_progress', 'completed', 'failed', 'cancelled'])
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(100),
        )
        .default(20)
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQueryJobs = os
  .route({
    method: 'POST',
    path: '/query/jobs',
    tags: ['Data Queries'],
    summary: 'Submit a data query',
    description:
      'Submits a [data query](https://knowledgecenter.zuora.com/DC_Developers/BA_Data_Query) to be performed by Zuora and creates a query job. You can use [Retrieve a data query job](#operation/GET_DataQueryJob) to track the status of the query job and obtain the URL of the query results.\n',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQueryJobsJobId = os
  .route({
    method: 'GET',
    path: '/query/jobs/{job-id}',
    tags: ['Data Queries'],
    summary: 'Retrieve a data query job',
    description:
      'Retrieves a [data query](https://knowledgecenter.zuora.com/DC_Developers/BA_Data_Query) job. You can use this operation to track the status of the query job and obtain the URL of the query results.\n\nIf you are an administrator, you can retrieve every query job in your tenant. \n\nIf you are a non-admin user and try to retrieve a query job that you are not the owner of, you will get a 403 response indicating that you are forbidden from viewing this job. As a non-admin user, you can only retrieve your own query job.\n',
  })
  .input(z.object({ 'job-id': z.uuid().length(36) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteQueryJobsJobId = os
  .route({
    method: 'DELETE',
    path: '/query/jobs/{job-id}',
    tags: ['Data Queries'],
    summary: 'Cancel a data query job',
    description:
      'Cancels a [data query](https://knowledgecenter.zuora.com/DC_Developers/BA_Data_Query) job, which prevents Zuora from performing the query. This operation is only applicable if the status of the query job is `accepted` or `in_progress`.\n',
  })
  .input(z.object({ 'job-id': z.uuid().length(64) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
