import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      displayPreferencesId: type('string').describe('Display preferences id.'),
      userId: type('string.uuid').describe('User id.'),
      client: type('string').describe('Client.'),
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
    type({
      displayPreferencesId: type('string').describe('Display preferences id.'),
      userId: type('string.uuid').describe('User Id.'),
      client: type('string').describe('Client.'),
      'Client?': type('string | null').describe('Gets or sets the client.'),
      'CustomPrefs?': type(type({ '[string]': 'string' }))
        .or('null')
        .describe('Gets or sets the custom prefs.'),
      'Id?': type('string | null').describe('Gets or sets the user id.'),
      'IndexBy?': type('string | null').describe('Gets or sets the index by.'),
      'PrimaryImageHeight?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('Gets or sets the height of the primary image.'),
      'PrimaryImageWidth?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('Gets or sets the width of the primary image.'),
      'RememberIndexing?': type('boolean').describe(
        'Gets or sets a value indicating whether [remember indexing].',
      ),
      'RememberSorting?': type('boolean').describe(
        'Gets or sets a value indicating whether [remember sorting].',
      ),
      'ScrollDirection?': ScrollDirectionSchema,
      'ShowBackdrop?': type('boolean').describe(
        'Gets or sets a value indicating whether to show backdrops on this item.',
      ),
      'ShowSidebar?': type('boolean').describe(
        'Gets or sets a value indicating whether [show sidebar].',
      ),
      'SortBy?': type('string | null').describe('Gets or sets the sort by.'),
      'SortOrder?': SortOrderSchema,
      'ViewType?': type('string | null').describe('Gets or sets the type of the view.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
