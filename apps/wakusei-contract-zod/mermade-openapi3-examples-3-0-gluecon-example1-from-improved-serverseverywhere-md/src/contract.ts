import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getPassportsId: oc
    .route({ method: 'GET', path: '/passports/{id}', successDescription: 'Ok' })
    .input(z.object({ id: z.string() })),
  postPassportsId: oc
    .route({ method: 'POST', path: '/passports/{id}', successDescription: 'Ok' })
    .input(z.object({ id: z.string() })),
  getImagesFilename: oc
    .route({ method: 'GET', path: '/images/{filename}', successDescription: 'Ok' })
    .input(z.object({ filename: z.string() })),
  putImagesFilename: oc
    .route({ method: 'PUT', path: '/images/{filename}', successDescription: 'Ok' })
    .input(z.object({ filename: z.string() })),
  deleteImagesFilename: oc
    .route({ method: 'DELETE', path: '/images/{filename}', successDescription: 'Ok' })
    .input(z.object({ filename: z.string() })),
}
