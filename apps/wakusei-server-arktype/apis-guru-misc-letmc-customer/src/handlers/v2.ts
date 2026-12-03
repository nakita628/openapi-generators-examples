import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  BranchModelResultsSchema,
  BranchModelSchema,
  LandlordAccountingModelSchema,
  LandlordCrmEntrySchema,
  LandlordMaintenanceModelSchema,
  LandlordPhotoModelResultsSchema,
  LandlordProfitLossModelSchema,
  LandlordRentArrearsModelSchema,
  LandlordSettingsModelSchema,
  LandlordSummaryModelSchema,
  LandlordTenancyModelSchema,
  ObjectSchema,
} from '../components'

export const getV2CustomerShortNameBranchBranches = os
  .route({
    method: 'GET',
    path: '/v2/customer/{shortName}/branch/branches',
    tags: ['BranchController'],
    summary: 'All branches defined for a company',
  })
  .input(
    type({
      shortName: type('string'),
      offset: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      count: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(BranchModelResultsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CustomerShortNameBranchBranchesBranchID = os
  .route({
    method: 'GET',
    path: '/v2/customer/{shortName}/branch/branches/{branchID}',
    tags: ['BranchController'],
    summary: 'Get a specific branch given its unique Object ID (OID)',
  })
  .input(type({ shortName: type('string'), branchID: type('string') }))
  .output(BranchModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CustomerShortNameLandlordAccounting = os
  .route({
    method: 'GET',
    path: '/v2/customer/{shortName}/landlord/accounting',
    tags: ['LandlordController'],
    summary: 'Get the accounting details for the landlord.',
  })
  .input(type({ shortName: type('string'), token: type('string') }))
  .output(LandlordAccountingModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CustomerShortNameLandlordDocument = os
  .route({
    method: 'GET',
    path: '/v2/customer/{shortName}/landlord/document',
    tags: ['LandlordController'],
    summary: 'Download a Document',
  })
  .input(type({ shortName: type('string'), token: type('string'), ID: type('string') }))
  .output(ObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CustomerShortNameLandlordInventory = os
  .route({
    method: 'GET',
    path: '/v2/customer/{shortName}/landlord/inventory',
    tags: ['LandlordController'],
    summary: 'Generate a Inventory PDF for a tenancy',
  })
  .input(type({ shortName: type('string'), token: type('string'), tenancyID: type('string') }))
  .output(ObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CustomerShortNameLandlordInvoice = os
  .route({
    method: 'GET',
    path: '/v2/customer/{shortName}/landlord/invoice',
    tags: ['LandlordController'],
    summary: 'Get an invoice pdf belonging to the landlord.',
  })
  .input(type({ shortName: type('string'), token: type('string'), invoiceID: type('string') }))
  .output(ObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CustomerShortNameLandlordLandlordcrmentries = os
  .route({
    method: 'GET',
    path: '/v2/customer/{shortName}/landlord/landlordcrmentries',
    tags: ['LandlordController'],
    summary: "Retrieve landlord's CRM ID",
  })
  .input(type({ shortName: type('string'), token: type('string') }))
  .output(type(LandlordCrmEntrySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CustomerShortNameLandlordMaintenance = os
  .route({
    method: 'GET',
    path: '/v2/customer/{shortName}/landlord/maintenance',
    tags: ['LandlordController'],
    summary: 'Get Active maintenance jobs.',
  })
  .input(type({ shortName: type('string'), token: type('string') }))
  .output(LandlordMaintenanceModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CustomerShortNameLandlordProfitloss = os
  .route({
    method: 'GET',
    path: '/v2/customer/{shortName}/landlord/profitloss',
    tags: ['LandlordController'],
    summary: 'Generate a Profit and Loss Report',
  })
  .input(type({ shortName: type('string'), token: type('string') }))
  .output(LandlordProfitLossModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CustomerShortNameLandlordRentarrears = os
  .route({
    method: 'GET',
    path: '/v2/customer/{shortName}/landlord/rentarrears',
    tags: ['LandlordController'],
    summary: 'Rent Arrears',
  })
  .input(type({ shortName: type('string'), token: type('string') }))
  .output(LandlordRentArrearsModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CustomerShortNameLandlordSas = os
  .route({
    method: 'GET',
    path: '/v2/customer/{shortName}/landlord/sas',
    tags: ['LandlordController'],
    summary: 'Generate a Self Assessment Tax Report',
  })
  .input(
    type({
      shortName: type('string'),
      token: type('string'),
      yearEnd: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(ObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CustomerShortNameLandlordSettings = os
  .route({
    method: 'GET',
    path: '/v2/customer/{shortName}/landlord/settings',
    tags: ['LandlordController'],
    summary: 'Get contact details of all linked landlords.',
  })
  .input(type({ shortName: type('string'), token: type('string') }))
  .output(LandlordSettingsModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CustomerShortNameLandlordSummary = os
  .route({
    method: 'GET',
    path: '/v2/customer/{shortName}/landlord/summary',
    tags: ['LandlordController'],
    summary: 'Get the summary details for the landlord.',
  })
  .input(type({ shortName: type('string'), token: type('string') }))
  .output(LandlordSummaryModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CustomerShortNameLandlordTenancy = os
  .route({
    method: 'GET',
    path: '/v2/customer/{shortName}/landlord/tenancy',
    tags: ['LandlordController'],
    summary: 'Get tenancy details.',
  })
  .input(type({ shortName: type('string'), token: type('string'), tenancyID: type('string') }))
  .output(LandlordTenancyModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2CustomerShortNameLandlordTenancyMaintenancePreference = os
  .route({
    method: 'POST',
    path: '/v2/customer/{shortName}/landlord/tenancy/maintenance/preference',
    tags: ['LandlordController'],
    summary: 'Post tenancy maintenance preferences:-',
  })
  .input(
    type({
      shortName: type('string'),
      token: type('string'),
      tenancyID: type('string'),
      name: type('string'),
      notes: type('string'),
    }),
  )
  .output(type('string'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CustomerShortNameLandlordTenancyagreement = os
  .route({
    method: 'GET',
    path: '/v2/customer/{shortName}/landlord/tenancyagreement',
    tags: ['LandlordController'],
    summary: 'Generate a Tenancy Agreement Copy (PDF)',
  })
  .input(type({ shortName: type('string'), token: type('string'), tenancyID: type('string') }))
  .output(ObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CustomerShortNamePhotoDownload = os
  .route({
    method: 'GET',
    path: '/v2/customer/{shortName}/photo/download',
    tags: ['PhotoController'],
    summary: 'Downloads the photo of a property given the photo ID.',
  })
  .input(
    type({
      shortName: type('string'),
      token: type('string'),
      photoID: type('string'),
      'width?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'height?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(ObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CustomerShortNamePropertyPropertyIDPhotos = os
  .route({
    method: 'GET',
    path: '/v2/customer/{shortName}/property/{propertyID}/photos',
    tags: ['PropertyController'],
    summary: 'A collection showing all the photos linked to a specific block, property or room',
  })
  .input(
    type({
      shortName: type('string'),
      propertyID: type('string'),
      token: type('string'),
      offset: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      count: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(LandlordPhotoModelResultsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CustomerShortNameSession = os
  .route({
    method: 'GET',
    path: '/v2/customer/{shortName}/session',
    tags: ['SessionController'],
    summary: 'Gets information about the currently logged on customer.',
  })
  .input(type({ shortName: type('string'), token: type('string') }))
  .output(type('string'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2CustomerShortNameSession = os
  .route({
    method: 'POST',
    path: '/v2/customer/{shortName}/session',
    tags: ['SessionController'],
    summary: 'Login as a customer given their username and password.',
  })
  .input(type({ shortName: type('string'), username: type('string'), password: type('string') }))
  .output(type('string'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2CustomerShortNameSession = os
  .route({
    method: 'DELETE',
    path: '/v2/customer/{shortName}/session',
    tags: ['SessionController'],
    summary: 'Logout a customer previously logged in via the Login endpoint.',
    successStatus: 204,
  })
  .input(type({ shortName: type('string'), token: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2CustomerShortNameSessionCreatelandlordlogin = os
  .route({
    method: 'POST',
    path: '/v2/customer/{shortName}/session/createlandlordlogin',
    tags: ['SessionController'],
    summary: 'Send a request to the in-tray to create a landlord login.',
    successStatus: 204,
  })
  .input(
    type({
      shortName: type('string'),
      email: type('string'),
      title: type('string'),
      forename: type('string'),
      surname: type('string'),
      propertyAddress: type('string'),
      contactDetails: type('string'),
      'branchID?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2CustomerShortNameSessionPassword = os
  .route({
    method: 'PUT',
    path: '/v2/customer/{shortName}/session/password',
    tags: ['SessionController'],
    summary: 'Change the password of a customer given their existing and new password.',
    successStatus: 204,
  })
  .input(
    type({
      shortName: type('string'),
      token: type('string'),
      oldPassword: type('string'),
      newPassword: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2CustomerShortNameSessionResetpassword = os
  .route({
    method: 'POST',
    path: '/v2/customer/{shortName}/session/resetpassword',
    tags: ['SessionController'],
    summary: "Reset the customer's password. An email will be sent out to reset.",
    successStatus: 204,
  })
  .input(type({ shortName: type('string'), email: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
