import { os } from '@orpc/server'
import { IblSchema } from '../components'

export const getStatus = os
  .route({
    method: 'GET',
    path: '/status',
    tags: ['Metadata'],
    summary: 'Get status',
    description:
      'Get the current iPlayer business layer status. This tells the caller the status of the iPlayer data, but not necessarily the overall status of the website. In the future it might include the status of the dependent data services within the BBC.',
    successDescription: 'Default response',
  })
  .output(IblSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
