import { os } from '@orpc/server'
import * as z from 'zod'
import { NodeSchema, ObjectSchema, PetSchema } from '../components'

export const getAnythingArrayOfPrimitives = os
  .route({ method: 'GET', path: '/anything/array-of-primitives', summary: 'Array of primitives' })
  .output(z.array(z.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnythingObject = os
  .route({
    method: 'GET',
    path: '/anything/object',
    summary: 'Object (also demonstrates readonly/writeonly)',
  })
  .input(ObjectSchema)
  .output(ObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnythingMarkdown = os
  .route({
    method: 'GET',
    path: '/anything/markdown',
    summary: 'Markdown',
    successDescription: 'Test\n - Bullet one\n - Bullet two\n *italics*',
  })
  .output(ObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnythingArrayOfObjects = os
  .route({ method: 'GET', path: '/anything/array-of-objects', summary: 'Array of objects' })
  .output(z.array(ObjectSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnythingPolymorphism = os
  .route({ method: 'GET', path: '/anything/polymorphism', summary: 'Polymorphism' })
  .output(z.xor([z.string(), PetSchema, z.string()]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnythingRecursive = os
  .route({ method: 'GET', path: '/anything/recursive', summary: 'Recursive $ref lookup' })
  .output(z.array(NodeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnythingReturnsAsJsonButIsActuallyString = os
  .route({
    method: 'GET',
    path: '/anything/returns-as-json-but-is-actually-string',
    summary: 'Returns as JSON, but is actually a simple string',
    description:
      "This example is to ensure that we don't hard fail out on attempting to parse a non-JSON string as JSON, and instead fallback to the standard syntax highlighter.",
  })
  .output(z.uuid())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
