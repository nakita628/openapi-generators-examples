import { os } from '@orpc/server'
import { type } from 'arktype'

export const getHubBusinessGroupsIdMenus = os
  .route({
    method: 'GET',
    path: '/hub/business-groups/{Id}/menus',
    description:
      'Returns predefined folders and workbooks of the Hub for all the spaces of the business group',
    successDescription: 'menus tree of the hub/box',
  })
  .input(type({ Id: type('string') }))
  .output(
    type({
      'Menus?': type(type({ 'Class?': 'string', 'Id?': 'string', 'Name?': 'string' })).array(),
      'SpaceId?': 'string',
      'SpaceName?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postHubDocuments = os
  .route({
    method: 'POST',
    path: '/hub/documents',
    description:
      'Add a document (this document is analyzed to be saved in the correct folder and correct space)',
    successStatus: 201,
    successDescription: 'Id of documents created',
  })
  .input(
    type({
      'Accounting?': type({
        'AccountedOn?': 'string',
        'Workbook?':
          "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
        'YearMonth?': 'string',
      }),
      'AddContractAllowed?': 'boolean',
      'Author?': 'string',
      'Comment?': 'string',
      'Date?': 'string',
      File: type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
      Title: 'string',
    }),
  )
  .output(type({ 'Id?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHubMenus = os
  .route({
    method: 'GET',
    path: '/hub/menus',
    description: 'Returns predefined folders and workbooks of the Hub for all the spaces',
    successDescription: 'menus tree of the hub/box',
  })
  .output(
    type({
      'Menus?': type(type({ 'Class?': 'string', 'Id?': 'string', 'Name?': 'string' })).array(),
      'SpaceId?': 'string',
      'SpaceName?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHubMenusAll = os
  .route({
    method: 'GET',
    path: '/hub/menus/all',
    description:
      'Returns predefined folders and workbooks of the Hub for all the spaces and customer spaces',
    successDescription: 'menus tree of the hub',
  })
  .output(
    type({
      'BusinessGroup?': type({ 'Id?': 'string', 'Name?': 'string' }),
      'Menus?': type(type({ 'Class?': 'string', 'Id?': 'string', 'Name?': 'string' })).array(),
      'SpaceId?': 'string',
      'SpaceName?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postHubPayslips = os
  .route({
    method: 'POST',
    path: '/hub/payslips',
    description:
      'Add a payslip (this document is analyzed to be saved in the correct folder and correct space)',
    successStatus: 201,
    successDescription: 'Id of documents created',
  })
  .input(
    type({
      'Accounting?': type({
        'AccountedOn?': 'string',
        'Workbook?':
          "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
        'YearMonth?': 'string',
      }),
      'AddContractAllowed?': 'boolean',
      'Author?': 'string',
      'Comment?': 'string',
      'Date?': 'string',
      File: type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
      Title: 'string',
    }),
  )
  .output(type({ 'Id?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postHubSpacesSpaceIdDocuments = os
  .route({
    method: 'POST',
    path: '/hub/spaces/{spaceId}/documents',
    description:
      'Add a document in a space (this document is analyzed to be saved in the correct folder)',
    successStatus: 201,
    successDescription: 'Id of documents created',
  })
  .input(
    type({
      spaceId: type('string'),
      'Accounting?': type({
        'AccountedOn?': 'string',
        'Workbook?':
          "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
        'YearMonth?': 'string',
      }),
      'Author?': type('string'),
      'Code?': type('string'),
      'Comment?': type('string'),
      'Date?': type('string'),
      File: type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
      Title: type('string'),
    }),
  )
  .output(type({ 'Id?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHubSpacesSpaceIdMenus = os
  .route({
    method: 'GET',
    path: '/hub/spaces/{spaceId}/menus',
    description: 'Returns predefined folders and workbooks of the Hub for the space',
    successDescription: 'menus of the hub',
  })
  .input(type({ spaceId: type('string') }))
  .output(
    type({
      'Folders?': type(type({ 'Id?': 'string', 'Name?': 'string' })).array(),
      'Workbooks?': 'string[]',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postHubSpacesSpaceIdPayslips = os
  .route({
    method: 'POST',
    path: '/hub/spaces/{spaceId}/payslips',
    description:
      'Add a payslip in a space (this document is analyzed to be saved in the correct folder)',
    successStatus: 201,
    successDescription: 'Id of documents created',
  })
  .input(
    type({
      spaceId: type('string'),
      'Accounting?': type({
        'AccountedOn?': 'string',
        'Workbook?':
          "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
        'YearMonth?': 'string',
      }),
      'Author?': type('string'),
      'Code?': type('string'),
      'Comment?': type('string'),
      'Date?': type('string'),
      File: type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
      Title: type('string'),
    }),
  )
  .output(type({ 'Id?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
