import { os } from '@orpc/server'
import { type } from 'arktype'

export const getDownloadReportingDataJobIdentifier = os
  .route({
    method: 'GET',
    path: '/download/reporting_data/{job_identifier}',
    tags: ['Reporting Data Export'],
    summary: 'Download completed export job data',
    description:
      'Download the data from a completed reporting data export job.\n\n> Octet header required\n>\n> You will have to specify the header Accept: `application/octet-stream` when hitting this endpoint.\n\nRequires the `export_reporting_data` OAuth scope.\n',
    successDescription:
      'Export file downloaded. The CSV data is gzip-compressed and the response has a `Content-Encoding: gzip` header, so most HTTP clients decompress it automatically.',
  })
  .input(type({ job_identifier: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDownloadContentDataJobIdentifier = os
  .route({
    method: 'GET',
    path: '/download/content/data/{job_identifier}',
    tags: ['Data Export'],
    summary: 'Download content data export',
    description:
      'When a job has a status of complete, and thus a filled download_url, you can download your data by hitting that provided URL, formatted like so: https://api.intercom.io/download/content/data/xyz1234.\n\nYour exported message data is returned as a ZIP archive containing one CSV file per data group. The response is sent with the header `Content-Encoding: zip`.\n\n> 📘 Octet header required\n>\n> You will have to specify the header Accept: `application/octet-stream` when hitting this endpoint.\n\nRequires the `export_content_data` OAuth scope.\n',
    successDescription: 'successful',
  })
  .input(type({ job_identifier: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
