import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ChildObjectsSchema,
  OoxmlDTOSchema,
  SharedPicturesDetailsSchema,
  SharedPicturesSchema,
} from '../components'

export const getImagesChildObjectsId = os
  .route({
    method: 'GET',
    path: '/Images/ChildObjects/{id}',
    tags: ['Images'],
    summary: 'Shared: Get Dependent Objects Tree',
    description:
      'This endpoint is helpful for helping users and bots identify dependent objects to this Shared and retreive their corresponding metadata in order to make modifications to those objects in downstream operations.',
    successDescription: 'Success',
  })
  .input(type({ id: type('string.uuid') }))
  .output(type(ChildObjectsSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getImagesDetailsId = os
  .route({
    method: 'GET',
    path: '/Images/Details/{id}',
    tags: ['Images'],
    summary: 'Shared: Get Details',
    description: 'Returns object metadata and information about relative dependent objects ',
    successDescription: 'Success',
  })
  .input(type({ id: type('string.uuid') }))
  .output(SharedPicturesDetailsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putImagesGetImageId = os
  .route({
    method: 'PUT',
    path: '/Images/GetImage/{Id}',
    tags: ['Images'],
    summary: 'Image: Download Image',
    description: 'Download Images extracted from Ooxml Documents',
    successDescription: 'Success',
  })
  .input(type({ Id: type('string.uuid').describe('The Image Id') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getImagesOpenOfficeXmlId = os
  .route({
    method: 'GET',
    path: '/Images/OpenOfficeXml/{id}',
    tags: ['Images'],
    summary: 'Shared: Get Underlying Xml',
    description:
      'Return the subset of the xml content from within the latest edited version of the OpenXmlDocument from this Shared object.  The returned xml data conforms to the [Ecma-376 standard](http://www.ecma-international.org/publications/standards/Ecma-376.htm).  Use this endpoint a starting point for building client-side extensions that modify Presalytics widgets containing Shared objects.',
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

export const putImagesOpenOfficeXmlId = os
  .route({
    method: 'PUT',
    path: '/Images/OpenOfficeXml/{id}',
    tags: ['Images'],
    summary: 'Shared: Modify Underlying Xml',
    description:
      'Directly eidt the underlying xml of a Shared object within an OpenOpenXml (e.g. Excel, Powerpoint) document. This endpoint will validatate the submitted xml against the [Ecma-376 standard](http://www.ecma-international.org/publications/standards/Ecma-376.htm) prior to saving modification.  Invalid xml will rejected by this endpoint and a (hopefully) helpful error message will be returned.  Use this endpoint for client-side automation of modifications ot Shared objects.',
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

export const getImagesSvgId = os
  .route({
    method: 'GET',
    path: '/Images/Svg/{id}',
    tags: ['Images'],
    summary: 'Shared: Get Svg file',
    description:
      'This endpoint is helpful for rending this Shared as an svg or image object that can then be rendered in a story, dashboard or website.',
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

export const getImagesId = os
  .route({
    method: 'GET',
    path: '/Images/{id}',
    tags: ['Images'],
    summary: 'Images: Get by Id',
    description: 'Get by Id: Use this method to retrieve a Images object by its primary key (id)',
    successDescription: 'Success',
  })
  .input(type({ id: type('string.uuid').describe('An Id of the respository DTO elemennt') }))
  .output(SharedPicturesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
