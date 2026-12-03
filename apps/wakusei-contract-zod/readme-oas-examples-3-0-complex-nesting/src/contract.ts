import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  ArrayOfFlatObjectsSchema,
  FlatObjectSchema,
  MultischemaOfEverythingSchema,
  ObjectOfEverythingSchema,
} from './components'

export const contract = {
  postAnythingTopLevelArray: oc
    .route({
      method: 'POST',
      path: '/anything/top-level-array',
      summary: 'Simple Array',
      description: 'This payload is an array containing a simple flat object.',
    })
    .input(ArrayOfFlatObjectsSchema)
    .output(ArrayOfFlatObjectsSchema),
  putAnythingTopLevelArray: oc
    .route({
      method: 'PUT',
      path: '/anything/top-level-array',
      summary: 'Array of Everything',
      description:
        'This payload is an array containing a complex payload of arrays, objects, and primitives.',
    })
    .input(z.array(ObjectOfEverythingSchema))
    .output(z.array(ObjectOfEverythingSchema)),
  postAnythingTopLevelObjectSimple: oc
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
    .output(z.object({ nestedObject: FlatObjectSchema.exactOptional() })),
  postTopLevelObjectOfEverything: oc
    .route({
      method: 'POST',
      path: '/top-level-object/of-everything',
      summary: 'Object of Everything',
    })
    .input(ObjectOfEverythingSchema)
    .output(ObjectOfEverythingSchema),
  postMultischemaOfEverything: oc
    .route({
      method: 'POST',
      path: '/multischema/of-everything',
      summary: 'Multischema of Everything',
    })
    .input(MultischemaOfEverythingSchema)
    .output(MultischemaOfEverythingSchema),
}
