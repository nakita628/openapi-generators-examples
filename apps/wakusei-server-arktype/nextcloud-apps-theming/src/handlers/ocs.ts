import { os } from '@orpc/server'
import { type } from 'arktype'
import { OCSMetaSchema } from '../components'

export const putOcsV2PhpAppsThemingApiV1ThemeThemeIdEnable = os
  .route({
    method: 'PUT',
    path: '/ocs/v2.php/apps/theming/api/v1/theme/{themeId}/enable',
    tags: ['user_theme'],
    summary: 'Enable theme',
    successDescription: 'Theme enabled successfully',
  })
  .input(type({ themeId: type('string') }))
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsThemingApiV1ThemeThemeId = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/theming/api/v1/theme/{themeId}',
    tags: ['user_theme'],
    summary: 'Disable theme',
    successDescription: 'Theme disabled successfully',
  })
  .input(type({ themeId: type('string') }))
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
