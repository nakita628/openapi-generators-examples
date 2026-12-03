import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      queryStatus: v.optional(
        v.picklist(['accepted', 'in_progress', 'completed', 'failed', 'cancelled']),
      ),
      pageSize: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(100),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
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
    v.object({
      'job-id': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.codePoints(36),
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
    v.object({
      'job-id': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.codePoints(64),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
