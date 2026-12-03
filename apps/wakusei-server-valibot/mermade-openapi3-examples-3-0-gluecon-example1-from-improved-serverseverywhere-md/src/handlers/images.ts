import { os } from '@orpc/server'
import * as v from 'valibot'

export const getImagesFilename = os
  .route({ method: 'GET', path: '/images/{filename}', successDescription: 'Ok' })
  .input(v.object({ filename: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putImagesFilename = os
  .route({ method: 'PUT', path: '/images/{filename}', successDescription: 'Ok' })
  .input(v.object({ filename: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteImagesFilename = os
  .route({ method: 'DELETE', path: '/images/{filename}', successDescription: 'Ok' })
  .input(v.object({ filename: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
