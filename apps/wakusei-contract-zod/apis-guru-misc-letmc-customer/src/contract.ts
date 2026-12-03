import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        shortName: z.string(),
        offset: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        count: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
    .input(z.object({ shortName: z.string(), branchID: z.string() }))
    .output(BranchModelSchema),
  getV2CustomerShortNameLandlordAccounting: oc
    .route({
      method: 'GET',
      path: '/v2/customer/{shortName}/landlord/accounting',
      tags: ['LandlordController'],
      summary: 'Get the accounting details for the landlord.',
    })
    .input(z.object({ shortName: z.string(), token: z.string() }))
    .output(LandlordAccountingModelSchema),
  getV2CustomerShortNameLandlordDocument: oc
    .route({
      method: 'GET',
      path: '/v2/customer/{shortName}/landlord/document',
      tags: ['LandlordController'],
      summary: 'Download a Document',
    })
    .input(z.object({ shortName: z.string(), token: z.string(), ID: z.string() }))
    .output(ObjectSchema),
  getV2CustomerShortNameLandlordInventory: oc
    .route({
      method: 'GET',
      path: '/v2/customer/{shortName}/landlord/inventory',
      tags: ['LandlordController'],
      summary: 'Generate a Inventory PDF for a tenancy',
    })
    .input(z.object({ shortName: z.string(), token: z.string(), tenancyID: z.string() }))
    .output(ObjectSchema),
  getV2CustomerShortNameLandlordInvoice: oc
    .route({
      method: 'GET',
      path: '/v2/customer/{shortName}/landlord/invoice',
      tags: ['LandlordController'],
      summary: 'Get an invoice pdf belonging to the landlord.',
    })
    .input(z.object({ shortName: z.string(), token: z.string(), invoiceID: z.string() }))
    .output(ObjectSchema),
  getV2CustomerShortNameLandlordLandlordcrmentries: oc
    .route({
      method: 'GET',
      path: '/v2/customer/{shortName}/landlord/landlordcrmentries',
      tags: ['LandlordController'],
      summary: "Retrieve landlord's CRM ID",
    })
    .input(z.object({ shortName: z.string(), token: z.string() }))
    .output(z.array(LandlordCrmEntrySchema)),
  getV2CustomerShortNameLandlordMaintenance: oc
    .route({
      method: 'GET',
      path: '/v2/customer/{shortName}/landlord/maintenance',
      tags: ['LandlordController'],
      summary: 'Get Active maintenance jobs.',
    })
    .input(z.object({ shortName: z.string(), token: z.string() }))
    .output(LandlordMaintenanceModelSchema),
  getV2CustomerShortNameLandlordProfitloss: oc
    .route({
      method: 'GET',
      path: '/v2/customer/{shortName}/landlord/profitloss',
      tags: ['LandlordController'],
      summary: 'Generate a Profit and Loss Report',
    })
    .input(z.object({ shortName: z.string(), token: z.string() }))
    .output(LandlordProfitLossModelSchema),
  getV2CustomerShortNameLandlordRentarrears: oc
    .route({
      method: 'GET',
      path: '/v2/customer/{shortName}/landlord/rentarrears',
      tags: ['LandlordController'],
      summary: 'Rent Arrears',
    })
    .input(z.object({ shortName: z.string(), token: z.string() }))
    .output(LandlordRentArrearsModelSchema),
  getV2CustomerShortNameLandlordSas: oc
    .route({
      method: 'GET',
      path: '/v2/customer/{shortName}/landlord/sas',
      tags: ['LandlordController'],
      summary: 'Generate a Self Assessment Tax Report',
    })
    .input(
      z.object({
        shortName: z.string(),
        token: z.string(),
        yearEnd: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
    .input(z.object({ shortName: z.string(), token: z.string() }))
    .output(LandlordSettingsModelSchema),
  getV2CustomerShortNameLandlordSummary: oc
    .route({
      method: 'GET',
      path: '/v2/customer/{shortName}/landlord/summary',
      tags: ['LandlordController'],
      summary: 'Get the summary details for the landlord.',
    })
    .input(z.object({ shortName: z.string(), token: z.string() }))
    .output(LandlordSummaryModelSchema),
  getV2CustomerShortNameLandlordTenancy: oc
    .route({
      method: 'GET',
      path: '/v2/customer/{shortName}/landlord/tenancy',
      tags: ['LandlordController'],
      summary: 'Get tenancy details.',
    })
    .input(z.object({ shortName: z.string(), token: z.string(), tenancyID: z.string() }))
    .output(LandlordTenancyModelSchema),
  postV2CustomerShortNameLandlordTenancyMaintenancePreference: oc
    .route({
      method: 'POST',
      path: '/v2/customer/{shortName}/landlord/tenancy/maintenance/preference',
      tags: ['LandlordController'],
      summary: 'Post tenancy maintenance preferences:-',
    })
    .input(
      z.object({
        shortName: z.string(),
        token: z.string(),
        tenancyID: z.string(),
        name: z.string(),
        notes: z.string(),
      }),
    )
    .output(z.string()),
  getV2CustomerShortNameLandlordTenancyagreement: oc
    .route({
      method: 'GET',
      path: '/v2/customer/{shortName}/landlord/tenancyagreement',
      tags: ['LandlordController'],
      summary: 'Generate a Tenancy Agreement Copy (PDF)',
    })
    .input(z.object({ shortName: z.string(), token: z.string(), tenancyID: z.string() }))
    .output(ObjectSchema),
  getV2CustomerShortNamePhotoDownload: oc
    .route({
      method: 'GET',
      path: '/v2/customer/{shortName}/photo/download',
      tags: ['PhotoController'],
      summary: 'Downloads the photo of a property given the photo ID.',
    })
    .input(
      z.object({
        shortName: z.string(),
        token: z.string(),
        photoID: z.string(),
        width: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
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
      z.object({
        shortName: z.string(),
        propertyID: z.string(),
        token: z.string(),
        offset: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        count: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
    .input(z.object({ shortName: z.string(), token: z.string() }))
    .output(z.string()),
  postV2CustomerShortNameSession: oc
    .route({
      method: 'POST',
      path: '/v2/customer/{shortName}/session',
      tags: ['SessionController'],
      summary: 'Login as a customer given their username and password.',
    })
    .input(z.object({ shortName: z.string(), username: z.string(), password: z.string() }))
    .output(z.string()),
  deleteV2CustomerShortNameSession: oc
    .route({
      method: 'DELETE',
      path: '/v2/customer/{shortName}/session',
      tags: ['SessionController'],
      summary: 'Logout a customer previously logged in via the Login endpoint.',
      successStatus: 204,
    })
    .input(z.object({ shortName: z.string(), token: z.string() })),
  postV2CustomerShortNameSessionCreatelandlordlogin: oc
    .route({
      method: 'POST',
      path: '/v2/customer/{shortName}/session/createlandlordlogin',
      tags: ['SessionController'],
      summary: 'Send a request to the in-tray to create a landlord login.',
      successStatus: 204,
    })
    .input(
      z.object({
        shortName: z.string(),
        email: z.string(),
        title: z.string(),
        forename: z.string(),
        surname: z.string(),
        propertyAddress: z.string(),
        contactDetails: z.string(),
        branchID: z.string().exactOptional(),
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
      z.object({
        shortName: z.string(),
        token: z.string(),
        oldPassword: z.string(),
        newPassword: z.string(),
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
    .input(z.object({ shortName: z.string(), email: z.string() })),
}
