import { initTRPC } from '@trpc/server'
import { XAmzTargetMarketplaceCommerceAnalytics20150701GenerateDataSetRouter } from './x-amz-target-marketplace-commerce-analytics20150701-generate-data-set'
import { XAmzTargetMarketplaceCommerceAnalytics20150701StartSupportDataExportRouter } from './x-amz-target-marketplace-commerce-analytics20150701-start-support-data-export'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetMarketplaceCommerceAnalytics20150701GenerateDataSet:
    XAmzTargetMarketplaceCommerceAnalytics20150701GenerateDataSetRouter,
  XAmzTargetMarketplaceCommerceAnalytics20150701StartSupportDataExport:
    XAmzTargetMarketplaceCommerceAnalytics20150701StartSupportDataExportRouter,
})
