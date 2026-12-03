import { os } from '@orpc/server'

export const getLicense = os
  .route({
    method: 'GET',
    path: '/license',
    tags: ['License'],
    summary: 'Returns license content.',
    description: 'Returns license content.',
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLicenseRefresh = os
  .route({
    method: 'POST',
    path: '/license/refresh',
    tags: ['License'],
    summary: 'Refreshes license content.',
    description:
      'Refreshes license content. This method returns OK immediately and license is refreshed asynchronously. It takes a while (usually a few seconds) for the license to be actually refreshed.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
