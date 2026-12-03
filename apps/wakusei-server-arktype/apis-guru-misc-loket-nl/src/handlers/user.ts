import { os } from '@orpc/server'
import { type } from 'arktype'

export const getUser = os
  .route({
    method: 'GET',
    path: '/user',
    tags: ['User'],
    summary: 'Get current user',
    description: '__Activity name:__ GetUserByToken\n    \n\nProperties of the current user.\n',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUser = os
  .route({
    method: 'PUT',
    path: '/user',
    tags: ['User'],
    summary: 'Edit current user',
    description:
      '__Activity name:__ PutUserByToken\n    \n\nEdit some of the properties of the current user. Metadata can be acquired by adding /metadata to the path.\n',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserFiltersettingsEmployerId = os
  .route({
    method: 'GET',
    path: '/user/filtersettings/{employerId}',
    tags: ['User filter settings'],
    summary: 'Get user filter settings',
    description:
      '__Activity name:__ GetUserFilterSettingsByEmployerId\n    \n\nThe User Filter settings for the current user for the employer. These settings are used by the backend to automaticaly filter the list of employments. \n',
  })
  .input(type({ employerId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserFiltersettingsEmployerId = os
  .route({
    method: 'PUT',
    path: '/user/filtersettings/{employerId}',
    tags: ['User filter settings'],
    summary: 'Edit the user filter settings',
    description:
      '__Activity name:__ PutUserFilterSettingsByEmployerId\n    \n\nEdit the filter settings for the current user for the employer.\n\nMetadata can be acquired by adding /metadata to the path.\n',
  })
  .input(type({ employerId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserPhoto = os
  .route({
    method: 'GET',
    path: '/user/photo',
    tags: ['User'],
    summary: 'Photo of an user',
    description:
      '__Activity name :__ GetUserPhotoByToken\n\nPhoto of the user to use as an avatar/profile picture\n\n__Caching:__ This resource changes very infrequently and can be cached for a longer time.\n',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserPhoto = os
  .route({
    method: 'POST',
    path: '/user/photo',
    tags: ['User'],
    summary: 'Post user photo',
    description:
      '__Activity name :__ PostUserPhotoByToken\n\nPhoto of the user to use as an avatar/profile picture\n',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserPhoto = os
  .route({
    method: 'DELETE',
    path: '/user/photo',
    tags: ['User'],
    summary: 'Delete user photo',
    description:
      '__Activity name :__ DeleteUserPhotoByToken\n\nPhoto of the user to use as an avatar/profile picture\n',
  })
  .output(
    type(
      type(
        type({
          'version?': type({
            'obsoleteDate?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            )
              .or('null')
              .describe(
                'The date (can be null) on which the `resourceVersion` is no longer supported/available',
              ),
            'resourceVersion?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('The resource version of the object in the response'),
          }),
        }).describe('The version of the resource'),
      ).and(
        type({
          'messages?': type(
            type({
              'code?': type(
                'number.integer >= -2147483648 & number.integer <= 2147483647',
              ).describe('Identifying code for the message'),
              'description?': type('string').describe('Describes the message'),
              'id?': type('string.uuid | null').describe(
                'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
              ),
              'properties?': type('string[]').describe(
                'An array that can contain additional information',
              ),
              'type?': type('string').describe(
                'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
              ),
            }),
          ).array(),
        }).describe('a broken business rule indacateds that the given payload is not valide'),
      ),
    ).and(type({ 'content?': type({}) })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
