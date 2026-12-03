import { os } from '@orpc/server'
import * as v from 'valibot'
import { DisplayPreferencesDtoSchema, ScrollDirectionSchema, SortOrderSchema } from '../components'

export const getDisplayPreferencesDisplayPreferencesId = os
  .route({
    method: 'GET',
    path: '/DisplayPreferences/{displayPreferencesId}',
    tags: ['DisplayPreferences'],
    summary: 'Get Display Preferences.',
    successDescription: 'Display preferences retrieved.',
  })
  .input(
    v.object({
      displayPreferencesId: v.pipe(v.string(), v.description('Display preferences id.')),
      userId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('User id.'),
      ),
      client: v.pipe(v.string(), v.description('Client.')),
    }),
  )
  .output(DisplayPreferencesDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDisplayPreferencesDisplayPreferencesId = os
  .route({
    method: 'POST',
    path: '/DisplayPreferences/{displayPreferencesId}',
    tags: ['DisplayPreferences'],
    summary: 'Update Display Preferences.',
    successStatus: 204,
    successDescription: 'Display preferences updated.',
  })
  .input(
    v.object({
      displayPreferencesId: v.pipe(v.string(), v.description('Display preferences id.')),
      userId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('User Id.'),
      ),
      client: v.pipe(v.string(), v.description('Client.')),
      Client: v.optional(v.pipe(v.nullable(v.string()), v.description('Gets or sets the client.'))),
      CustomPrefs: v.optional(
        v.pipe(
          v.nullable(v.record(v.string(), v.string())),
          v.description('Gets or sets the custom prefs.'),
        ),
      ),
      Id: v.optional(v.pipe(v.nullable(v.string()), v.description('Gets or sets the user id.'))),
      IndexBy: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the index by.')),
      ),
      PrimaryImageHeight: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the height of the primary image.'),
        ),
      ),
      PrimaryImageWidth: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Gets or sets the width of the primary image.'),
        ),
      ),
      RememberIndexing: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether [remember indexing].'),
        ),
      ),
      RememberSorting: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether [remember sorting].'),
        ),
      ),
      ScrollDirection: v.optional(ScrollDirectionSchema),
      ShowBackdrop: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether to show backdrops on this item.'),
        ),
      ),
      ShowSidebar: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether [show sidebar].'),
        ),
      ),
      SortBy: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the sort by.')),
      ),
      SortOrder: v.optional(SortOrderSchema),
      ViewType: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the type of the view.')),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
