import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ChildObjectsSchema,
  OoxmlDTOSchema,
  ThemeBackgroundFillsSchema,
  ThemeColorsSchema,
  ThemeCustomColorsSchema,
  ThemeEffectMapSchema,
  ThemeFillsSchema,
  ThemeFontsSchema,
  ThemeIntensitySchema,
  ThemeLineMapSchema,
  ThemeThemesDetailsSchema,
  ThemeThemesSchema,
} from '../components'

export const getThemesBackgroundFillsId = os
  .route({
    method: 'GET',
    path: '/Themes/BackgroundFills/{id}',
    tags: ['Themes/BackgroundFills'],
    summary: 'BackgroundFills: Get by Id',
    description:
      'Get by Id: Use this method to retrieve a BackgroundFills object by its primary key (id)',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(ThemeBackgroundFillsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getThemesChildObjectsId = os
  .route({
    method: 'GET',
    path: '/Themes/ChildObjects/{id}',
    tags: ['Themes'],
    summary: 'Theme: Get Dependent Objects Tree',
    description:
      'This endpoint is helpful for helping users and bots identify dependent objects to this Theme and retreive their corresponding metadata in order to make modifications to those objects in downstream operations.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(ChildObjectsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getThemesColorsId = os
  .route({
    method: 'GET',
    path: '/Themes/Colors/{id}',
    tags: ['Themes/Colors'],
    summary: 'Colors: Get by Id',
    description: 'Get by Id: Use this method to retrieve a Colors object by its primary key (id)',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(ThemeColorsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getThemesCustomColorsId = os
  .route({
    method: 'GET',
    path: '/Themes/CustomColors/{id}',
    tags: ['Themes/CustomColors'],
    summary: 'CustomColors: Get by Id',
    description:
      'Get by Id: Use this method to retrieve a CustomColors object by its primary key (id)',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(ThemeCustomColorsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getThemesDetailsId = os
  .route({
    method: 'GET',
    path: '/Themes/Details/{id}',
    tags: ['Themes'],
    summary: 'Theme: Get Details',
    description: 'Returns object metadata and information about relative dependent objects ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(ThemeThemesDetailsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getThemesEffectMapId = os
  .route({
    method: 'GET',
    path: '/Themes/EffectMap/{id}',
    tags: ['Themes/EffectMap'],
    summary: 'EffectMap: Get by Id',
    description:
      'Get by Id: Use this method to retrieve a EffectMap object by its primary key (id)',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(ThemeEffectMapSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getThemesFillsId = os
  .route({
    method: 'GET',
    path: '/Themes/Fills/{id}',
    tags: ['Themes/Fills'],
    summary: 'Fills: Get by Id',
    description: 'Get by Id: Use this method to retrieve a Fills object by its primary key (id)',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(ThemeFillsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getThemesFontsId = os
  .route({
    method: 'GET',
    path: '/Themes/Fonts/{id}',
    tags: ['Themes/Fonts'],
    summary: 'Fonts: Get by Id',
    description: 'Get by Id: Use this method to retrieve a Fonts object by its primary key (id)',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(ThemeFontsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getThemesIntensity = os
  .route({
    method: 'GET',
    path: '/Themes/Intensity',
    tags: ['Themes/Intensity'],
    summary: 'Intensity: List All Possible Types',
    description:
      'List Types: Use this method to retreive a list of possible options for the Intensity type. Use the Id from oneof the returned elements on to make changes to elements in the Themes object space.',
    successDescription: 'Success',
  })
  .output(v.array(ThemeIntensitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getThemesIntensityTypeIdTypeId = os
  .route({
    method: 'GET',
    path: '/Themes/Intensity/TypeId/{type_id}',
    tags: ['Themes/Intensity'],
    summary: 'Intensity: Get By Type Id',
    description:
      'This endpoint returns Type metadata from an integer type_id that can found on objects throughout the api.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      type_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(ThemeIntensitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getThemesIntensityId = os
  .route({
    method: 'GET',
    path: '/Themes/Intensity/{id}',
    tags: ['Themes/Intensity'],
    summary: 'Intensity: Get by Id',
    description:
      'Get by Id: Use this method to retrieve a Intensity object by its primary key (id)',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(''),
      ),
    }),
  )
  .output(ThemeIntensitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getThemesLineMapId = os
  .route({
    method: 'GET',
    path: '/Themes/LineMap/{id}',
    tags: ['Themes/LineMap'],
    summary: 'LineMap: Get by Id',
    description: 'Get by Id: Use this method to retrieve a LineMap object by its primary key (id)',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(ThemeLineMapSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getThemesOpenOfficeXmlId = os
  .route({
    method: 'GET',
    path: '/Themes/OpenOfficeXml/{id}',
    tags: ['Themes'],
    summary: 'Theme: Get Underlying Xml',
    description:
      'Return the subset of the xml content from within the latest edited version of the OpenXmlDocument from this Theme object.  The returned xml data conforms to the [Ecma-376 standard](http://www.ecma-international.org/publications/standards/Ecma-376.htm).  Use this endpoint a starting point for building client-side extensions that modify Presalytics widgets containing Theme objects.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      updated: v.optional(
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
  )
  .output(OoxmlDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putThemesOpenOfficeXmlId = os
  .route({
    method: 'PUT',
    path: '/Themes/OpenOfficeXml/{id}',
    tags: ['Themes'],
    summary: 'Theme: Modify Underlying Xml',
    description:
      'Directly eidt the underlying xml of a Theme object within an OpenOpenXml (e.g. Excel, Powerpoint) document. This endpoint will validatate the submitted xml against the [Ecma-376 standard](http://www.ecma-international.org/publications/standards/Ecma-376.htm) prior to saving modification.  Invalid xml will rejected by this endpoint and a (hopefully) helpful error message will be returned.  Use this endpoint for client-side automation of modifications ot Theme objects.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.string(),
      openOfficeXml: v.optional(v.nullable(v.string())),
      type: v.optional(v.nullable(v.string())),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getThemesSvgId = os
  .route({
    method: 'GET',
    path: '/Themes/Svg/{id}',
    tags: ['Themes'],
    summary: 'Theme: Get Svg file',
    description:
      'This endpoint is helpful for rending this Theme as an svg or image object that can then be rendered in a story, dashboard or website.',
    successDescription: 'Returns an svg formatted-image of this object.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      use_cache: v.optional(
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getThemesId = os
  .route({
    method: 'GET',
    path: '/Themes/{id}',
    tags: ['Themes'],
    summary: 'Themes: Get by Id',
    description: 'Get by Id: Use this method to retrieve a Themes object by its primary key (id)',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('An Id of the respository DTO elemennt'),
      ),
    }),
  )
  .output(ThemeThemesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
