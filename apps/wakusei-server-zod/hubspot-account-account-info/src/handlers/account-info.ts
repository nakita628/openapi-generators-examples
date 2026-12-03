import { os } from '@orpc/server'
import {
  CollectionResponseApiUsageNoPagingSchema,
  PortalInformationResponseSeptember2026Schema,
} from '../components'

export const getAccountInfo202609ApiUsageDailyPrivateApps = os
  .route({
    method: 'GET',
    path: '/account-info/2026-09/api-usage/daily/private-apps',
    tags: ['Basic'],
    summary: 'Retrieve API Usage',
    description:
      'Retrieve the daily API usage for private apps in the account. This endpoint provides insights into the API consumption patterns, helping users monitor and manage their API usage effectively.',
    successDescription: 'successful operation',
  })
  .output(CollectionResponseApiUsageNoPagingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountInfo202609Details = os
  .route({
    method: 'GET',
    path: '/account-info/2026-09/details',
    tags: ['Basic'],
    summary: 'Retrieve details',
    description:
      "Retrieve detailed information about the account associated with the HubSpot portal. This endpoint provides insights into the account type, time zone, currency settings, and data hosting location. It is useful for obtaining a comprehensive overview of the account's configuration and settings.",
    successDescription: 'successful operation',
  })
  .output(PortalInformationResponseSeptember2026Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
