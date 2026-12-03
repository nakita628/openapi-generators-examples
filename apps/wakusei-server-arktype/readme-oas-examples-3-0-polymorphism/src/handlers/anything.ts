import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CatSchema,
  DogSchema,
  Object1Schema,
  Object2Schema,
  String1Schema,
  String2Schema,
} from '../components'

export const postAnythingAllOfObject = os
  .route({ method: 'POST', path: '/anything/all-of-object', summary: 'allOf with listed objects' })
  .input(
    type(type({ 'a?': 'string', 'b?': 'string' })).and(type({ 'c?': 'string', 'd?': 'string' })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnythingAnyOfObject = os
  .route({ method: 'POST', path: '/anything/any-of-object', summary: 'anyOf object' })
  .input(
    type(type({ 'a?': 'string', 'b?': 'string' })).or(type({ 'c?': 'string', 'd?': 'string' })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnythingAnyOfPrimitive = os
  .route({ method: 'POST', path: '/anything/any-of-primitive', summary: 'anyOf primitive' })
  .input(type('string | number.integer'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnythingOneOfObject = os
  .route({ method: 'POST', path: '/anything/one-of-object', summary: 'oneOf object' })
  .input(
    type(type({ 'a?': 'string', 'b?': 'string' })).or(type({ 'c?': 'string', 'd?': 'string' })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnythingOneOfPrimitive = os
  .route({ method: 'POST', path: '/anything/one-of-primitive', summary: 'oneOf primitive' })
  .input(type('string | number.integer'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnythingOneOfObjectRef = os
  .route({
    method: 'POST',
    path: '/anything/one-of-object-ref',
    summary: 'oneOf object with $ref pointers',
  })
  .input(type(Object1Schema).or(Object2Schema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnythingNestedOneOfObjectRef = os
  .route({
    method: 'POST',
    path: '/anything/nested-one-of-object-ref',
    summary: 'nested oneOf object with $ref pointers',
  })
  .input(type({ 'config?': type(Object1Schema).or(Object2Schema), '+': 'reject' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnythingNestedOneOfRef = os
  .route({ method: 'POST', path: '/anything/nested-one-of-ref' })
  .input(type({ 'config?': type(String1Schema).or(String2Schema), '+': 'reject' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnythingNestedOneOfObjectWithNestedOneOf = os
  .route({ method: 'POST', path: '/anything/nested-one-of-object-with-nested-one-of' })
  .input(
    type({
      'config?': type(type(Object1Schema).or(Object2Schema)).or(
        type(type(CatSchema).and({ pet_type: "'Cat'" })).or(
          type(DogSchema).and({ pet_type: "'Dog'" }),
        ),
      ),
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
