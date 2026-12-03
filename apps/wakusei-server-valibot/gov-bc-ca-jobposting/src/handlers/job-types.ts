import { os } from '@orpc/server'
import * as v from 'valibot'
import { JobTypeSchema } from '../components'

export const getJobTypes = os
  .route({
    method: 'GET',
    path: '/jobTypes',
    tags: ['Job Feed'],
    summary: 'Job Types',
    description:
      "The Job Types endpoint returns details of all of the\njob types defined in WorkBC's Job Board. The response includes the\nid and caption.\n",
    successDescription: 'An array of job types',
  })
  .output(v.array(JobTypeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
