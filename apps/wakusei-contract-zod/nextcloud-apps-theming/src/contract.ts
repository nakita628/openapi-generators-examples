import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        themeId: z.string(),
        plain: z.stringbool().default(false).exactOptional(),
        withCustomCss: z.stringbool().default(false).exactOptional(),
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
    .input(z.object({ key: z.string(), useSvg: z.stringbool().default(true).exactOptional() })),
  getIndexPhpAppsThemingManifestApp: oc
    .route({
      method: 'GET',
      path: '/index.php/apps/theming/manifest/{app}',
      tags: ['theming'],
      summary: 'Get the manifest for an app',
      successDescription: 'Manifest returned',
    })
    .input(z.object({ app: z.string().default('core') }))
    .output(
      z.object({
        name: z.string(),
        short_name: z.string(),
        start_url: z.string(),
        theme_color: z.string(),
        background_color: z.string(),
        description: z.string(),
        icons: z.array(z.object({ src: z.string().min(1), type: z.string(), sizes: z.string() })),
        display_override: z.array(z.string()),
        display: z.string(),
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
    .input(z.object({ app: z.string().default('core') })),
  getIndexPhpAppsThemingIconApp: oc
    .route({
      method: 'GET',
      path: '/index.php/apps/theming/icon/{app}',
      tags: ['icon'],
      summary: 'Return a 512x512 icon for touch devices',
      successDescription: 'Touch icon returned',
    })
    .input(z.object({ app: z.string().default('core') })),
  getIndexPhpAppsThemingImgAppImage: oc
    .route({
      method: 'GET',
      path: '/index.php/apps/theming/img/{app}/{image}',
      tags: ['icon'],
      summary: 'Get a themed icon',
      successDescription: 'Themed icon returned',
    })
    .input(z.object({ app: z.string(), image: z.string().regex(/^.+$/) })),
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
      z.object({
        type: z.string(),
        value: z
          .string()
          .default('')
          .meta({ description: 'Path of the background image' })
          .exactOptional(),
        color: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Color for the background' })
          .exactOptional(),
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
    .input(z.object({ themeId: z.string() }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
  deleteOcsV2PhpAppsThemingApiV1ThemeThemeId: oc
    .route({
      method: 'DELETE',
      path: '/ocs/v2.php/apps/theming/api/v1/theme/{themeId}',
      tags: ['user_theme'],
      summary: 'Disable theme',
      successDescription: 'Theme disabled successfully',
    })
    .input(z.object({ themeId: z.string() }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
}
