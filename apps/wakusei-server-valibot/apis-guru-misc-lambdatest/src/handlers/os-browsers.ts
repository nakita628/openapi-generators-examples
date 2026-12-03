import { os } from '@orpc/server'
import * as v from 'valibot'
import { OsBrowsersSchema } from '../components'

export const getOsBrowsers = os
  .route({
    method: 'GET',
    path: '/os-browsers',
    tags: ['Get OS-Browsers'],
    summary: 'Fetch all available os-browser combinations.',
    description: 'Fetch all os browsers combinations available on lambdatest platform.',
    successDescription: 'successful operation',
  })
  .input(v.object({ os: v.optional(v.string()) }))
  .output(OsBrowsersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
