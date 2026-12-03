import { os } from '@orpc/server'
import { type } from 'arktype'
import { ReportMetadataSchema, ReportMetadatasSchema } from '../components'

export const getAdReportMetadata = os
  .route({
    method: 'GET',
    path: '/ad_report_metadata',
    tags: ['ad_report_metadata'],
    description:
      'This call retrieves information that details the fields used in each of the Promoted Listings reports. Use the returned information to configure the different types of Promoted Listings reports.</br></br>The request for this method does not use a payload or any URI parameters.<br/><br/><span class="tablenote"><b>Note:</b> The reporting of some data related to sales and ad-fees may require a 72-hour (<b>maximum</b>) adjustment period which is often referred to as the <i>Reconciliation Period</i>. Such adjustment periods should, on average, be minimal. However, at any given time, the <b>payments</b> tab may be used to view those amounts that have actually been charged.</span>',
    successDescription: 'Success',
  })
  .output(ReportMetadatasSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdReportMetadataReportType = os
  .route({
    method: 'GET',
    path: '/ad_report_metadata/{report_type}',
    tags: ['ad_report_metadata'],
    description:
      'This call retrieves metadata that details the fields used by a specific Promoted Listings report type. Use the <b>report_type</b> path parameter to indicate metadata to retrieve.<br/><br/>This method does not use a request payload.<br/><br/><span class="tablenote"><b>Note:</b> The reporting of some data related to sales and ad-fees may require a 72-hour (<b>maximum</b>) adjustment period which is often referred to as the <i>Reconciliation Period</i>. Such adjustment periods should, on average, be minimal. However, at any given time, the <b>payments</b> tab may be used to view those amounts that have actually been charged.</span>',
    successDescription: 'Success',
  })
  .input(type({ report_type: type('string') }))
  .output(ReportMetadataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
