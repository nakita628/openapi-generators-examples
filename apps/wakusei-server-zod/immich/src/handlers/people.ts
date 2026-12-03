import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AssetFaceUpdateItemSchema,
  BulkIdResponseDtoSchema,
  MergePersonDtoSchema,
  PeopleDeleteDtoSchema,
  PeopleResponseDtoSchema,
  PeopleUpdateDtoSchema,
  PeopleUsersUpsertDtoSchema,
  PersonCreateDtoSchema,
  PersonResponseDtoSchema,
  PersonStatisticsResponseDtoSchema,
  PersonUserRoleSchema,
  PersonUsersDeleteDtoSchema,
  PersonUsersResponseDtoSchema,
  SharingDirectionSchema,
} from '../components'

export const getPeople = os
  .route({
    method: 'GET',
    path: '/people',
    tags: ['People'],
    summary: 'Get all people',
    description: 'Retrieve a list of all people.',
  })
  .input(
    z.object({
      closestAssetId: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        )
        .exactOptional(),
      closestPersonId: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        )
        .exactOptional(),
      isFavorite: z.stringbool().exactOptional(),
      isHidden: z.stringbool().exactOptional(),
      name: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(9007199254740991),
        )
        .default(1)
        .exactOptional(),
      sharedById: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        )
        .exactOptional(),
      sharedWithId: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        )
        .exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(500)
        .exactOptional(),
      withHidden: z.stringbool().exactOptional(),
    }),
  )
  .output(PeopleResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPeople = os
  .route({
    method: 'POST',
    path: '/people',
    tags: ['People'],
    summary: 'Create a person',
    description: 'Create a new person that can have multiple faces assigned to them.',
    successStatus: 201,
  })
  .input(PersonCreateDtoSchema)
  .output(PersonResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPeople = os
  .route({
    method: 'PUT',
    path: '/people',
    tags: ['People'],
    summary: 'Update people',
    description: 'Bulk update multiple people at once.',
  })
  .input(PeopleUpdateDtoSchema)
  .output(z.array(BulkIdResponseDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePeople = os
  .route({
    method: 'DELETE',
    path: '/people',
    tags: ['People'],
    summary: 'Delete people',
    description: 'Bulk delete a list of people at once.',
    successStatus: 204,
  })
  .input(PeopleDeleteDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPeopleMerge = os
  .route({
    method: 'POST',
    path: '/people/merge',
    tags: ['People'],
    summary: 'Merge people',
    description:
      'Merge an ordered list of people together into a single person. The final name and birth date are always the first defined value, following the order. Also automatically merges people for other users in the cluster group, skipping people that would result in overriding a previously set name or birth date.',
  })
  .input(MergePersonDtoSchema)
  .output(z.array(BulkIdResponseDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPeopleUsers = os
  .route({
    method: 'GET',
    path: '/people/users',
    tags: ['People'],
    summary: 'Get people access',
    description: 'Retrieve a list of users and the people to which they have been given access',
  })
  .input(
    z.object({
      direction: SharingDirectionSchema.exactOptional(),
      personId: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        )
        .exactOptional(),
      role: PersonUserRoleSchema.exactOptional(),
      sharedById: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        )
        .exactOptional(),
      sharedWithId: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        )
        .exactOptional(),
    }),
  )
  .output(PersonUsersResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPeopleUsers = os
  .route({
    method: 'PUT',
    path: '/people/users',
    tags: ['People'],
    summary: 'Upsert user access',
    description: 'Give users access to people',
  })
  .input(PeopleUsersUpsertDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePeopleUsers = os
  .route({
    method: 'DELETE',
    path: '/people/users',
    tags: ['People'],
    summary: 'Remove users from people',
    description: 'Remove user access to people',
  })
  .input(PersonUsersDeleteDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPeopleId = os
  .route({
    method: 'GET',
    path: '/people/{id}',
    tags: ['People'],
    summary: 'Get a person',
    description: 'Retrieve a person by id.',
  })
  .input(
    z.object({
      id: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
    }),
  )
  .output(PersonResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPeopleId = os
  .route({
    method: 'PUT',
    path: '/people/{id}',
    tags: ['People'],
    summary: 'Update person',
    description: 'Update an individual person.',
  })
  .input(
    z.object({
      id: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      birthDate: z.iso
        .date()
        .regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        )
        .nullable()
        .meta({ description: 'Person date of birth' })
        .exactOptional(),
      color: z
        .string()
        .regex(/^#?([0-9A-Fa-f]{3}|[0-9A-Fa-f]{4}|[0-9A-Fa-f]{6}|[0-9A-Fa-f]{8})$/)
        .nullable()
        .meta({ description: 'Person color (hex)' })
        .exactOptional(),
      featureFaceAssetId: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        )
        .meta({ description: 'Asset ID used for feature face thumbnail' })
        .exactOptional(),
      isFavorite: z.boolean().meta({ description: 'Mark as favorite' }).exactOptional(),
      isHidden: z.boolean().meta({ description: 'Person visibility (hidden)' }).exactOptional(),
      name: z.string().nullable().meta({ description: 'Person name' }).exactOptional(),
      userId: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        )
        .meta({ description: 'Restrict the update to the person record of this User ID' })
        .exactOptional(),
    }),
  )
  .output(PersonResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePeopleId = os
  .route({
    method: 'DELETE',
    path: '/people/{id}',
    tags: ['People'],
    summary: 'Delete person',
    description: 'Delete an individual person.',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      userId: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPeopleIdMerge = os
  .route({
    method: 'POST',
    path: '/people/{id}/merge',
    tags: ['People', 'Deprecated'],
    summary: 'Merge people',
    description: 'Merge a list of people into the person specified in the path parameter.',
    deprecated: true,
  })
  .input(
    z.object({
      id: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ids: z
        .array(
          z
            .uuid()
            .regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
        )
        .meta({ description: 'Person IDs to merge' }),
    }),
  )
  .output(z.array(BulkIdResponseDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPeopleIdReassign = os
  .route({
    method: 'PUT',
    path: '/people/{id}/reassign',
    tags: ['People'],
    summary: 'Reassign faces',
    description: 'Bulk reassign a list of faces to a different person.',
  })
  .input(
    z.object({
      id: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      data: z.array(AssetFaceUpdateItemSchema).meta({ description: 'Face update items' }),
    }),
  )
  .output(z.array(PersonResponseDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPeopleIdStatistics = os
  .route({
    method: 'GET',
    path: '/people/{id}/statistics',
    tags: ['People'],
    summary: 'Get person statistics',
    description: 'Retrieve statistics about a specific person.',
  })
  .input(
    z.object({
      id: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
    }),
  )
  .output(PersonStatisticsResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPeopleIdThumbnail = os
  .route({
    method: 'GET',
    path: '/people/{id}/thumbnail',
    tags: ['People'],
    summary: 'Get person thumbnail',
    description: 'Retrieve the thumbnail file for a person.',
  })
  .input(
    z.object({
      id: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
