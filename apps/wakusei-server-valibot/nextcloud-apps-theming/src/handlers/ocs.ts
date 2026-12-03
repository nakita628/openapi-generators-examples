import { os } from '@orpc/server'
import * as v from 'valibot'
import { OCSMetaSchema } from '../components'

export const putOcsV2PhpAppsThemingApiV1ThemeThemeIdEnable = os
  .route({
    method: 'PUT',
    path: '/ocs/v2.php/apps/theming/api/v1/theme/{themeId}/enable',
    tags: ['user_theme'],
    summary: 'Enable theme',
    successDescription: 'Theme enabled successfully',
  })
  .input(v.object({ themeId: v.string() }))
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsThemingApiV1ThemeThemeId = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/theming/api/v1/theme/{themeId}',
    tags: ['user_theme'],
    summary: 'Disable theme',
    successDescription: 'Theme disabled successfully',
  })
  .input(v.object({ themeId: v.string() }))
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
