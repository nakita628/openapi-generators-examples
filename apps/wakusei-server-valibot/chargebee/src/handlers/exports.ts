import { os } from '@orpc/server'
import * as v from 'valibot'
import { ExportSchema } from '../components'

export const postExportsCustomers = os
  .route({
    method: 'POST',
    path: '/exports/customers',
    tags: ['exports'],
    summary: 'Export customers',
    description:
      'This API triggers export of customer data. The exported zip file contains CSV files with customer-related data.\n',
  })
  .output(
    v.pipe(
      v.object({
        export: v.pipe(ExportSchema, v.description('Resource object representing export\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postExportsAttachedItems = os
  .route({
    method: 'POST',
    path: '/exports/attached_items',
    tags: ['exports'],
    summary: 'Export attached items',
    description:
      'This API triggers export of attached item data. The exported zip file contains CSV files with attached item-related data.\n',
  })
  .output(
    v.pipe(
      v.object({
        export: v.pipe(ExportSchema, v.description('Resource object representing export\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postExportsTransactions = os
  .route({
    method: 'POST',
    path: '/exports/transactions',
    tags: ['exports'],
    summary: 'Export transactions',
    description:
      'This API triggers export of transaction data. The exported zip file contains CSV files with transaction-related data.\n',
  })
  .output(
    v.pipe(
      v.object({
        export: v.pipe(ExportSchema, v.description('Resource object representing export\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postExportsRamps = os
  .route({
    method: 'POST',
    path: '/exports/ramps',
    tags: ['exports'],
    summary: 'Export Subscription Ramps',
    description:
      'Starts an export job for [subscription ramps](/docs/api/ramps) data. The exported zip file contains CSV files with ramp-related data.  \n\n### Best practice\n\nFor a full data export, use filters to export in batches, as suggested in the samples below.\n',
  })
  .output(
    v.pipe(
      v.object({
        export: v.pipe(ExportSchema, v.description('Resource object representing export\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postExportsDifferentialPrices = os
  .route({
    method: 'POST',
    path: '/exports/differential_prices',
    tags: ['exports'],
    summary: 'Export differential price',
    description:
      'This API triggers export of differential price data. The exported zip file contains CSV files with differential price-related data.\n',
  })
  .output(
    v.pipe(
      v.object({
        export: v.pipe(ExportSchema, v.description('Resource object representing export\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postExportsItemFamilies = os
  .route({
    method: 'POST',
    path: '/exports/item_families',
    tags: ['exports'],
    summary: 'Export item families',
    description:
      'This API triggers export of item family data. The exported zip file contains CSV files with item family-related data.\n',
  })
  .output(
    v.pipe(
      v.object({
        export: v.pipe(ExportSchema, v.description('Resource object representing export\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postExportsInvoices = os
  .route({
    method: 'POST',
    path: '/exports/invoices',
    tags: ['exports'],
    summary: 'Export invoices',
    description:
      'This API triggers export of invoice data. The exported zip file contains CSV files with invoice-related data.\n\n### Invoice Export Best Practice\n\nFor a full export, Chargebee recommends exporting data in batches by using date filters. The table below provides examples of how to set the filters:  \n\n|                 **Scenario**                  |                        **Filter Example**                        |                **Description**                |\n|-----------------------------------------------|------------------------------------------------------------------|-----------------------------------------------|\n| Export invoices updated after January 1, 2024 | *invoice\\[updated_at\\]\\[after\\] = "1704067200"*                  | Export invoices from January 1, 2024 onwards. |\n| Export invoices for 2023                      | *invoice\\[updated_at\\]\\[between\\] = "\\[1672531200,1704067199\\]"* | Export all invoices for the year 2023.        |\n| Export invoices for 2022                      | *invoice\\[updated_at\\]\\[between\\] = "\\[1640995200,1672531199\\]"* | Export all invoices for the year 2022.        |\n\nIf the export still fails, further reduce the date range, for example:  \n\n|            **Scenario**            |                        **Filter Example**                        |                           **Description**                            |\n|------------------------------------|------------------------------------------------------------------|----------------------------------------------------------------------|\n| Export for the second half of 2024 | *invoice\\[updated_at\\]\\[after\\] = "1717200000"*                  | Export invoices are updated after June 1, 2024.                      |\n| Export for the first half of 2024  | *invoice\\[updated_at\\]\\[between\\] = "\\[1704067200,1717199999\\]"* | Export invoices updated between January 1, 2024, and May 31, 2024.   |\n| Export for the second half of 2023 | *invoice\\[updated_at\\]\\[between\\] = "\\[1685577600,1704067199\\]"* | Export invoices updated between June 1, 2023, and December 31, 2023. |\n| Export for the first half of 2023  | *invoice\\[updated_at\\]\\[between\\] = "\\[1672531200,1685577599\\]"* | Export invoices updated between January 1, 2023, and May 31, 2023.   |\n\n**Note**\n\nThe date ranges in the examples above are just suggestions; you can adjust the date window to fit your specific needs. If an export fails due to large data volume, reduce the date window further and retry the export.\n',
  })
  .output(
    v.pipe(
      v.object({
        export: v.pipe(ExportSchema, v.description('Resource object representing export\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExportsExportId = os
  .route({
    method: 'GET',
    path: '/exports/{export-id}',
    tags: ['exports'],
    summary: 'Retrieve an export',
    description:
      "This API gets the status of the export job initiated by the Exports API. If the export job is completed, the downloads resource will also be obtained in the API response. The returned URL in the downloads resource is secure and can be downloaded. The URL expires after 4 hours. Please note that this is a public URL, and can be downloaded by anyone with whom it's shared.\n\n**Note:** In case the export is in Failed or In-process state, then the downloads resource will not be available.\n",
  })
  .input(v.object({ 'export-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        export: v.pipe(ExportSchema, v.description('Resource object representing export\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postExportsPriceVariants = os
  .route({
    method: 'POST',
    path: '/exports/price_variants',
    tags: ['exports'],
    summary: 'Export price variants',
    description:
      'This API triggers export of price variant data. The exported zip file contains CSV files with price variant-related data.\n',
  })
  .output(
    v.pipe(
      v.object({
        export: v.pipe(ExportSchema, v.description('Resource object representing export\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postExportsItems = os
  .route({
    method: 'POST',
    path: '/exports/items',
    tags: ['exports'],
    summary: 'Export items',
    description:
      'This API triggers export of item data. The exported zip file contains CSV files with item-related data.\n',
  })
  .output(
    v.pipe(
      v.object({
        export: v.pipe(ExportSchema, v.description('Resource object representing export\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postExportsDeferredRevenue = os
  .route({
    method: 'POST',
    path: '/exports/deferred_revenue',
    tags: ['exports'],
    summary: 'Export deferred revenue reports',
    description:
      '**Important:**\nThis report is deprecated. Therefore, the endpoint is also deprecated.\n\nThis API triggers export for the Deferred Revenue Report.\n\n**Note:**\nThis API call is asynchronous.\nYou need to check if this operation has completed by checking if the export status is **completed**\n. You can do this by retrieving the export in a loop with a minimum delay of 10 secs between two retrieve requests. In case you are using any of the client libraries, use the **wait for export completion**\nfunction provided as an instance method in the library.\nYou need to check if this operation has completed by checking if the export status is **completed** . You can do this by retrieving the export in a loop with a minimum delay of 10 secs between two retrieve requests. Use the method **waitForExportCompletion()** on the returned **Export** resource which will wait until the export status changes. You need to check if this operation has completed by checking if the export status is **completed** . You can do this by retrieving the export in a loop with a minimum delay of 10 secs between two retrieve requests. Use the method **waitForExportCompletion()** on the returned **Export** resource which will wait until the export status changes. You need to check if this operation has completed by checking if the export status is **completed** . You can do this by retrieving the export in a loop with a minimum delay of 10 secs between two retrieve requests. Use the method **wait_for_export_completion** on the returned **export** resource which will wait until the export status changes. You need to check if this operation has completed by checking if the export status is **completed** . You can do this by retrieving the export in a loop with a minimum delay of 10 secs between two retrieve requests. Use the method **wait_for_export_completion** on the returned **export** resource which will wait until the export status changes. You need to check if this operation has completed by checking if the export status is **completed** . You can do this by retrieving the export in a loop with a minimum delay of 10 secs between two retrieve requests. Use the method **WaitForExportCompletion** on the returned **Export** resource which will wait until the export status changes. You need to check if this operation has completed by checking if the export status is **completed** . You can do this by retrieving the export in a loop with a minimum delay of 10 secs between two retrieve requests. Use the method **wait_for_export_completion** on the returned **export** resource which wait until the export status changes. You need to check if this operation has completed by checking if the export status is **completed** . You can do this by retrieving the export in a loop with a minimum delay of 10 secs between two retrieve requests. Use the method **wait_for_export_completion** on the returned **export** resource which wait until the export status changes.\n',
  })
  .output(
    v.pipe(
      v.object({
        export: v.pipe(ExportSchema, v.description('Resource object representing export\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postExportsRevenueRecognition = os
  .route({
    method: 'POST',
    path: '/exports/revenue_recognition',
    tags: ['exports'],
    summary: 'Export revenue recognition reports',
    description:
      '**Important:**\nThis report is deprecated. Therefore, the endpoint is also deprecated.\n\nThis API triggers export for the revenue recognition report.\n\n**Note:**\nThis API call is asynchronous.\nYou need to check if this operation has completed by checking if the export status is **completed**\n. You can do this by retrieving the export in a loop with a minimum delay of 10 secs between two retrieve requests. In case you are using any of the client libraries, use the **wait for export completion**\nfunction provided as an instance method in the library.\nYou need to check if this operation has completed by checking if the export status is **completed** . You can do this by retrieving the export in a loop with a minimum delay of 10 secs between two retrieve requests. Use the method **waitForExportCompletion()** on the returned **Export** resource which will wait until the export status changes. You need to check if this operation has completed by checking if the export status is **completed** . You can do this by retrieving the export in a loop with a minimum delay of 10 secs between two retrieve requests. Use the method **waitForExportCompletion()** on the returned **Export** resource which will wait until the export status changes. You need to check if this operation has completed by checking if the export status is **completed** . You can do this by retrieving the export in a loop with a minimum delay of 10 secs between two retrieve requests. Use the method **wait_for_export_completion** on the returned **export** resource which will wait until the export status changes. You need to check if this operation has completed by checking if the export status is **completed** . You can do this by retrieving the export in a loop with a minimum delay of 10 secs between two retrieve requests. Use the method **wait_for_export_completion** on the returned **export** resource which will wait until the export status changes. You need to check if this operation has completed by checking if the export status is **completed** . You can do this by retrieving the export in a loop with a minimum delay of 10 secs between two retrieve requests. Use the method **WaitForExportCompletion** on the returned **Export** resource which will wait until the export status changes. You need to check if this operation has completed by checking if the export status is **completed** . You can do this by retrieving the export in a loop with a minimum delay of 10 secs between two retrieve requests. Use the method **wait_for_export_completion** on the returned **export** resource which wait until the export status changes. You need to check if this operation has completed by checking if the export status is **completed** . You can do this by retrieving the export in a loop with a minimum delay of 10 secs between two retrieve requests. Use the method **wait_for_export_completion** on the returned **export** resource which wait until the export status changes.\n',
  })
  .output(
    v.pipe(
      v.object({
        export: v.pipe(ExportSchema, v.description('Resource object representing export\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postExportsCreditNotes = os
  .route({
    method: 'POST',
    path: '/exports/credit_notes',
    tags: ['exports'],
    summary: 'Export credit notes',
    description:
      'This API triggers export of credit note data. The exported zip file contains CSV files with credit note-related data.\n',
  })
  .output(
    v.pipe(
      v.object({
        export: v.pipe(ExportSchema, v.description('Resource object representing export\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postExportsCoupons = os
  .route({
    method: 'POST',
    path: '/exports/coupons',
    tags: ['exports'],
    summary: 'Export coupons',
    description:
      'This API triggers export of coupon data. The exported zip file contains CSV files with coupon-related data.\n',
  })
  .output(
    v.pipe(
      v.object({
        export: v.pipe(ExportSchema, v.description('Resource object representing export\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postExportsOrders = os
  .route({
    method: 'POST',
    path: '/exports/orders',
    tags: ['exports'],
    summary: 'Export orders',
    description:
      'This API triggers export of order data. The exported zip file contains CSV files with order-related data.\n',
  })
  .output(
    v.pipe(
      v.object({
        export: v.pipe(ExportSchema, v.description('Resource object representing export\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postExportsItemPrices = os
  .route({
    method: 'POST',
    path: '/exports/item_prices',
    tags: ['exports'],
    summary: 'Export item prices',
    description:
      'This API triggers export of item price data. The exported zip file contains CSV files with item price-related data.\n',
  })
  .output(
    v.pipe(
      v.object({
        export: v.pipe(ExportSchema, v.description('Resource object representing export\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postExportsSubscriptions = os
  .route({
    method: 'POST',
    path: '/exports/subscriptions',
    tags: ['exports'],
    summary: 'Export subscriptions',
    description:
      'This API triggers export of subscription data. The exported zip file contains CSV files with subscription-related data.\n',
  })
  .output(
    v.pipe(
      v.object({
        export: v.pipe(ExportSchema, v.description('Resource object representing export\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
