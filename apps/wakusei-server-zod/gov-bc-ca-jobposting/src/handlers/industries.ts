import { os } from '@orpc/server'
import * as z from 'zod'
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
  .output(z.array(IndustrySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
