import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  IndustrySchema,
  JobFeedResponseSchema,
  JobTypeSchema,
  MajorProjectSchema,
  RegionSchema,
} from './components'

export const contract = {
  getIndustries: oc
    .route({
      method: 'GET',
      path: '/Industries',
      tags: ['Job Feed'],
      summary: 'Industries',
      description:
        "The Industries endpoint returns all the Industries and related sub industries \ndefined in WorkBC's Job Board. The response includes the id and caption for \neach industry and each sub industry.\n",
      successDescription: 'An array of industries and sub industries',
    })
    .output(z.array(IndustrySchema)),
  getJobTypes: oc
    .route({
      method: 'GET',
      path: '/jobTypes',
      tags: ['Job Feed'],
      summary: 'Job Types',
      description:
        "The Job Types endpoint returns details of all of the\njob types defined in WorkBC's Job Board. The response includes the\nid and caption.\n",
      successDescription: 'An array of job types',
    })
    .output(z.array(JobTypeSchema)),
  postJobs: oc
    .route({
      method: 'POST',
      path: '/jobs',
      tags: ['Job Feed'],
      summary: 'Job Feed',
      description:
        'The job feed endpoint returns an array of job records that satisfy the supplied criteria.',
      successDescription: 'A set of job records.',
    })
    .input(
      z.object({
        city: z
          .enum(['Victoria', 'Vancouver'])
          .default('Victoria')
          .meta({
            description:
              'The name of a city within B.C. Only job postings located within the specified city will be included in the response. If not specified, the data is not filtered by city.',
          })
          .exactOptional(),
        jobTypes: z
          .union([z.tuple([z.literal(1)]), z.tuple([z.literal(2)])])
          .meta({
            description:
              'ID values for types of job to filter on. Only job postings matching all specified values will be included in the response. If not specified, the data is not filtered by job type.',
          })
          .exactOptional(),
        lastRequestDate: z
          .literal('2018-08-29T00:00:00.000Z')
          .meta({
            description:
              'The date of the last request. Only job postings changed or deleted after this time will be included in the response. Default is _today_ - 10 days.',
          })
          .exactOptional(),
        majorProjects: z
          .boolean()
          .default(true)
          .meta({
            description:
              'When true, only include job postings that have a Major Project associated with them. When false, only include job postings that do not have a Major Project associated with them. If not specified, the data is not filtered by major project, unless the MajorProjectID parameter is used.',
          })
          .exactOptional(),
        region: z
          .union([z.literal(1), z.literal(2)])
          .default(1)
          .meta({
            description:
              'The unique id of a region within B.C. Only job postings located within the specified region will be included in the response. If not specified, the data is not filtered by region',
          })
          .exactOptional(),
      }),
    )
    .output(JobFeedResponseSchema),
  getMajorProjects: oc
    .route({
      method: 'GET',
      path: '/majorProjects',
      tags: ['Job Feed'],
      summary: 'Major Projects',
      description:
        "The Major Projects endpoint returns details of all of the\nmajor projects defined in WorkBC's Job Board. The response includes the\nid and caption.\n",
      successDescription: 'An array of major projects',
    })
    .output(z.array(MajorProjectSchema)),
  getRegions: oc
    .route({
      method: 'GET',
      path: '/regions',
      tags: ['Job Feed'],
      summary: 'Regions',
      description:
        "The Regions endpoint returns details of all of the\nregions defined in WorkBC's Job Board. The response includes the\nid and caption.\n",
      successDescription: 'An array of regions',
    })
    .output(z.array(RegionSchema)),
}
