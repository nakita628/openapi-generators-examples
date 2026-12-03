import { os } from '@orpc/server'
import { type } from 'arktype'
import { BackgroundSchema } from '../components'

export const getIndexPhpAppsThemingThemeThemeIdCss = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexPhpAppsThemingImageKey = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexPhpAppsThemingManifestApp = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexPhpAppsThemingFaviconApp = os
  .route({
    method: 'GET',
    path: '/index.php/apps/theming/favicon/{app}',
    tags: ['icon'],
    summary: 'Return a 32x32 favicon as png',
    successDescription: 'Favicon returned',
  })
  .input(type({ app: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexPhpAppsThemingIconApp = os
  .route({
    method: 'GET',
    path: '/index.php/apps/theming/icon/{app}',
    tags: ['icon'],
    summary: 'Return a 512x512 icon for touch devices',
    successDescription: 'Touch icon returned',
  })
  .input(type({ app: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexPhpAppsThemingImgAppImage = os
  .route({
    method: 'GET',
    path: '/index.php/apps/theming/img/{app}/{image}',
    tags: ['icon'],
    summary: 'Get a themed icon',
    successDescription: 'Themed icon returned',
  })
  .input(type({ app: type('string'), image: type('string').and(/^.+$/) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexPhpAppsThemingBackground = os
  .route({
    method: 'GET',
    path: '/index.php/apps/theming/background',
    tags: ['user_theme'],
    summary: 'Get the background image',
    successDescription: 'Background image returned',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexPhpAppsThemingBackgroundType = os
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
  .output(BackgroundSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIndexPhpAppsThemingBackgroundCustom = os
  .route({
    method: 'DELETE',
    path: '/index.php/apps/theming/background/custom',
    tags: ['user_theme'],
    summary: 'Delete the background',
    successDescription: 'Background deleted successfully',
  })
  .output(BackgroundSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
