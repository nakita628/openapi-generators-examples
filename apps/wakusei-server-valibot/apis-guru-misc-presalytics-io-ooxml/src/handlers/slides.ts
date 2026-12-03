import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ChildObjectsSchema,
  OoxmlDTOSchema,
  SlideColorMapsSchema,
  SlideGraphicTypesSchema,
  SlideGraphicsSchema,
  SlideGroupElementTypesSchema,
  SlideGroupElementsSchema,
  SlideSlideMastersSchema,
  SlideSlidesDetailsSchema,
  SlideSlidesSchema,
} from '../components'

export const getSlidesChildObjectsId = os
  .route({
    method: 'GET',
    path: '/Slides/ChildObjects/{id}',
    tags: ['Slides'],
    summary: 'Slides: Get Dependent Objects Tree',
    description:
      'This endpoint is helpful for helping users and bots identify dependent objects to this Slide and retreive their corresponding metadata in order to make modifications to those objects in downstream operations.',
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

export const getSlidesColorMapsId = os
  .route({
    method: 'GET',
    path: '/Slides/ColorMaps/{id}',
    tags: ['Slides/ColorMaps'],
    summary: 'ColorMaps: Get by Id',
    description:
      'Get by Id: Use this method to retrieve a ColorMaps object by its primary key (id)',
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
  .output(SlideColorMapsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSlidesDetailsId = os
  .route({
    method: 'GET',
    path: '/Slides/Details/{id}',
    tags: ['Slides'],
    summary: 'Slides: Get Details',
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
  .output(SlideSlidesDetailsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSlidesGraphicTypes = os
  .route({
    method: 'GET',
    path: '/Slides/GraphicTypes',
    tags: ['Slides/GraphicTypes'],
    summary: 'GraphicTypes: List All Possible Types',
    description:
      'List Types: Use this method to retreive a list of possible options for the GraphicTypes type. Use the Id from oneof the returned elements on to make changes to elements in the Slides object space.',
    successDescription: 'Success',
  })
  .output(v.array(SlideGraphicTypesSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSlidesGraphicTypesTypeIdTypeId = os
  .route({
    method: 'GET',
    path: '/Slides/GraphicTypes/TypeId/{type_id}',
    tags: ['Slides/GraphicTypes'],
    summary: 'GraphicTypes: Get By Type Id',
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
  .output(SlideGraphicTypesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSlidesGraphicTypesId = os
  .route({
    method: 'GET',
    path: '/Slides/GraphicTypes/{id}',
    tags: ['Slides/GraphicTypes'],
    summary: 'GraphicTypes: Get by Id',
    description:
      'Get by Id: Use this method to retrieve a GraphicTypes object by its primary key (id)',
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
  .output(SlideGraphicTypesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSlidesGraphicsId = os
  .route({
    method: 'GET',
    path: '/Slides/Graphics/{id}',
    tags: ['Slides/Graphics'],
    summary: 'Graphics: Get by Id',
    description: 'Get by Id: Use this method to retrieve a Graphics object by its primary key (id)',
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
  .output(SlideGraphicsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSlidesGroupElementTypes = os
  .route({
    method: 'GET',
    path: '/Slides/GroupElementTypes',
    tags: ['Slides/GroupElementTypes'],
    summary: 'GroupElementTypes: List All Possible Types',
    description:
      'List Types: Use this method to retreive a list of possible options for the GroupElementTypes type. Use the Id from oneof the returned elements on to make changes to elements in the Slides object space.',
    successDescription: 'Success',
  })
  .output(v.array(SlideGroupElementTypesSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSlidesGroupElementTypesTypeIdTypeId = os
  .route({
    method: 'GET',
    path: '/Slides/GroupElementTypes/TypeId/{type_id}',
    tags: ['Slides/GroupElementTypes'],
    summary: 'GroupElementTypes: Get By Type Id',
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
  .output(SlideGroupElementTypesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSlidesGroupElementTypesId = os
  .route({
    method: 'GET',
    path: '/Slides/GroupElementTypes/{id}',
    tags: ['Slides/GroupElementTypes'],
    summary: 'GroupElementTypes: Get by Id',
    description:
      'Get by Id: Use this method to retrieve a GroupElementTypes object by its primary key (id)',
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
  .output(SlideGroupElementTypesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSlidesGroupElementsId = os
  .route({
    method: 'GET',
    path: '/Slides/GroupElements/{id}',
    tags: ['Slides/GroupElements'],
    summary: 'GroupElements: Get by Id',
    description:
      'Get by Id: Use this method to retrieve a GroupElements object by its primary key (id)',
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
  .output(SlideGroupElementsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSlidesOpenOfficeXmlId = os
  .route({
    method: 'GET',
    path: '/Slides/OpenOfficeXml/{id}',
    tags: ['Slides'],
    summary: 'Slides: Get Underlying Xml',
    description:
      'Return the subset of the xml content from within the latest edited version of the OpenXmlDocument from this Slide object.  The returned xml data conforms to the [Ecma-376 standard](http://www.ecma-international.org/publications/standards/Ecma-376.htm).  Use this endpoint a starting point for building client-side extensions that modify Presalytics widgets containing Slide objects.',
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

export const putSlidesOpenOfficeXmlId = os
  .route({
    method: 'PUT',
    path: '/Slides/OpenOfficeXml/{id}',
    tags: ['Slides'],
    summary: 'Slides: Modify Underlying Xml',
    description:
      'Directly eidt the underlying xml of a Slide object within an OpenOpenXml (e.g. Excel, Powerpoint) document. This endpoint will validatate the submitted xml against the [Ecma-376 standard](http://www.ecma-international.org/publications/standards/Ecma-376.htm) prior to saving modification.  Invalid xml will rejected by this endpoint and a (hopefully) helpful error message will be returned.  Use this endpoint for client-side automation of modifications ot Slide objects.',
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

export const getSlidesSlideMastersId = os
  .route({
    method: 'GET',
    path: '/Slides/SlideMasters/{id}',
    tags: ['Slides/SlideMasters'],
    summary: 'SlideMasters: Get by Id',
    description:
      'Get by Id: Use this method to retrieve a SlideMasters object by its primary key (id)',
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
  .output(SlideSlideMastersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSlidesSvgId = os
  .route({
    method: 'GET',
    path: '/Slides/Svg/{id}',
    tags: ['Slides'],
    summary: 'Slides: Get Svg file',
    description:
      'This endpoint is helpful for rending this Slide as an svg or image object that can then be rendered in a story, dashboard or website.',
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

export const getSlidesId = os
  .route({
    method: 'GET',
    path: '/Slides/{id}',
    tags: ['Slides'],
    summary: 'Slides: Get by Id',
    description: 'Get by Id: Use this method to retrieve a Slides object by its primary key (id)',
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
  .output(SlideSlidesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
