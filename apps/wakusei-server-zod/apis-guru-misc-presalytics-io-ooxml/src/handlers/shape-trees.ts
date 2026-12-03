import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ChildObjectsSchema,
  OoxmlDTOSchema,
  SlideShapeTreesDetailsSchema,
  SlideShapeTreesSchema,
} from '../components'

export const getShapeTreesChildObjectsId = os
  .route({
    method: 'GET',
    path: '/ShapeTrees/ChildObjects/{id}',
    tags: ['ShapeTrees'],
    summary: 'Slides: Get Dependent Objects Tree',
    description:
      'This endpoint is helpful for helping users and bots identify dependent objects to this Slide and retreive their corresponding metadata in order to make modifications to those objects in downstream operations.',
    successDescription: 'Success',
  })
  .input(z.object({ id: z.uuid() }))
  .output(z.array(ChildObjectsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShapeTreesDetailsId = os
  .route({
    method: 'GET',
    path: '/ShapeTrees/Details/{id}',
    tags: ['ShapeTrees'],
    summary: 'Slides: Get Details',
    description: 'Returns object metadata and information about relative dependent objects ',
    successDescription: 'Success',
  })
  .input(z.object({ id: z.uuid() }))
  .output(SlideShapeTreesDetailsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShapeTreesOpenOfficeXmlId = os
  .route({
    method: 'GET',
    path: '/ShapeTrees/OpenOfficeXml/{id}',
    tags: ['ShapeTrees'],
    summary: 'Slides: Get Underlying Xml',
    description:
      'Return the subset of the xml content from within the latest edited version of the OpenXmlDocument from this Slide object.  The returned xml data conforms to the [Ecma-376 standard](http://www.ecma-international.org/publications/standards/Ecma-376.htm).  Use this endpoint a starting point for building client-side extensions that modify Presalytics widgets containing Slide objects.',
    successDescription: 'Success',
  })
  .input(z.object({ id: z.uuid(), updated: z.stringbool().default(true).exactOptional() }))
  .output(OoxmlDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putShapeTreesOpenOfficeXmlId = os
  .route({
    method: 'PUT',
    path: '/ShapeTrees/OpenOfficeXml/{id}',
    tags: ['ShapeTrees'],
    summary: 'Slides: Modify Underlying Xml',
    description:
      'Directly eidt the underlying xml of a Slide object within an OpenOpenXml (e.g. Excel, Powerpoint) document. This endpoint will validatate the submitted xml against the [Ecma-376 standard](http://www.ecma-international.org/publications/standards/Ecma-376.htm) prior to saving modification.  Invalid xml will rejected by this endpoint and a (hopefully) helpful error message will be returned.  Use this endpoint for client-side automation of modifications ot Slide objects.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.string(),
      openOfficeXml: z.string().nullable().exactOptional(),
      type: z.string().nullable().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShapeTreesSvgId = os
  .route({
    method: 'GET',
    path: '/ShapeTrees/Svg/{id}',
    tags: ['ShapeTrees'],
    summary: 'Slides: Get Svg file',
    description:
      'This endpoint is helpful for rending this Slide as an svg or image object that can then be rendered in a story, dashboard or website.',
    successDescription: 'Returns an svg formatted-image of this object.',
  })
  .input(z.object({ id: z.uuid(), use_cache: z.stringbool().default(false).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShapeTreesId = os
  .route({
    method: 'GET',
    path: '/ShapeTrees/{id}',
    tags: ['ShapeTrees'],
    summary: 'ShapeTrees: Get by Id',
    description:
      'Get by Id: Use this method to retrieve a ShapeTrees object by its primary key (id)',
    successDescription: 'Success',
  })
  .input(z.object({ id: z.uuid().meta({ description: 'An Id of the respository DTO elemennt' }) }))
  .output(SlideShapeTreesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
