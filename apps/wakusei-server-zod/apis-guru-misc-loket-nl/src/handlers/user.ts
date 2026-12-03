import { os } from '@orpc/server'
import * as z from 'zod'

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
  .input(z.object({ employerId: z.string() }))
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
  .input(z.object({ employerId: z.string() }))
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
    z.intersection(
      z.intersection(
        z
          .object({
            version: z
              .object({
                obsoleteDate: z.iso
                  .date()
                  .nullable()
                  .meta({
                    description:
                      'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                  })
                  .exactOptional(),
                resourceVersion: z.iso
                  .date()
                  .meta({
                    description: 'The resource version of the object in the response',
                    examples: ['2018-12-31'],
                  })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .meta({ description: 'The version of the resource' }),
        z
          .object({
            messages: z
              .array(
                z.object({
                  code: z
                    .int32()
                    .meta({ description: 'Identifying code for the message', examples: [12] })
                    .exactOptional(),
                  description: z
                    .string()
                    .meta({
                      description: 'Describes the message',
                      examples: ['Invalid value for <field>'],
                    })
                    .exactOptional(),
                  id: z
                    .uuid()
                    .nullable()
                    .meta({
                      description:
                        'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                      examples: ['904d6856-6034-4624-bcbc-886188c115c5'],
                    })
                    .exactOptional(),
                  properties: z
                    .array(z.string())
                    .meta({ description: 'An array that can contain additional information' })
                    .exactOptional(),
                  type: z
                    .string()
                    .meta({
                      description:
                        'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                      examples: ['BrokenBusinessRule'],
                    })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'a broken business rule indacateds that the given payload is not valide',
          }),
      ),
      z.object({ content: z.object({}).exactOptional() }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
