import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ChildObjectsSchema,
  OoxmlDTOSchema,
  SlideConnectorDetailsSchema,
  SlideConnectorSchema,
} from '../components'

export const getConnectionShapesChildObjectsId = os
  .route({
    method: 'GET',
    path: '/ConnectionShapes/ChildObjects/{id}',
    tags: ['ConnectionShapes'],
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

export const getConnectionShapesDetailsId = os
  .route({
    method: 'GET',
    path: '/ConnectionShapes/Details/{id}',
    tags: ['ConnectionShapes'],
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
  .output(SlideConnectorDetailsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConnectionShapesOpenOfficeXmlId = os
  .route({
    method: 'GET',
    path: '/ConnectionShapes/OpenOfficeXml/{id}',
    tags: ['ConnectionShapes'],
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

export const putConnectionShapesOpenOfficeXmlId = os
  .route({
    method: 'PUT',
    path: '/ConnectionShapes/OpenOfficeXml/{id}',
    tags: ['ConnectionShapes'],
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

export const getConnectionShapesSvgId = os
  .route({
    method: 'GET',
    path: '/ConnectionShapes/Svg/{id}',
    tags: ['ConnectionShapes'],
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

export const getConnectionShapesId = os
  .route({
    method: 'GET',
    path: '/ConnectionShapes/{id}',
    tags: ['ConnectionShapes'],
    summary: 'ConnectionShapes: Get by Id',
    description:
      'Get by Id: Use this method to retrieve a ConnectionShapes object by its primary key (id)',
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
  .output(SlideConnectorSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
