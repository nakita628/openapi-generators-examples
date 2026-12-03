import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type(ObjectOfEverythingSchema).array())
  .output(type(ObjectOfEverythingSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnythingTopLevelObjectSimple = os
  .route({
    method: 'POST',
    path: '/anything/top-level-object/simple',
    summary: 'Simple Object',
    description: 'This payload is an object comprised of simple flat objects.',
  })
  .input(
    type({
      'nestedObject_1?': FlatObjectSchema,
      'nestedObject_2?': FlatObjectSchema,
      'nestedObject_3?': FlatObjectSchema,
    }),
  )
  .output(type({ 'nestedObject?': FlatObjectSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
