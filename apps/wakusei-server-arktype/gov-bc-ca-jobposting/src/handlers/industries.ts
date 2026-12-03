import { os } from '@orpc/server'
import { type } from 'arktype'
import { IndustrySchema } from '../components'

export const getIndustries = os
  .route({
    method: 'GET',
    path: '/Industries',
    tags: ['Job Feed'],
    summary: 'Industries',
    description:
      "The Industries endpoint returns all the Industries and related sub industries \ndefined in WorkBC's Job Board. The response includes the id and caption for \neach industry and each sub industry.\n",
    successDescription: 'An array of industries and sub industries',
  })
  .output(type(IndustrySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
