import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { BackgroundSchema, OCSMetaSchema } from './components'

export const contract = {
  getIndexPhpAppsThemingThemeThemeIdCss: oc
    .route({
      method: 'GET',
      path: '/index.php/apps/theming/theme/{themeId}.css',
      tags: ['theming'],
      summary: 'Get the CSS stylesheet for a theme',
      successDescription: 'Stylesheet returned',
    })
    .input(
      type({
        themeId: type('string'),
        'plain?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'withCustomCss?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getIndexPhpAppsThemingImageKey: oc
    .route({
      method: 'GET',
      path: '/index.php/apps/theming/image/{key}',
      tags: ['theming'],
      summary: 'Get an image',
      successDescription: 'Image returned',
    })
    .input(
      type({
        key: type('string'),
        'useSvg?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getIndexPhpAppsThemingManifestApp: oc
    .route({
      method: 'GET',
      path: '/index.php/apps/theming/manifest/{app}',
      tags: ['theming'],
      summary: 'Get the manifest for an app',
      successDescription: 'Manifest returned',
    })
    .input(type({ app: type('string') }))
    .output(
      type({
        name: 'string',
        short_name: 'string',
        start_url: 'string',
        theme_color: 'string',
        background_color: 'string',
        description: 'string',
        icons: type(
          type({
            src: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            type: 'string',
            sizes: 'string',
          }),
        ).array(),
        display_override: 'string[]',
        display: 'string',
      }),
    ),
  getIndexPhpAppsThemingFaviconApp: oc
    .route({
      method: 'GET',
      path: '/index.php/apps/theming/favicon/{app}',
      tags: ['icon'],
      summary: 'Return a 32x32 favicon as png',
      successDescription: 'Favicon returned',
    })
    .input(type({ app: type('string') })),
  getIndexPhpAppsThemingIconApp: oc
    .route({
      method: 'GET',
      path: '/index.php/apps/theming/icon/{app}',
      tags: ['icon'],
      summary: 'Return a 512x512 icon for touch devices',
      successDescription: 'Touch icon returned',
    })
    .input(type({ app: type('string') })),
  getIndexPhpAppsThemingImgAppImage: oc
    .route({
      method: 'GET',
      path: '/index.php/apps/theming/img/{app}/{image}',
      tags: ['icon'],
      summary: 'Get a themed icon',
      successDescription: 'Themed icon returned',
    })
    .input(type({ app: type('string'), image: type('string').and(/^.+$/) })),
  getIndexPhpAppsThemingBackground: oc.route({
    method: 'GET',
    path: '/index.php/apps/theming/background',
    tags: ['user_theme'],
    summary: 'Get the background image',
    successDescription: 'Background image returned',
  }),
  postIndexPhpAppsThemingBackgroundType: oc
    .route({
      method: 'POST',
      path: '/index.php/apps/theming/background/{type}',
      tags: ['user_theme'],
      summary: 'Set the background',
      successDescription: 'Background set successfully',
    })
    .input(
      type({
        type: type('string'),
        'value?': type('string').describe('Path of the background image'),
        'color?': type('string | null').describe('Color for the background'),
      }),
    )
    .output(BackgroundSchema),
  deleteIndexPhpAppsThemingBackgroundCustom: oc
    .route({
      method: 'DELETE',
      path: '/index.php/apps/theming/background/custom',
      tags: ['user_theme'],
      summary: 'Delete the background',
      successDescription: 'Background deleted successfully',
    })
    .output(BackgroundSchema),
  putOcsV2PhpAppsThemingApiV1ThemeThemeIdEnable: oc
    .route({
      method: 'PUT',
      path: '/ocs/v2.php/apps/theming/api/v1/theme/{themeId}/enable',
      tags: ['user_theme'],
      summary: 'Enable theme',
      successDescription: 'Theme enabled successfully',
    })
    .input(type({ themeId: type('string') }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
  deleteOcsV2PhpAppsThemingApiV1ThemeThemeId: oc
    .route({
      method: 'DELETE',
      path: '/ocs/v2.php/apps/theming/api/v1/theme/{themeId}',
      tags: ['user_theme'],
      summary: 'Disable theme',
      successDescription: 'Theme disabled successfully',
    })
    .input(type({ themeId: type('string') }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
}
