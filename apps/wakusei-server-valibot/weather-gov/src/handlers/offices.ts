import { os } from '@orpc/server'
import * as v from 'valibot'
import { NWSOfficeIdSchema } from '../components'

export const getOfficesOfficeId = os
  .route({
    method: 'GET',
    path: '/offices/{officeId}',
    description: 'Returns metadata about a NWS forecast office',
    successDescription: 'success',
  })
  .input(v.object({ officeId: NWSOfficeIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOfficesOfficeIdBriefing = os
  .route({
    method: 'GET',
    path: '/offices/{officeId}/briefing',
    description: 'Returns active briefing for an NWS office',
    successDescription: 'success',
  })
  .input(v.object({ officeId: NWSOfficeIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOfficesOfficeIdBriefingDownloadLatest = os
  .route({
    method: 'GET',
    path: '/offices/{officeId}/briefing/download/latest',
    description: 'Returns the latest briefing for an office',
  })
  .input(v.object({ officeId: NWSOfficeIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOfficesOfficeIdBriefingDownloadBriefingId = os
  .route({
    method: 'GET',
    path: '/offices/{officeId}/briefing/download/{briefingId}',
    description: 'Returns a briefing for an office',
    successDescription: 'success',
  })
  .input(v.object({ officeId: NWSOfficeIdSchema, briefingId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOfficesOfficeIdHeadlinesHeadlineId = os
  .route({
    method: 'GET',
    path: '/offices/{officeId}/headlines/{headlineId}',
    description: 'Returns a specific news headline for a given NWS office',
    successDescription: 'success',
  })
  .input(v.object({ officeId: NWSOfficeIdSchema, headlineId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOfficesOfficeIdHeadlines = os
  .route({
    method: 'GET',
    path: '/offices/{officeId}/headlines',
    description: 'Returns a list of news headlines for a given NWS office',
    successDescription: 'success',
  })
  .input(v.object({ officeId: NWSOfficeIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOfficesOfficeIdWeatherstories = os
  .route({
    method: 'GET',
    path: '/offices/{officeId}/weatherstories',
    description: 'Returns active weather stories for an NWS office',
    successDescription: 'success',
  })
  .input(v.object({ officeId: NWSOfficeIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOfficesOfficeIdWeatherstoriesDownloadImageId = os
  .route({
    method: 'GET',
    path: '/offices/{officeId}/weatherstories/download/{imageId}',
    description: 'Returns the image for a weather story',
    successDescription: 'success',
  })
  .input(v.object({ officeId: NWSOfficeIdSchema, imageId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
