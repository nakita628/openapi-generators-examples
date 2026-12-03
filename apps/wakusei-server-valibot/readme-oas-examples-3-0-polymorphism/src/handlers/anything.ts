import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.intersect([
      v.partial(v.object({ a: v.string(), b: v.string() })),
      v.partial(v.object({ c: v.string(), d: v.string() })),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnythingAnyOfObject = os
  .route({ method: 'POST', path: '/anything/any-of-object', summary: 'anyOf object' })
  .input(
    v.union([
      v.partial(v.object({ a: v.string(), b: v.string() })),
      v.partial(v.object({ c: v.string(), d: v.string() })),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnythingAnyOfPrimitive = os
  .route({ method: 'POST', path: '/anything/any-of-primitive', summary: 'anyOf primitive' })
  .input(v.union([v.string(), v.pipe(v.number(), v.integer())]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnythingOneOfObject = os
  .route({ method: 'POST', path: '/anything/one-of-object', summary: 'oneOf object' })
  .input(
    v.union([
      v.partial(v.object({ a: v.string(), b: v.string() })),
      v.partial(v.object({ c: v.string(), d: v.string() })),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnythingOneOfPrimitive = os
  .route({ method: 'POST', path: '/anything/one-of-primitive', summary: 'oneOf primitive' })
  .input(v.union([v.string(), v.pipe(v.number(), v.integer())]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnythingOneOfObjectRef = os
  .route({
    method: 'POST',
    path: '/anything/one-of-object-ref',
    summary: 'oneOf object with $ref pointers',
  })
  .input(v.union([Object1Schema, Object2Schema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnythingNestedOneOfObjectRef = os
  .route({
    method: 'POST',
    path: '/anything/nested-one-of-object-ref',
    summary: 'nested oneOf object with $ref pointers',
  })
  .input(v.partial(v.strictObject({ config: v.union([Object1Schema, Object2Schema]) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnythingNestedOneOfRef = os
  .route({ method: 'POST', path: '/anything/nested-one-of-ref' })
  .input(v.partial(v.strictObject({ config: v.union([String1Schema, String2Schema]) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnythingNestedOneOfObjectWithNestedOneOf = os
  .route({ method: 'POST', path: '/anything/nested-one-of-object-with-nested-one-of' })
  .input(
    v.partial(
      v.strictObject({
        config: v.union([
          Object1Schema,
          Object2Schema,
          v.union([
            v.intersect([CatSchema, v.object({ pet_type: v.literal('Cat') })]),
            v.intersect([DogSchema, v.object({ pet_type: v.literal('Dog') })]),
          ]),
        ]),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
