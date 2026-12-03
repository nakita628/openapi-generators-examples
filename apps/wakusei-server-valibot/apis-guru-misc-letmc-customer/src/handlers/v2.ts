import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      shortName: v.string(),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      count: v.pipe(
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
  .output(BranchModelResultsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CustomerShortNameBranchBranchesBranchID = os
  .route({
    method: 'GET',
    path: '/v2/customer/{shortName}/branch/branches/{branchID}',
    tags: ['BranchController'],
    summary: 'Get a specific branch given its unique Object ID (OID)',
  })
  .input(v.object({ shortName: v.string(), branchID: v.string() }))
  .output(BranchModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CustomerShortNameLandlordAccounting = os
  .route({
    method: 'GET',
    path: '/v2/customer/{shortName}/landlord/accounting',
    tags: ['LandlordController'],
    summary: 'Get the accounting details for the landlord.',
  })
  .input(v.object({ shortName: v.string(), token: v.string() }))
  .output(LandlordAccountingModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CustomerShortNameLandlordDocument = os
  .route({
    method: 'GET',
    path: '/v2/customer/{shortName}/landlord/document',
    tags: ['LandlordController'],
    summary: 'Download a Document',
  })
  .input(v.object({ shortName: v.string(), token: v.string(), ID: v.string() }))
  .output(ObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CustomerShortNameLandlordInventory = os
  .route({
    method: 'GET',
    path: '/v2/customer/{shortName}/landlord/inventory',
    tags: ['LandlordController'],
    summary: 'Generate a Inventory PDF for a tenancy',
  })
  .input(v.object({ shortName: v.string(), token: v.string(), tenancyID: v.string() }))
  .output(ObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CustomerShortNameLandlordInvoice = os
  .route({
    method: 'GET',
    path: '/v2/customer/{shortName}/landlord/invoice',
    tags: ['LandlordController'],
    summary: 'Get an invoice pdf belonging to the landlord.',
  })
  .input(v.object({ shortName: v.string(), token: v.string(), invoiceID: v.string() }))
  .output(ObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CustomerShortNameLandlordLandlordcrmentries = os
  .route({
    method: 'GET',
    path: '/v2/customer/{shortName}/landlord/landlordcrmentries',
    tags: ['LandlordController'],
    summary: "Retrieve landlord's CRM ID",
  })
  .input(v.object({ shortName: v.string(), token: v.string() }))
  .output(v.array(LandlordCrmEntrySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CustomerShortNameLandlordMaintenance = os
  .route({
    method: 'GET',
    path: '/v2/customer/{shortName}/landlord/maintenance',
    tags: ['LandlordController'],
    summary: 'Get Active maintenance jobs.',
  })
  .input(v.object({ shortName: v.string(), token: v.string() }))
  .output(LandlordMaintenanceModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CustomerShortNameLandlordProfitloss = os
  .route({
    method: 'GET',
    path: '/v2/customer/{shortName}/landlord/profitloss',
    tags: ['LandlordController'],
    summary: 'Generate a Profit and Loss Report',
  })
  .input(v.object({ shortName: v.string(), token: v.string() }))
  .output(LandlordProfitLossModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CustomerShortNameLandlordRentarrears = os
  .route({
    method: 'GET',
    path: '/v2/customer/{shortName}/landlord/rentarrears',
    tags: ['LandlordController'],
    summary: 'Rent Arrears',
  })
  .input(v.object({ shortName: v.string(), token: v.string() }))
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
    v.object({
      shortName: v.string(),
      token: v.string(),
      yearEnd: v.pipe(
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
  .output(ObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CustomerShortNameLandlordSettings = os
  .route({
    method: 'GET',
    path: '/v2/customer/{shortName}/landlord/settings',
    tags: ['LandlordController'],
    summary: 'Get contact details of all linked landlords.',
  })
  .input(v.object({ shortName: v.string(), token: v.string() }))
  .output(LandlordSettingsModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CustomerShortNameLandlordSummary = os
  .route({
    method: 'GET',
    path: '/v2/customer/{shortName}/landlord/summary',
    tags: ['LandlordController'],
    summary: 'Get the summary details for the landlord.',
  })
  .input(v.object({ shortName: v.string(), token: v.string() }))
  .output(LandlordSummaryModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CustomerShortNameLandlordTenancy = os
  .route({
    method: 'GET',
    path: '/v2/customer/{shortName}/landlord/tenancy',
    tags: ['LandlordController'],
    summary: 'Get tenancy details.',
  })
  .input(v.object({ shortName: v.string(), token: v.string(), tenancyID: v.string() }))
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
    v.object({
      shortName: v.string(),
      token: v.string(),
      tenancyID: v.string(),
      name: v.string(),
      notes: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CustomerShortNameLandlordTenancyagreement = os
  .route({
    method: 'GET',
    path: '/v2/customer/{shortName}/landlord/tenancyagreement',
    tags: ['LandlordController'],
    summary: 'Generate a Tenancy Agreement Copy (PDF)',
  })
  .input(v.object({ shortName: v.string(), token: v.string(), tenancyID: v.string() }))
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
    v.object({
      shortName: v.string(),
      token: v.string(),
      photoID: v.string(),
      width: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      height: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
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
    v.object({
      shortName: v.string(),
      propertyID: v.string(),
      token: v.string(),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      count: v.pipe(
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
  .output(LandlordPhotoModelResultsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CustomerShortNameSession = os
  .route({
    method: 'GET',
    path: '/v2/customer/{shortName}/session',
    tags: ['SessionController'],
    summary: 'Gets information about the currently logged on customer.',
  })
  .input(v.object({ shortName: v.string(), token: v.string() }))
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2CustomerShortNameSession = os
  .route({
    method: 'POST',
    path: '/v2/customer/{shortName}/session',
    tags: ['SessionController'],
    summary: 'Login as a customer given their username and password.',
  })
  .input(v.object({ shortName: v.string(), username: v.string(), password: v.string() }))
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2CustomerShortNameSession = os
  .route({
    method: 'DELETE',
    path: '/v2/customer/{shortName}/session',
    tags: ['SessionController'],
    summary: 'Logout a customer previously logged in via the Login endpoint.',
    successStatus: 204,
  })
  .input(v.object({ shortName: v.string(), token: v.string() }))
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
    v.object({
      shortName: v.string(),
      email: v.string(),
      title: v.string(),
      forename: v.string(),
      surname: v.string(),
      propertyAddress: v.string(),
      contactDetails: v.string(),
      branchID: v.optional(v.string()),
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
    v.object({
      shortName: v.string(),
      token: v.string(),
      oldPassword: v.string(),
      newPassword: v.string(),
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
  .input(v.object({ shortName: v.string(), email: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
