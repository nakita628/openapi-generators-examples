import { os } from '@orpc/server'
import * as v from 'valibot'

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
  .input(v.object({ employerId: v.string() }))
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
  .input(v.object({ employerId: v.string() }))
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
    v.intersect([
      v.pipe(
        v.partial(
          v.object({
            version: v.partial(
              v.object({
                obsoleteDate: v.pipe(
                  v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ),
                    ),
                  ),
                  v.description(
                    'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                  ),
                ),
                resourceVersion: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                  ),
                  v.description('The resource version of the object in the response'),
                  v.metadata({ examples: ['2018-12-31'] }),
                ),
              }),
            ),
          }),
        ),
        v.description('The version of the resource'),
      ),
      v.pipe(
        v.partial(
          v.object({
            messages: v.array(
              v.partial(
                v.object({
                  code: v.pipe(
                    v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    v.description('Identifying code for the message'),
                    v.metadata({ examples: [12] }),
                  ),
                  description: v.pipe(
                    v.string(),
                    v.description('Describes the message'),
                    v.metadata({ examples: ['Invalid value for <field>'] }),
                  ),
                  id: v.pipe(
                    v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                        ),
                      ),
                    ),
                    v.description(
                      'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                    ),
                    v.metadata({ examples: ['904d6856-6034-4624-bcbc-886188c115c5'] }),
                  ),
                  properties: v.pipe(
                    v.array(v.string()),
                    v.description('An array that can contain additional information'),
                  ),
                  type: v.pipe(
                    v.string(),
                    v.description(
                      'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                    ),
                    v.metadata({ examples: ['BrokenBusinessRule'] }),
                  ),
                }),
              ),
            ),
          }),
        ),
        v.description('a broken business rule indacateds that the given payload is not valide'),
      ),
      v.partial(v.object({ content: v.partial(v.object({})) })),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
