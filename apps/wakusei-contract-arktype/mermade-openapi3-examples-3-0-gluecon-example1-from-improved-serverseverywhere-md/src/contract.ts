import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  getPassportsId: oc
    .route({ method: 'GET', path: '/passports/{id}', successDescription: 'Ok' })
    .input(type({ id: type('string') })),
  postPassportsId: oc
    .route({ method: 'POST', path: '/passports/{id}', successDescription: 'Ok' })
    .input(type({ id: type('string') })),
  getImagesFilename: oc
    .route({ method: 'GET', path: '/images/{filename}', successDescription: 'Ok' })
    .input(type({ filename: type('string') })),
  putImagesFilename: oc
    .route({ method: 'PUT', path: '/images/{filename}', successDescription: 'Ok' })
    .input(type({ filename: type('string') })),
  deleteImagesFilename: oc
    .route({ method: 'DELETE', path: '/images/{filename}', successDescription: 'Ok' })
    .input(type({ filename: type('string') })),
}
