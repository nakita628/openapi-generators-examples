import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  SharedColorTransformationAttributesSchema,
  SharedColorTransformationsSchema,
  SharedColorTypesSchema,
  SharedDashTypesSchema,
  SharedEffectAttributesSchema,
  SharedEffectTypesSchema,
  SharedEffectsSchema,
  SharedFillMapSchema,
  SharedFillTypesSchema,
  SharedGradientFillsSchema,
  SharedGradientStopsSchema,
  SharedImageFillsSchema,
  SharedLineEndSizesSchema,
  SharedLineEndTypesSchema,
  SharedLinesSchema,
  SharedParagraphSchema,
  SharedSolidFillsSchema,
  SharedTextContainerSchema,
  SharedTextSchema,
} from '../components'

export const getSharedColorTransformationAttributesId = os
  .route({
    method: 'GET',
    path: '/Shared/ColorTransformationAttributes/{id}',
    tags: ['Shared/ColorTransformationAttributes'],
    summary: 'ColorTransformationAttributes: Get by Id',
    description:
      'Get by Id: Use this method to retrieve a ColorTransformationAttributes object by its primary key (id)',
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
  .output(SharedColorTransformationAttributesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharedColorTransformationsId = os
  .route({
    method: 'GET',
    path: '/Shared/ColorTransformations/{id}',
    tags: ['Shared/ColorTransformations'],
    summary: 'ColorTransformations: Get by Id',
    description:
      'Get by Id: Use this method to retrieve a ColorTransformations object by its primary key (id)',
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
  .output(SharedColorTransformationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharedColorTypes = os
  .route({
    method: 'GET',
    path: '/Shared/ColorTypes',
    tags: ['Shared/ColorTypes'],
    summary: 'ColorTypes: List All Possible Types',
    description:
      'List Types: Use this method to retreive a list of possible options for the ColorTypes type. Use the Id from oneof the returned elements on to make changes to elements in the Shared object space.',
    successDescription: 'Success',
  })
  .output(v.array(SharedColorTypesSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharedColorTypesTypeIdTypeId = os
  .route({
    method: 'GET',
    path: '/Shared/ColorTypes/TypeId/{type_id}',
    tags: ['Shared/ColorTypes'],
    summary: 'ColorTypes: Get By Type Id',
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
  .output(SharedColorTypesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharedColorTypesId = os
  .route({
    method: 'GET',
    path: '/Shared/ColorTypes/{id}',
    tags: ['Shared/ColorTypes'],
    summary: 'ColorTypes: Get by Id',
    description:
      'Get by Id: Use this method to retrieve a ColorTypes object by its primary key (id)',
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
  .output(SharedColorTypesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharedDashTypes = os
  .route({
    method: 'GET',
    path: '/Shared/DashTypes',
    tags: ['Shared/DashTypes'],
    summary: 'DashTypes: List All Possible Types',
    description:
      'List Types: Use this method to retreive a list of possible options for the DashTypes type. Use the Id from oneof the returned elements on to make changes to elements in the Shared object space.',
    successDescription: 'Success',
  })
  .output(v.array(SharedDashTypesSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharedDashTypesTypeIdTypeId = os
  .route({
    method: 'GET',
    path: '/Shared/DashTypes/TypeId/{type_id}',
    tags: ['Shared/DashTypes'],
    summary: 'DashTypes: Get By Type Id',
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
  .output(SharedDashTypesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharedDashTypesId = os
  .route({
    method: 'GET',
    path: '/Shared/DashTypes/{id}',
    tags: ['Shared/DashTypes'],
    summary: 'DashTypes: Get by Id',
    description:
      'Get by Id: Use this method to retrieve a DashTypes object by its primary key (id)',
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
  .output(SharedDashTypesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharedEffectAttributesId = os
  .route({
    method: 'GET',
    path: '/Shared/EffectAttributes/{id}',
    tags: ['Shared/EffectAttributes'],
    summary: 'EffectAttributes: Get by Id',
    description:
      'Get by Id: Use this method to retrieve a EffectAttributes object by its primary key (id)',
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
  .output(SharedEffectAttributesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharedEffectTypes = os
  .route({
    method: 'GET',
    path: '/Shared/EffectTypes',
    tags: ['Shared/EffectTypes'],
    summary: 'EffectTypes: List All Possible Types',
    description:
      'List Types: Use this method to retreive a list of possible options for the EffectTypes type. Use the Id from oneof the returned elements on to make changes to elements in the Shared object space.',
    successDescription: 'Success',
  })
  .output(v.array(SharedEffectTypesSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharedEffectTypesTypeIdTypeId = os
  .route({
    method: 'GET',
    path: '/Shared/EffectTypes/TypeId/{type_id}',
    tags: ['Shared/EffectTypes'],
    summary: 'EffectTypes: Get By Type Id',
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
  .output(SharedEffectTypesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharedEffectTypesId = os
  .route({
    method: 'GET',
    path: '/Shared/EffectTypes/{id}',
    tags: ['Shared/EffectTypes'],
    summary: 'EffectTypes: Get by Id',
    description:
      'Get by Id: Use this method to retrieve a EffectTypes object by its primary key (id)',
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
  .output(SharedEffectTypesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharedEffectsId = os
  .route({
    method: 'GET',
    path: '/Shared/Effects/{id}',
    tags: ['Shared/Effects'],
    summary: 'Effects: Get by Id',
    description: 'Get by Id: Use this method to retrieve a Effects object by its primary key (id)',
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
  .output(SharedEffectsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharedFillMapId = os
  .route({
    method: 'GET',
    path: '/Shared/FillMap/{id}',
    tags: ['Shared/FillMap'],
    summary: 'FillMap: Get by Id',
    description: 'Get by Id: Use this method to retrieve a FillMap object by its primary key (id)',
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
  .output(SharedFillMapSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharedFillTypes = os
  .route({
    method: 'GET',
    path: '/Shared/FillTypes',
    tags: ['Shared/FillTypes'],
    summary: 'FillTypes: List All Possible Types',
    description:
      'List Types: Use this method to retreive a list of possible options for the FillTypes type. Use the Id from oneof the returned elements on to make changes to elements in the Shared object space.',
    successDescription: 'Success',
  })
  .output(v.array(SharedFillTypesSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharedFillTypesTypeIdTypeId = os
  .route({
    method: 'GET',
    path: '/Shared/FillTypes/TypeId/{type_id}',
    tags: ['Shared/FillTypes'],
    summary: 'FillTypes: Get By Type Id',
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
  .output(SharedFillTypesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharedFillTypesId = os
  .route({
    method: 'GET',
    path: '/Shared/FillTypes/{id}',
    tags: ['Shared/FillTypes'],
    summary: 'FillTypes: Get by Id',
    description:
      'Get by Id: Use this method to retrieve a FillTypes object by its primary key (id)',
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
  .output(SharedFillTypesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharedGradientFillsId = os
  .route({
    method: 'GET',
    path: '/Shared/GradientFills/{id}',
    tags: ['Shared/GradientFills'],
    summary: 'GradientFills: Get by Id',
    description:
      'Get by Id: Use this method to retrieve a GradientFills object by its primary key (id)',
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
  .output(SharedGradientFillsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharedGradientStopsId = os
  .route({
    method: 'GET',
    path: '/Shared/GradientStops/{id}',
    tags: ['Shared/GradientStops'],
    summary: 'GradientStops: Get by Id',
    description:
      'Get by Id: Use this method to retrieve a GradientStops object by its primary key (id)',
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
  .output(SharedGradientStopsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharedImageFillsId = os
  .route({
    method: 'GET',
    path: '/Shared/ImageFills/{id}',
    tags: ['Shared/ImageFills'],
    summary: 'ImageFills: Get by Id',
    description:
      'Get by Id: Use this method to retrieve a ImageFills object by its primary key (id)',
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
  .output(SharedImageFillsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharedLineEndSizes = os
  .route({
    method: 'GET',
    path: '/Shared/LineEndSizes',
    tags: ['Shared/LineEndSizes'],
    summary: 'LineEndSizes: List All Possible Types',
    description:
      'List Types: Use this method to retreive a list of possible options for the LineEndSizes type. Use the Id from oneof the returned elements on to make changes to elements in the Shared object space.',
    successDescription: 'Success',
  })
  .output(v.array(SharedLineEndSizesSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharedLineEndSizesTypeIdTypeId = os
  .route({
    method: 'GET',
    path: '/Shared/LineEndSizes/TypeId/{type_id}',
    tags: ['Shared/LineEndSizes'],
    summary: 'LineEndSizes: Get By Type Id',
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
  .output(SharedLineEndSizesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharedLineEndSizesId = os
  .route({
    method: 'GET',
    path: '/Shared/LineEndSizes/{id}',
    tags: ['Shared/LineEndSizes'],
    summary: 'LineEndSizes: Get by Id',
    description:
      'Get by Id: Use this method to retrieve a LineEndSizes object by its primary key (id)',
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
  .output(SharedLineEndSizesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharedLineEndTypes = os
  .route({
    method: 'GET',
    path: '/Shared/LineEndTypes',
    tags: ['Shared/LineEndTypes'],
    summary: 'LineEndTypes: List All Possible Types',
    description:
      'List Types: Use this method to retreive a list of possible options for the LineEndTypes type. Use the Id from oneof the returned elements on to make changes to elements in the Shared object space.',
    successDescription: 'Success',
  })
  .output(v.array(SharedLineEndTypesSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharedLineEndTypesTypeIdTypeId = os
  .route({
    method: 'GET',
    path: '/Shared/LineEndTypes/TypeId/{type_id}',
    tags: ['Shared/LineEndTypes'],
    summary: 'LineEndTypes: Get By Type Id',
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
  .output(SharedLineEndTypesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharedLineEndTypesId = os
  .route({
    method: 'GET',
    path: '/Shared/LineEndTypes/{id}',
    tags: ['Shared/LineEndTypes'],
    summary: 'LineEndTypes: Get by Id',
    description:
      'Get by Id: Use this method to retrieve a LineEndTypes object by its primary key (id)',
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
  .output(SharedLineEndTypesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharedLinesId = os
  .route({
    method: 'GET',
    path: '/Shared/Lines/{id}',
    tags: ['Shared/Lines'],
    summary: 'Lines: Get by Id',
    description: 'Get by Id: Use this method to retrieve a Lines object by its primary key (id)',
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
  .output(SharedLinesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharedParagraphId = os
  .route({
    method: 'GET',
    path: '/Shared/Paragraph/{id}',
    tags: ['Shared/Paragraph'],
    summary: 'Paragraph: Get by Id',
    description:
      'Get by Id: Use this method to retrieve a Paragraph object by its primary key (id)',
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
  .output(SharedParagraphSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharedSolidFillsId = os
  .route({
    method: 'GET',
    path: '/Shared/SolidFills/{id}',
    tags: ['Shared/SolidFills'],
    summary: 'SolidFills: Get by Id',
    description:
      'Get by Id: Use this method to retrieve a SolidFills object by its primary key (id)',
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
  .output(SharedSolidFillsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharedTextId = os
  .route({
    method: 'GET',
    path: '/Shared/Text/{id}',
    tags: ['Shared/Text'],
    summary: 'Text: Get by Id',
    description: 'Get by Id: Use this method to retrieve a Text object by its primary key (id)',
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
  .output(SharedTextSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSharedTextContainerId = os
  .route({
    method: 'GET',
    path: '/Shared/TextContainer/{id}',
    tags: ['Shared/TextContainer'],
    summary: 'TextContainer: Get by Id',
    description:
      'Get by Id: Use this method to retrieve a TextContainer object by its primary key (id)',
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
  .output(SharedTextContainerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
