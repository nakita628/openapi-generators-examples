import { oc } from '@orpc/contract'
import * as z from 'zod'
import { NodeSchema, ObjectSchema, PetSchema } from './components'

export const contract = {
  getAnythingArrayOfPrimitives: oc
    .route({ method: 'GET', path: '/anything/array-of-primitives', summary: 'Array of primitives' })
    .output(z.array(z.string())),
  getAnythingObject: oc
    .route({
      method: 'GET',
      path: '/anything/object',
      summary: 'Object (also demonstrates readonly/writeonly)',
    })
    .input(ObjectSchema)
    .output(ObjectSchema),
  getAnythingMarkdown: oc
    .route({
      method: 'GET',
      path: '/anything/markdown',
      summary: 'Markdown',
      successDescription: 'Test\n - Bullet one\n - Bullet two\n *italics*',
    })
    .output(ObjectSchema),
  getAnythingArrayOfObjects: oc
    .route({ method: 'GET', path: '/anything/array-of-objects', summary: 'Array of objects' })
    .output(z.array(ObjectSchema)),
  getAnythingPolymorphism: oc
    .route({ method: 'GET', path: '/anything/polymorphism', summary: 'Polymorphism' })
    .output(z.xor([z.string(), PetSchema, z.string()])),
  getAnythingRecursive: oc
    .route({ method: 'GET', path: '/anything/recursive', summary: 'Recursive $ref lookup' })
    .output(z.array(NodeSchema)),
  getAnythingReturnsAsJsonButIsActuallyString: oc
    .route({
      method: 'GET',
      path: '/anything/returns-as-json-but-is-actually-string',
      summary: 'Returns as JSON, but is actually a simple string',
      description:
        "This example is to ensure that we don't hard fail out on attempting to parse a non-JSON string as JSON, and instead fallback to the standard syntax highlighter.",
    })
    .output(z.uuid()),
  getMultipleResponsesObject: oc
    .route({ method: 'GET', path: '/multiple-responses/object', summary: 'Object' })
    .output(z.object({ hello: z.string().exactOptional(), there: z.string().exactOptional() })),
}
