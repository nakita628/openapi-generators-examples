import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        themeId: v.string(),
        plain: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        withCustomCss: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        key: v.string(),
        useSvg: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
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
    .input(v.object({ app: v.optional(v.string(), 'core') }))
    .output(
      v.object({
        name: v.string(),
        short_name: v.string(),
        start_url: v.string(),
        theme_color: v.string(),
        background_color: v.string(),
        description: v.string(),
        icons: v.array(
          v.object({
            src: v.pipe(v.string(), v.minCodePoints(1)),
            type: v.string(),
            sizes: v.string(),
          }),
        ),
        display_override: v.array(v.string()),
        display: v.string(),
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
    .input(v.object({ app: v.optional(v.string(), 'core') })),
  getIndexPhpAppsThemingIconApp: oc
    .route({
      method: 'GET',
      path: '/index.php/apps/theming/icon/{app}',
      tags: ['icon'],
      summary: 'Return a 512x512 icon for touch devices',
      successDescription: 'Touch icon returned',
    })
    .input(v.object({ app: v.optional(v.string(), 'core') })),
  getIndexPhpAppsThemingImgAppImage: oc
    .route({
      method: 'GET',
      path: '/index.php/apps/theming/img/{app}/{image}',
      tags: ['icon'],
      summary: 'Get a themed icon',
      successDescription: 'Themed icon returned',
    })
    .input(v.object({ app: v.string(), image: v.pipe(v.string(), v.regex(/^.+$/)) })),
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
      v.object({
        type: v.string(),
        value: v.optional(
          v.pipe(v.optional(v.string(), ''), v.description('Path of the background image')),
        ),
        color: v.optional(
          v.pipe(
            v.optional(v.nullable(v.string()), null),
            v.description('Color for the background'),
          ),
        ),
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
    .input(v.object({ themeId: v.string() }))
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
  deleteOcsV2PhpAppsThemingApiV1ThemeThemeId: oc
    .route({
      method: 'DELETE',
      path: '/ocs/v2.php/apps/theming/api/v1/theme/{themeId}',
      tags: ['user_theme'],
      summary: 'Disable theme',
      successDescription: 'Theme disabled successfully',
    })
    .input(v.object({ themeId: v.string() }))
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
}
