import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ChildObjectsSchema,
  OoxmlDTOSchema,
  TableBordersSchema,
  TableCellsSchema,
  TableColumnsSchema,
  TableRowsSchema,
  TableTableDataDTOSchema,
  TableTablesDetailsSchema,
  TableTablesSchema,
} from '../components'

export const getTablesBordersId = os
  .route({
    method: 'GET',
    path: '/Tables/Borders/{id}',
    tags: ['Tables/Borders'],
    summary: 'Borders: Get by Id',
    description: 'Get by Id: Use this method to retrieve a Borders object by its primary key (id)',
    successDescription: 'Success',
  })
  .input(type({ id: type('string.uuid') }))
  .output(TableBordersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTablesCellsId = os
  .route({
    method: 'GET',
    path: '/Tables/Cells/{id}',
    tags: ['Tables/Cells'],
    summary: 'Cells: Get by Id',
    description: 'Get by Id: Use this method to retrieve a Cells object by its primary key (id)',
    successDescription: 'Success',
  })
  .input(type({ id: type('string.uuid') }))
  .output(TableCellsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTablesChildObjectsId = os
  .route({
    method: 'GET',
    path: '/Tables/ChildObjects/{id}',
    tags: ['Tables'],
    summary: 'Tables: Get Dependent Objects Tree',
    description:
      'This endpoint is helpful for helping users and bots identify dependent objects to this Table and retreive their corresponding metadata in order to make modifications to those objects in downstream operations.',
    successDescription: 'Success',
  })
  .input(type({ id: type('string.uuid') }))
  .output(type(ChildObjectsSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTablesColumnsId = os
  .route({
    method: 'GET',
    path: '/Tables/Columns/{id}',
    tags: ['Tables/Columns'],
    summary: 'Columns: Get by Id',
    description: 'Get by Id: Use this method to retrieve a Columns object by its primary key (id)',
    successDescription: 'Success',
  })
  .input(type({ id: type('string.uuid') }))
  .output(TableColumnsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTablesDetailsId = os
  .route({
    method: 'GET',
    path: '/Tables/Details/{id}',
    tags: ['Tables'],
    summary: 'Tables: Get Details',
    description: 'Returns object metadata and information about relative dependent objects ',
    successDescription: 'Success',
  })
  .input(type({ id: type('string.uuid') }))
  .output(TableTablesDetailsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTablesOpenOfficeXmlId = os
  .route({
    method: 'GET',
    path: '/Tables/OpenOfficeXml/{id}',
    tags: ['Tables'],
    summary: 'Tables: Get Underlying Xml',
    description:
      'Return the subset of the xml content from within the latest edited version of the OpenXmlDocument from this Table object.  The returned xml data conforms to the [Ecma-376 standard](http://www.ecma-international.org/publications/standards/Ecma-376.htm).  Use this endpoint a starting point for building client-side extensions that modify Presalytics widgets containing Table objects.',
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

export const putTablesOpenOfficeXmlId = os
  .route({
    method: 'PUT',
    path: '/Tables/OpenOfficeXml/{id}',
    tags: ['Tables'],
    summary: 'Tables: Modify Underlying Xml',
    description:
      'Directly eidt the underlying xml of a Table object within an OpenOpenXml (e.g. Excel, Powerpoint) document. This endpoint will validatate the submitted xml against the [Ecma-376 standard](http://www.ecma-international.org/publications/standards/Ecma-376.htm) prior to saving modification.  Invalid xml will rejected by this endpoint and a (hopefully) helpful error message will be returned.  Use this endpoint for client-side automation of modifications ot Table objects.',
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

export const getTablesRowsId = os
  .route({
    method: 'GET',
    path: '/Tables/Rows/{id}',
    tags: ['Tables/Rows'],
    summary: 'Rows: Get by Id',
    description: 'Get by Id: Use this method to retrieve a Rows object by its primary key (id)',
    successDescription: 'Success',
  })
  .input(type({ id: type('string.uuid') }))
  .output(TableRowsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTablesSvgId = os
  .route({
    method: 'GET',
    path: '/Tables/Svg/{id}',
    tags: ['Tables'],
    summary: 'Tables: Get Svg file',
    description:
      'This endpoint is helpful for rending this Table as an svg or image object that can then be rendered in a story, dashboard or website.',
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

export const getTablesTableUpdateId = os
  .route({
    method: 'GET',
    path: '/Tables/TableUpdate/{id}',
    tags: ['Tables'],
    summary: 'Table: Get Table Data',
    description:
      'Gets a TabletDataDTO object, usually used for downstream updates to table content',
    successDescription: 'Success',
  })
  .input(type({ id: type('string.uuid').describe('') }))
  .output(TableTableDataDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTablesTableUpdateId = os
  .route({
    method: 'PUT',
    path: '/Tables/TableUpdate/{id}',
    tags: ['Tables'],
    summary: 'Tables: Update Table Data',
    description:
      'Simplifies table update by allowing users to supply strings to table cells  via TableDataDTO',
    successDescription: 'Success',
  })
  .input(
    type({
      id: type('string'),
      'tableData?': type('string[][] | null'),
      'tableId?': type('string.uuid'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTablesId = os
  .route({
    method: 'GET',
    path: '/Tables/{id}',
    tags: ['Tables'],
    summary: 'Tables: Get by Id',
    description: 'Get by Id: Use this method to retrieve a Tables object by its primary key (id)',
    successDescription: 'Success',
  })
  .input(type({ id: type('string.uuid').describe('An Id of the respository DTO elemennt') }))
  .output(TableTablesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
