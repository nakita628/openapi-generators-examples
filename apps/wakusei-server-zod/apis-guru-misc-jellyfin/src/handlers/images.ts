import { os } from '@orpc/server'
import * as z from 'zod'
import { ImageByNameInfoSchema } from '../components'

export const getImagesGeneral = os
  .route({
    method: 'GET',
    path: '/Images/General',
    tags: ['ImageByName'],
    summary: 'Get all general images.',
    successDescription: 'Retrieved list of images.',
  })
  .output(z.array(ImageByNameInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getImagesGeneralNameType = os
  .route({
    method: 'GET',
    path: '/Images/General/{name}/{type}',
    tags: ['ImageByName'],
    summary: 'Get General Image.',
    successDescription: 'Image stream retrieved.',
  })
  .input(
    z.object({
      name: z.string().meta({ description: 'The name of the image.' }),
      type: z.string().meta({ description: 'Image Type (primary, backdrop, logo, etc).' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getImagesMediaInfo = os
  .route({
    method: 'GET',
    path: '/Images/MediaInfo',
    tags: ['ImageByName'],
    summary: 'Get all media info images.',
    successDescription: 'Image list retrieved.',
  })
  .output(z.array(ImageByNameInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getImagesMediaInfoThemeName = os
  .route({
    method: 'GET',
    path: '/Images/MediaInfo/{theme}/{name}',
    tags: ['ImageByName'],
    summary: 'Get media info image.',
    successDescription: 'Image stream retrieved.',
  })
  .input(
    z.object({
      theme: z.string().meta({ description: 'The theme to get the image from.' }),
      name: z.string().meta({ description: 'The name of the image.' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getImagesRatings = os
  .route({
    method: 'GET',
    path: '/Images/Ratings',
    tags: ['ImageByName'],
    summary: 'Get all general images.',
    successDescription: 'Retrieved list of images.',
  })
  .output(z.array(ImageByNameInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getImagesRatingsThemeName = os
  .route({
    method: 'GET',
    path: '/Images/Ratings/{theme}/{name}',
    tags: ['ImageByName'],
    summary: 'Get rating image.',
    successDescription: 'Image stream retrieved.',
  })
  .input(
    z.object({
      theme: z.string().meta({ description: 'The theme to get the image from.' }),
      name: z.string().meta({ description: 'The name of the image.' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getImagesRemote = os
  .route({
    method: 'GET',
    path: '/Images/Remote',
    tags: ['RemoteImage'],
    summary: 'Gets a remote image.',
    successDescription: 'Remote image returned.',
  })
  .input(z.object({ imageUrl: z.url().meta({ description: 'The image url.' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
