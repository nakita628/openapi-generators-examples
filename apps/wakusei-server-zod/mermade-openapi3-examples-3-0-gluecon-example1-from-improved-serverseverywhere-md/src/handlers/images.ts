import { os } from '@orpc/server'
import * as z from 'zod'

export const getImagesFilename = os
  .route({ method: 'GET', path: '/images/{filename}', successDescription: 'Ok' })
  .input(z.object({ filename: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putImagesFilename = os
  .route({ method: 'PUT', path: '/images/{filename}', successDescription: 'Ok' })
  .input(z.object({ filename: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteImagesFilename = os
  .route({ method: 'DELETE', path: '/images/{filename}', successDescription: 'Ok' })
  .input(z.object({ filename: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
