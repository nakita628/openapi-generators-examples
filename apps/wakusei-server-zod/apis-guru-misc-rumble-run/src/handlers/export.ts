import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AssetSchema,
  AssetServiceNowSchema,
  AssetsWithCheckpointSchema,
  ServiceSchema,
  SiteSchema,
  WirelessSchema,
} from '../components'

export const getExportOrgAssetsCiscoCsv = os
  .route({
    method: 'GET',
    path: '/export/org/assets.cisco.csv',
    tags: ['Cisco SNTC'],
    summary: 'Cisco serial number and model name export for Cisco Smart Net Total Care Service.',
    successDescription: 'filtered asset results',
  })
  .input(z.object({ search: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExportOrgAssetsCsv = os
  .route({
    method: 'GET',
    path: '/export/org/assets.csv',
    tags: ['Export'],
    summary: 'Asset inventory as CSV',
    successDescription: 'filtered asset results',
  })
  .input(z.object({ search: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExportOrgAssetsJson = os
  .route({
    method: 'GET',
    path: '/export/org/assets.json',
    tags: ['Export'],
    summary: 'Exports the asset inventory',
    successDescription: 'filtered asset results',
  })
  .input(z.object({ search: z.string().exactOptional(), fields: z.string().exactOptional() }))
  .output(z.array(AssetSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExportOrgAssetsJsonl = os
  .route({
    method: 'GET',
    path: '/export/org/assets.jsonl',
    tags: ['Export'],
    summary: 'Asset inventory as JSON line-delimited',
    successDescription: 'filtered asset results',
  })
  .input(z.object({ search: z.string().exactOptional(), fields: z.string().exactOptional() }))
  .output(z.file())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExportOrgAssetsNmapXml = os
  .route({
    method: 'GET',
    path: '/export/org/assets.nmap.xml',
    tags: ['Export'],
    summary: 'Asset inventory as Nmap-style XML',
    successDescription: 'filtered asset results',
  })
  .input(z.object({ search: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExportOrgAssetsServicenowCsv = os
  .route({
    method: 'GET',
    path: '/export/org/assets.servicenow.csv',
    tags: ['ServiceNow'],
    summary: 'Export an asset inventory as CSV for ServiceNow integration',
    successDescription: 'asset export',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExportOrgAssetsServicenowJson = os
  .route({
    method: 'GET',
    path: '/export/org/assets.servicenow.json',
    tags: ['ServiceNow'],
    summary: 'Exports the asset inventory as JSON',
    successDescription: 'filtered asset results',
  })
  .output(z.array(AssetServiceNowSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExportOrgAssetsSyncCreatedAssetsJson = os
  .route({
    method: 'GET',
    path: '/export/org/assets/sync/created/assets.json',
    tags: ['Splunk'],
    summary:
      'Exports the asset inventory in a sync-friendly manner using created_at as a checkpoint. Requires the Splunk entitlement.',
    successDescription: 'filtered asset results with a checkpoint wrapper',
  })
  .input(
    z.object({
      search: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      since: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [1576300370] })
        .exactOptional(),
    }),
  )
  .output(AssetsWithCheckpointSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExportOrgAssetsSyncUpdatedAssetsJson = os
  .route({
    method: 'GET',
    path: '/export/org/assets/sync/updated/assets.json',
    tags: ['Splunk'],
    summary:
      'Exports the asset inventory in a sync-friendly manner using updated_at as a checkpoint. Requires the Splunk entitlement.',
    successDescription: 'filtered asset results with a checkpoint wrapper',
  })
  .input(
    z.object({
      search: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      since: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [1576300370] })
        .exactOptional(),
    }),
  )
  .output(AssetsWithCheckpointSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExportOrgServicesCsv = os
  .route({
    method: 'GET',
    path: '/export/org/services.csv',
    tags: ['Export'],
    summary: 'Service inventory as CSV',
    successDescription: 'filtered service results',
  })
  .input(z.object({ search: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExportOrgServicesJson = os
  .route({
    method: 'GET',
    path: '/export/org/services.json',
    tags: ['Export'],
    summary: 'Service inventory as JSON',
    successDescription: 'filtered service results',
  })
  .input(z.object({ search: z.string().exactOptional(), fields: z.string().exactOptional() }))
  .output(z.array(ServiceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExportOrgServicesJsonl = os
  .route({
    method: 'GET',
    path: '/export/org/services.jsonl',
    tags: ['Export'],
    summary: 'Service inventory as JSON line-delimited',
    successDescription: 'filtered service results',
  })
  .input(z.object({ search: z.string().exactOptional(), fields: z.string().exactOptional() }))
  .output(z.file())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExportOrgServicesServicenowCsv = os
  .route({
    method: 'GET',
    path: '/export/org/services.servicenow.csv',
    tags: ['ServiceNow'],
    summary: 'Export a service inventory as CSV for ServiceNow integration',
    successDescription: 'services export',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExportOrgSitesCsv = os
  .route({
    method: 'GET',
    path: '/export/org/sites.csv',
    tags: ['Export'],
    summary: 'Site list as CSV',
    successDescription: 'all sites',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExportOrgSitesJson = os
  .route({
    method: 'GET',
    path: '/export/org/sites.json',
    tags: ['Export'],
    summary: 'Export all sites',
    successDescription: 'all sites',
  })
  .input(z.object({ search: z.string().exactOptional(), fields: z.string().exactOptional() }))
  .output(z.array(SiteSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExportOrgSitesJsonl = os
  .route({
    method: 'GET',
    path: '/export/org/sites.jsonl',
    tags: ['Export'],
    summary: 'Site list as JSON line-delimited',
    successDescription: 'all sites',
  })
  .input(z.object({ search: z.string().exactOptional(), fields: z.string().exactOptional() }))
  .output(z.file())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExportOrgWirelessCsv = os
  .route({
    method: 'GET',
    path: '/export/org/wireless.csv',
    tags: ['Export'],
    summary: 'Wireless inventory as CSV',
    successDescription: 'filtered wireless results',
  })
  .input(z.object({ search: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExportOrgWirelessJson = os
  .route({
    method: 'GET',
    path: '/export/org/wireless.json',
    tags: ['Export'],
    summary: 'Wireless inventory as JSON',
    successDescription: 'filtered wireless results',
  })
  .input(z.object({ search: z.string().exactOptional(), fields: z.string().exactOptional() }))
  .output(z.array(WirelessSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExportOrgWirelessJsonl = os
  .route({
    method: 'GET',
    path: '/export/org/wireless.jsonl',
    tags: ['Export'],
    summary: 'Wireless inventory as JSON line-delimited',
    successDescription: 'filtered wireless results',
  })
  .input(z.object({ search: z.string().exactOptional(), fields: z.string().exactOptional() }))
  .output(z.file())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
