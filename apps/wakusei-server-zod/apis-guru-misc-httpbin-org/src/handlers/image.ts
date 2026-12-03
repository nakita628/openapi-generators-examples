import { os } from '@orpc/server'

export const getImage = os
  .route({
    method: 'GET',
    path: '/image',
    tags: ['Images'],
    summary: 'Returns a simple image of the type suggest by the Accept header.',
    successDescription: 'An image.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getImageJpeg = os
  .route({
    method: 'GET',
    path: '/image/jpeg',
    tags: ['Images'],
    summary: 'Returns a simple JPEG image.',
    successDescription: 'A JPEG image.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getImagePng = os
  .route({
    method: 'GET',
    path: '/image/png',
    tags: ['Images'],
    summary: 'Returns a simple PNG image.',
    successDescription: 'A PNG image.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getImageSvg = os
  .route({
    method: 'GET',
    path: '/image/svg',
    tags: ['Images'],
    summary: 'Returns a simple SVG image.',
    successDescription: 'An SVG image.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getImageWebp = os
  .route({
    method: 'GET',
    path: '/image/webp',
    tags: ['Images'],
    summary: 'Returns a simple WEBP image.',
    successDescription: 'A WEBP image.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
