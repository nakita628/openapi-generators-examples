import { os } from '@orpc/server'
import * as z from 'zod'
import { ArrayOfFlatObjectsSchema, FlatObjectSchema, ObjectOfEverythingSchema } from '../components'

export const postAnythingTopLevelArray = os
  .route({
    method: 'POST',
    path: '/anything/top-level-array',
    summary: 'Simple Array',
    description: 'This payload is an array containing a simple flat object.',
  })
  .input(ArrayOfFlatObjectsSchema)
  .output(ArrayOfFlatObjectsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAnythingTopLevelArray = os
  .route({
    method: 'PUT',
    path: '/anything/top-level-array',
    summary: 'Array of Everything',
    description:
      'This payload is an array containing a complex payload of arrays, objects, and primitives.',
  })
  .input(z.array(ObjectOfEverythingSchema))
  .output(z.array(ObjectOfEverythingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnythingTopLevelObjectSimple = os
  .route({
    method: 'POST',
    path: '/anything/top-level-object/simple',
    summary: 'Simple Object',
    description: 'This payload is an object comprised of simple flat objects.',
  })
  .input(
    z.object({
      nestedObject_1: FlatObjectSchema.exactOptional(),
      nestedObject_2: FlatObjectSchema.exactOptional(),
      nestedObject_3: FlatObjectSchema.exactOptional(),
    }),
  )
  .output(z.object({ nestedObject: FlatObjectSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
