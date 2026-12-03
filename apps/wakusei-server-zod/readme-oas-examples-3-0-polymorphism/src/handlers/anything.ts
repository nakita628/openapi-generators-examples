import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.intersection(
      z.object({ a: z.string().exactOptional(), b: z.string().exactOptional() }),
      z.object({ c: z.string().exactOptional(), d: z.string().exactOptional() }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnythingAnyOfObject = os
  .route({ method: 'POST', path: '/anything/any-of-object', summary: 'anyOf object' })
  .input(
    z.union([
      z.object({ a: z.string().exactOptional(), b: z.string().exactOptional() }),
      z.object({ c: z.string().exactOptional(), d: z.string().exactOptional() }),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnythingAnyOfPrimitive = os
  .route({ method: 'POST', path: '/anything/any-of-primitive', summary: 'anyOf primitive' })
  .input(z.union([z.string(), z.int()]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnythingOneOfObject = os
  .route({ method: 'POST', path: '/anything/one-of-object', summary: 'oneOf object' })
  .input(
    z.xor([
      z.object({ a: z.string().exactOptional(), b: z.string().exactOptional() }),
      z.object({ c: z.string().exactOptional(), d: z.string().exactOptional() }),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnythingOneOfPrimitive = os
  .route({ method: 'POST', path: '/anything/one-of-primitive', summary: 'oneOf primitive' })
  .input(z.xor([z.string(), z.int()]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnythingOneOfObjectRef = os
  .route({
    method: 'POST',
    path: '/anything/one-of-object-ref',
    summary: 'oneOf object with $ref pointers',
  })
  .input(z.xor([Object1Schema, Object2Schema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnythingNestedOneOfObjectRef = os
  .route({
    method: 'POST',
    path: '/anything/nested-one-of-object-ref',
    summary: 'nested oneOf object with $ref pointers',
  })
  .input(z.strictObject({ config: z.xor([Object1Schema, Object2Schema]).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnythingNestedOneOfRef = os
  .route({ method: 'POST', path: '/anything/nested-one-of-ref' })
  .input(z.strictObject({ config: z.xor([String1Schema, String2Schema]).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnythingNestedOneOfObjectWithNestedOneOf = os
  .route({ method: 'POST', path: '/anything/nested-one-of-object-with-nested-one-of' })
  .input(
    z.strictObject({
      config: z
        .xor([
          Object1Schema,
          Object2Schema,
          z.xor([
            z.intersection(CatSchema, z.object({ pet_type: z.literal('Cat') })),
            z.intersection(DogSchema, z.object({ pet_type: z.literal('Dog') })),
          ]),
        ])
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
