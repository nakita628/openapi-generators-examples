import { oc } from '@orpc/contract'
import * as v from 'valibot'

export const contract = {
  getPassportsId: oc
    .route({ method: 'GET', path: '/passports/{id}', successDescription: 'Ok' })
    .input(v.object({ id: v.string() })),
  postPassportsId: oc
    .route({ method: 'POST', path: '/passports/{id}', successDescription: 'Ok' })
    .input(v.object({ id: v.string() })),
  getImagesFilename: oc
    .route({ method: 'GET', path: '/images/{filename}', successDescription: 'Ok' })
    .input(v.object({ filename: v.string() })),
  putImagesFilename: oc
    .route({ method: 'PUT', path: '/images/{filename}', successDescription: 'Ok' })
    .input(v.object({ filename: v.string() })),
  deleteImagesFilename: oc
    .route({ method: 'DELETE', path: '/images/{filename}', successDescription: 'Ok' })
    .input(v.object({ filename: v.string() })),
}
