import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      'queryStatus?': type("'accepted' | 'in_progress' | 'completed' | 'failed' | 'cancelled'"),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 100'),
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
  .input(
    type({
      'job-id': type('string.uuid').narrow(
        (data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'),
      ),
    }),
  )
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
  .input(
    type({
      'job-id': type('string.uuid').narrow(
        (data, ctx) => [...data].length === 64 || ctx.mustBe('exactly 64 characters'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
