import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ScreenshotPayloadSchema,
  ScreenshotTestResponseSchema,
  StartScreenshotSuccessSchema,
  ZippedScreenshotsSuccessSchema,
} from '../components'

export const post = os
  .route({
    method: 'POST',
    path: '/',
    tags: ['Start Screenshot Test'],
    summary: 'Start Screenshot Test',
    description: 'Start Screenshot Test',
    successDescription: 'successful operation',
  })
  .input(ScreenshotPayloadSchema)
  .output(StartScreenshotSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTestId = os
  .route({
    method: 'GET',
    path: '/{test_id}',
    tags: ['Get Screenshots'],
    summary: 'Fetch specified screenshot details',
    description: 'To fetch specified screenshot details',
    successDescription: 'successful operation',
  })
  .input(type({ test_id: type('string') }))
  .output(ScreenshotTestResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTestIdZip = os
  .route({
    method: 'GET',
    path: '/{test_id}/zip',
    tags: ['Get Zipped Screenshots'],
    summary: 'Fetch Zipped Screenshots',
    description: 'Fetch Zipped Screenshots',
    successDescription: 'successful operation',
  })
  .input(type({ test_id: type('string') }))
  .output(ZippedScreenshotsSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
