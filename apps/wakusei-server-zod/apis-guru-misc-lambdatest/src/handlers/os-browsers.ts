import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ os: z.string().exactOptional() }))
  .output(OsBrowsersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
