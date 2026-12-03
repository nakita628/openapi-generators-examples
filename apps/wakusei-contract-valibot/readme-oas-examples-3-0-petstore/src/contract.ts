import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        status: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.optional(v.picklist(['available', 'pending', 'sold']), 'available')),
        ),
      }),
    )
    .output(v.array(PetSchema)),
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
      v.object({
        tags: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    )
    .output(v.array(PetSchema)),
  getPetPetId: oc
    .route({
      method: 'GET',
      path: '/pet/{petId}',
      tags: ['pet'],
      summary: 'Find pet by ID',
      description: 'Returns a single pet',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        petId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(PetSchema),
  postPetPetId: oc
    .route({
      method: 'POST',
      path: '/pet/{petId}',
      tags: ['pet'],
      summary: 'Updates a pet in the store with form data',
      successStatus: 201,
    })
    .input(
      v.object({
        petId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  deletePetPetId: oc
    .route({
      method: 'DELETE',
      path: '/pet/{petId}',
      tags: ['pet'],
      summary: 'Deletes a pet',
      successStatus: 204,
    })
    .input(
      v.object({
        petId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  postPetPetIdUploadImage: oc
    .route({
      method: 'POST',
      path: '/pet/{petId}/uploadImage',
      tags: ['pet'],
      summary: 'Uploads an image',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        petId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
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
    .output(
      v.record(
        v.string(),
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    ),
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
    .input(
      v.object({
        orderId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(10n),
        ),
      }),
    )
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
    .input(
      v.object({
        orderId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
        ),
      }),
    ),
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
    .input(v.array(UserSchema)),
  postUserCreateWithList: oc
    .route({
      method: 'POST',
      path: '/user/createWithList',
      tags: ['user'],
      summary: 'Creates list of users with given input array',
      successStatus: 201,
    })
    .input(v.array(UserSchema)),
  getUserLogin: oc
    .route({
      method: 'GET',
      path: '/user/login',
      tags: ['user'],
      summary: 'Logs user into the system',
      successDescription: 'successful operation',
    })
    .input(v.object({ username: v.string(), password: v.string() }))
    .output(v.string()),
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
    .input(v.object({ username: v.string() }))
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
      v.object({
        username: v.string(),
        id: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        firstName: v.optional(v.string()),
        lastName: v.optional(v.string()),
        email: v.optional(v.string()),
        password: v.optional(v.string()),
        phone: v.optional(v.string()),
        userStatus: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('User Status'),
          ),
        ),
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
    .input(v.object({ username: v.string() })),
}
