import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ id: type('string.uuid') }))
  .output(type(ChildObjectsSchema).array())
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
  .input(type({ id: type('string.uuid') }))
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
    type({
      id: type('string.uuid'),
      'updated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    type({
      id: type('string'),
      'openOfficeXml?': type('string | null'),
      'type?': type('string | null'),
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
    type({
      id: type('string.uuid'),
      'use_cache?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
  .input(type({ id: type('string.uuid').describe('An Id of the respository DTO elemennt') }))
  .output(SlideConnectorSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
