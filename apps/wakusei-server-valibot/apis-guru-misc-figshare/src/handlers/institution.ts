import { os } from '@orpc/server'
import { ResponseMessageSchema } from '../components'

export const postInstitutionHrfeedUpload = os
  .route({
    method: 'POST',
    path: '/institution/hrfeed/upload',
    tags: ['institutions'],
    summary: 'Private Institution HRfeed Upload',
    description: 'More info in the <a href="#hr_feed">HR Feed section</a>',
  })
  .output(ResponseMessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
