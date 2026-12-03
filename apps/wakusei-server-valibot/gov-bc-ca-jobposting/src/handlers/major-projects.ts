import { os } from '@orpc/server'
import * as v from 'valibot'
import { MajorProjectSchema } from '../components'

export const getMajorProjects = os
  .route({
    method: 'GET',
    path: '/majorProjects',
    tags: ['Job Feed'],
    summary: 'Major Projects',
    description:
      "The Major Projects endpoint returns details of all of the\nmajor projects defined in WorkBC's Job Board. The response includes the\nid and caption.\n",
    successDescription: 'An array of major projects',
  })
  .output(v.array(MajorProjectSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
