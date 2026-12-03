import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
    .output(v.array(IndustrySchema)),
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
    .output(v.array(JobTypeSchema)),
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
      v.object({
        city: v.pipe(
          v.optional(v.picklist(['Victoria', 'Vancouver']), 'Victoria'),
          v.description(
            'The name of a city within B.C. Only job postings located within the specified city will be included in the response. If not specified, the data is not filtered by city.',
          ),
        ),
        jobTypes: v.optional(
          v.pipe(
            v.union([
              v.custom<[1]>(
                (input) => Array.isArray(input) && input.length === 1 && input[0] === 1,
              ),
              v.custom<[2]>(
                (input) => Array.isArray(input) && input.length === 1 && input[0] === 2,
              ),
            ]),
            v.description(
              'ID values for types of job to filter on. Only job postings matching all specified values will be included in the response. If not specified, the data is not filtered by job type.',
            ),
          ),
        ),
        lastRequestDate: v.optional(
          v.pipe(
            v.literal('2018-08-29T00:00:00.000Z'),
            v.description(
              'The date of the last request. Only job postings changed or deleted after this time will be included in the response. Default is _today_ - 10 days.',
            ),
          ),
        ),
        majorProjects: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'When true, only include job postings that have a Major Project associated with them. When false, only include job postings that do not have a Major Project associated with them. If not specified, the data is not filtered by major project, unless the MajorProjectID parameter is used.',
          ),
        ),
        region: v.pipe(
          v.optional(v.union([v.literal(1), v.literal(2)]), 1),
          v.description(
            'The unique id of a region within B.C. Only job postings located within the specified region will be included in the response. If not specified, the data is not filtered by region',
          ),
        ),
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
    .output(v.array(MajorProjectSchema)),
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
    .output(v.array(RegionSchema)),
}
