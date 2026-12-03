import { os } from '@orpc/server'

export const getStyleCustomCss = os
  .route({
    method: 'GET',
    path: '/style/custom.css',
    tags: ['style'],
    summary: 'Get the custom CSS file',
    successDescription: 'File Content',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStyleCustomCss = os
  .route({
    method: 'POST',
    path: '/style/custom.css',
    tags: ['style'],
    summary: 'Upload the custom logo',
    description: '**Permission required:** edit_dashboard_settings',
    successStatus: 204,
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStyleLogoPng = os
  .route({
    method: 'GET',
    path: '/style/logo.png',
    tags: ['style'],
    summary: 'Get the custom logo',
    successDescription: 'File Content',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStyleLogoPng = os
  .route({
    method: 'POST',
    path: '/style/logo.png',
    tags: ['style'],
    summary: 'Upload the custom logo',
    description: '**Permission required:** edit_dashboard_settings',
    successStatus: 204,
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
