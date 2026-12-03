import { oc } from '@orpc/contract'
import * as z from 'zod'
import { ApiResponseSchema, OrderSchema, PetSchema, UserSchema } from './components'

export const contract = {
  postPet: oc
    .route({
      method: 'POST',
      path: '/pet',
      tags: ['pet'],
      summary: 'Add a new pet to the store',
      successStatus: 201,
    })
    .input(PetSchema),
  putPet: oc
    .route({ method: 'PUT', path: '/pet', tags: ['pet'], summary: 'Update an existing pet' })
    .input(PetSchema),
  getPetFindByStatus: oc
    .route({
      method: 'GET',
      path: '/pet/findByStatus',
      tags: ['pet'],
      summary: 'Finds Pets by status',
      description: 'Multiple status values can be provided with comma separated strings',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        status: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['available', 'pending', 'sold']).default('available')),
        ),
      }),
    )
    .output(z.array(PetSchema)),
  getPetFindByTags: oc
    .route({
      method: 'GET',
      path: '/pet/findByTags',
      tags: ['pet'],
      summary: 'Finds Pets by tags',
      description:
        'Muliple tags can be provided with comma separated strings. Use tag1, tag2, tag3 for testing.',
      deprecated: true,
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        tags: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    )
    .output(z.array(PetSchema)),
  getPetPetId: oc
    .route({
      method: 'GET',
      path: '/pet/{petId}',
      tags: ['pet'],
      summary: 'Find pet by ID',
      description: 'Returns a single pet',
      successDescription: 'successful operation',
    })
    .input(z.object({ petId: z.coerce.bigint().pipe(z.int64()) }))
    .output(PetSchema),
  postPetPetId: oc
    .route({
      method: 'POST',
      path: '/pet/{petId}',
      tags: ['pet'],
      summary: 'Updates a pet in the store with form data',
      successStatus: 201,
    })
    .input(z.object({ petId: z.coerce.bigint().pipe(z.int64()) })),
  deletePetPetId: oc
    .route({
      method: 'DELETE',
      path: '/pet/{petId}',
      tags: ['pet'],
      summary: 'Deletes a pet',
      successStatus: 204,
    })
    .input(z.object({ petId: z.coerce.bigint().pipe(z.int64()) })),
  postPetPetIdUploadImage: oc
    .route({
      method: 'POST',
      path: '/pet/{petId}/uploadImage',
      tags: ['pet'],
      summary: 'Uploads an image',
      successDescription: 'successful operation',
    })
    .input(z.object({ petId: z.coerce.bigint().pipe(z.int64()) }))
    .output(ApiResponseSchema),
  getStoreInventory: oc
    .route({
      method: 'GET',
      path: '/store/inventory',
      tags: ['store'],
      summary: 'Returns pet inventories by status',
      description: 'Returns a map of status codes to quantities',
      successDescription: 'successful operation',
    })
    .output(z.record(z.string(), z.int32())),
  postStoreOrder: oc
    .route({
      method: 'POST',
      path: '/store/order',
      tags: ['store'],
      summary: 'Place an order for a pet',
      successDescription: 'successful operation',
    })
    .input(OrderSchema)
    .output(OrderSchema),
  getStoreOrderOrderId: oc
    .route({
      method: 'GET',
      path: '/store/order/{orderId}',
      tags: ['store'],
      summary: 'Find purchase order by ID',
      description:
        'For valid response try integer IDs with value >= 1 and <= 10. Other values will generated exceptions',
      successDescription: 'successful operation',
    })
    .input(z.object({ orderId: z.coerce.bigint().pipe(z.int64().min(1n).max(10n)) }))
    .output(OrderSchema),
  deleteStoreOrderOrderId: oc
    .route({
      method: 'DELETE',
      path: '/store/order/{orderId}',
      tags: ['store'],
      summary: 'Delete purchase order by ID',
      description:
        'For valid response try integer IDs with positive integer value. Negative or non-integer values will generate API errors',
      successStatus: 204,
    })
    .input(z.object({ orderId: z.coerce.bigint().pipe(z.int64().min(1n)) })),
  postUser: oc
    .route({
      method: 'POST',
      path: '/user',
      tags: ['user'],
      summary: 'Create user',
      description: 'This can only be done by the logged in user.',
      successStatus: 201,
    })
    .input(UserSchema),
  postUserCreateWithArray: oc
    .route({
      method: 'POST',
      path: '/user/createWithArray',
      tags: ['user'],
      summary: 'Creates list of users with given input array',
      successStatus: 201,
    })
    .input(z.array(UserSchema)),
  postUserCreateWithList: oc
    .route({
      method: 'POST',
      path: '/user/createWithList',
      tags: ['user'],
      summary: 'Creates list of users with given input array',
      successStatus: 201,
    })
    .input(z.array(UserSchema)),
  getUserLogin: oc
    .route({
      method: 'GET',
      path: '/user/login',
      tags: ['user'],
      summary: 'Logs user into the system',
      successDescription: 'successful operation',
    })
    .input(z.object({ username: z.string(), password: z.string() }))
    .output(z.string()),
  getUserLogout: oc.route({
    method: 'GET',
    path: '/user/logout',
    tags: ['user'],
    summary: 'Logs out current logged in user session',
  }),
  getUserUsername: oc
    .route({
      method: 'GET',
      path: '/user/{username}',
      tags: ['user'],
      summary: 'Get user by user name',
      successDescription: 'successful operation',
    })
    .input(z.object({ username: z.string() }))
    .output(UserSchema),
  putUserUsername: oc
    .route({
      method: 'PUT',
      path: '/user/{username}',
      tags: ['user'],
      summary: 'Updated user',
      description: 'This can only be done by the logged in user.',
    })
    .input(
      z.object({
        username: z.string(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        firstName: z.string().exactOptional(),
        lastName: z.string().exactOptional(),
        email: z.string().exactOptional(),
        password: z.string().exactOptional(),
        phone: z.string().exactOptional(),
        userStatus: z.int32().meta({ description: 'User Status' }).exactOptional(),
      }),
    ),
  deleteUserUsername: oc
    .route({
      method: 'DELETE',
      path: '/user/{username}',
      tags: ['user'],
      summary: 'Delete user',
      description: 'This can only be done by the logged in user.',
      successStatus: 204,
    })
    .input(z.object({ username: z.string() })),
}
