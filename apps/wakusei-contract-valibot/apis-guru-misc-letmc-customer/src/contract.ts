import { oc } from '@orpc/contract'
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
} from './components'

export const contract = {
  getV2CustomerShortNameBranchBranches: oc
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
    .output(BranchModelResultsSchema),
  getV2CustomerShortNameBranchBranchesBranchID: oc
    .route({
      method: 'GET',
      path: '/v2/customer/{shortName}/branch/branches/{branchID}',
      tags: ['BranchController'],
      summary: 'Get a specific branch given its unique Object ID (OID)',
    })
    .input(v.object({ shortName: v.string(), branchID: v.string() }))
    .output(BranchModelSchema),
  getV2CustomerShortNameLandlordAccounting: oc
    .route({
      method: 'GET',
      path: '/v2/customer/{shortName}/landlord/accounting',
      tags: ['LandlordController'],
      summary: 'Get the accounting details for the landlord.',
    })
    .input(v.object({ shortName: v.string(), token: v.string() }))
    .output(LandlordAccountingModelSchema),
  getV2CustomerShortNameLandlordDocument: oc
    .route({
      method: 'GET',
      path: '/v2/customer/{shortName}/landlord/document',
      tags: ['LandlordController'],
      summary: 'Download a Document',
    })
    .input(v.object({ shortName: v.string(), token: v.string(), ID: v.string() }))
    .output(ObjectSchema),
  getV2CustomerShortNameLandlordInventory: oc
    .route({
      method: 'GET',
      path: '/v2/customer/{shortName}/landlord/inventory',
      tags: ['LandlordController'],
      summary: 'Generate a Inventory PDF for a tenancy',
    })
    .input(v.object({ shortName: v.string(), token: v.string(), tenancyID: v.string() }))
    .output(ObjectSchema),
  getV2CustomerShortNameLandlordInvoice: oc
    .route({
      method: 'GET',
      path: '/v2/customer/{shortName}/landlord/invoice',
      tags: ['LandlordController'],
      summary: 'Get an invoice pdf belonging to the landlord.',
    })
    .input(v.object({ shortName: v.string(), token: v.string(), invoiceID: v.string() }))
    .output(ObjectSchema),
  getV2CustomerShortNameLandlordLandlordcrmentries: oc
    .route({
      method: 'GET',
      path: '/v2/customer/{shortName}/landlord/landlordcrmentries',
      tags: ['LandlordController'],
      summary: "Retrieve landlord's CRM ID",
    })
    .input(v.object({ shortName: v.string(), token: v.string() }))
    .output(v.array(LandlordCrmEntrySchema)),
  getV2CustomerShortNameLandlordMaintenance: oc
    .route({
      method: 'GET',
      path: '/v2/customer/{shortName}/landlord/maintenance',
      tags: ['LandlordController'],
      summary: 'Get Active maintenance jobs.',
    })
    .input(v.object({ shortName: v.string(), token: v.string() }))
    .output(LandlordMaintenanceModelSchema),
  getV2CustomerShortNameLandlordProfitloss: oc
    .route({
      method: 'GET',
      path: '/v2/customer/{shortName}/landlord/profitloss',
      tags: ['LandlordController'],
      summary: 'Generate a Profit and Loss Report',
    })
    .input(v.object({ shortName: v.string(), token: v.string() }))
    .output(LandlordProfitLossModelSchema),
  getV2CustomerShortNameLandlordRentarrears: oc
    .route({
      method: 'GET',
      path: '/v2/customer/{shortName}/landlord/rentarrears',
      tags: ['LandlordController'],
      summary: 'Rent Arrears',
    })
    .input(v.object({ shortName: v.string(), token: v.string() }))
    .output(LandlordRentArrearsModelSchema),
  getV2CustomerShortNameLandlordSas: oc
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
    .output(ObjectSchema),
  getV2CustomerShortNameLandlordSettings: oc
    .route({
      method: 'GET',
      path: '/v2/customer/{shortName}/landlord/settings',
      tags: ['LandlordController'],
      summary: 'Get contact details of all linked landlords.',
    })
    .input(v.object({ shortName: v.string(), token: v.string() }))
    .output(LandlordSettingsModelSchema),
  getV2CustomerShortNameLandlordSummary: oc
    .route({
      method: 'GET',
      path: '/v2/customer/{shortName}/landlord/summary',
      tags: ['LandlordController'],
      summary: 'Get the summary details for the landlord.',
    })
    .input(v.object({ shortName: v.string(), token: v.string() }))
    .output(LandlordSummaryModelSchema),
  getV2CustomerShortNameLandlordTenancy: oc
    .route({
      method: 'GET',
      path: '/v2/customer/{shortName}/landlord/tenancy',
      tags: ['LandlordController'],
      summary: 'Get tenancy details.',
    })
    .input(v.object({ shortName: v.string(), token: v.string(), tenancyID: v.string() }))
    .output(LandlordTenancyModelSchema),
  postV2CustomerShortNameLandlordTenancyMaintenancePreference: oc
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
    .output(v.string()),
  getV2CustomerShortNameLandlordTenancyagreement: oc
    .route({
      method: 'GET',
      path: '/v2/customer/{shortName}/landlord/tenancyagreement',
      tags: ['LandlordController'],
      summary: 'Generate a Tenancy Agreement Copy (PDF)',
    })
    .input(v.object({ shortName: v.string(), token: v.string(), tenancyID: v.string() }))
    .output(ObjectSchema),
  getV2CustomerShortNamePhotoDownload: oc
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
    .output(ObjectSchema),
  getV2CustomerShortNamePropertyPropertyIDPhotos: oc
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
    .output(LandlordPhotoModelResultsSchema),
  getV2CustomerShortNameSession: oc
    .route({
      method: 'GET',
      path: '/v2/customer/{shortName}/session',
      tags: ['SessionController'],
      summary: 'Gets information about the currently logged on customer.',
    })
    .input(v.object({ shortName: v.string(), token: v.string() }))
    .output(v.string()),
  postV2CustomerShortNameSession: oc
    .route({
      method: 'POST',
      path: '/v2/customer/{shortName}/session',
      tags: ['SessionController'],
      summary: 'Login as a customer given their username and password.',
    })
    .input(v.object({ shortName: v.string(), username: v.string(), password: v.string() }))
    .output(v.string()),
  deleteV2CustomerShortNameSession: oc
    .route({
      method: 'DELETE',
      path: '/v2/customer/{shortName}/session',
      tags: ['SessionController'],
      summary: 'Logout a customer previously logged in via the Login endpoint.',
      successStatus: 204,
    })
    .input(v.object({ shortName: v.string(), token: v.string() })),
  postV2CustomerShortNameSessionCreatelandlordlogin: oc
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
    ),
  putV2CustomerShortNameSessionPassword: oc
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
    ),
  postV2CustomerShortNameSessionResetpassword: oc
    .route({
      method: 'POST',
      path: '/v2/customer/{shortName}/session/resetpassword',
      tags: ['SessionController'],
      summary: "Reset the customer's password. An email will be sent out to reset.",
      successStatus: 204,
    })
    .input(v.object({ shortName: v.string(), email: v.string() })),
}
