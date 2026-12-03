import { os } from '@orpc/server'
import * as v from 'valibot'
import { NodeSchema, ObjectSchema, PetSchema } from '../components'

export const getAnythingArrayOfPrimitives = os
  .route({ method: 'GET', path: '/anything/array-of-primitives', summary: 'Array of primitives' })
  .output(v.array(v.string()))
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
  .output(v.array(ObjectSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnythingPolymorphism = os
  .route({ method: 'GET', path: '/anything/polymorphism', summary: 'Polymorphism' })
  .output(v.union([v.string(), PetSchema, v.string()]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnythingRecursive = os
  .route({ method: 'GET', path: '/anything/recursive', summary: 'Recursive $ref lookup' })
  .output(v.array(NodeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnythingReturnsAsJsonButIsActuallyString = os
  .route({
    method: 'GET',
    path: '/anything/returns-as-json-but-is-actually-string',
    summary: 'Returns as JSON, but is actually a simple string',
    description:
      "This example is to ensure that we don't hard fail out on attempting to parse a non-JSON string as JSON, and instead fallback to the standard syntax highlighter.",
  })
  .output(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
