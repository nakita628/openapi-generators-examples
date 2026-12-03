import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AssetFaceCreateDtoSchema,
  AssetFaceResponseDtoSchema,
  PersonResponseDtoSchema,
} from '../components'

export const getFaces = os
  .route({
    method: 'GET',
    path: '/faces',
    tags: ['Faces'],
    summary: 'Retrieve faces for asset',
    description: 'Retrieve all faces belonging to an asset.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  )
  .output(v.array(AssetFaceResponseDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFaces = os
  .route({
    method: 'POST',
    path: '/faces',
    tags: ['Faces'],
    summary: 'Create a face',
    description:
      'Create a new face that has not been discovered by facial recognition. The content of the bounding box is considered a face.',
    successStatus: 201,
  })
  .input(AssetFaceCreateDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putFacesId = os
  .route({
    method: 'PUT',
    path: '/faces/{id}',
    tags: ['Faces'],
    summary: 'Re-assign a face to another person',
    description:
      'Re-assign the face provided in the body to the person identified by the id in the path parameter.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  )
  .output(PersonResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFacesId = os
  .route({
    method: 'DELETE',
    path: '/faces/{id}',
    tags: ['Faces'],
    summary: 'Delete a face',
    description: 'Delete a face identified by the id. Optionally can be force deleted.',
    successStatus: 204,
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
      force: v.pipe(v.boolean(), v.description('Force delete even if person has other faces')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
