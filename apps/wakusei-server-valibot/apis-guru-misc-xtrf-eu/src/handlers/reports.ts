import { os } from '@orpc/server'
import * as v from 'valibot'

export const postReportsExportXml = os
  .route({
    method: 'POST',
    path: '/reports/export/xml',
    tags: ['Reports'],
    summary: 'Exports reports definition to XML.',
    description: 'Exports reports definition to XML.',
    successStatus: 201,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReportsImportXml = os
  .route({
    method: 'POST',
    path: '/reports/import/xml',
    tags: ['Reports'],
    summary: 'Imports reports definition from XML.',
    description:
      'Imports a report definition from an XML using a file token. To obtain the token, you first need to upload a temporary XML file, as specified in the Files section. Note that the name of the imported report must be unique.',
    successStatus: 201,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReportsReportId = os
  .route({
    method: 'DELETE',
    path: '/reports/{reportId}',
    tags: ['Reports'],
    summary: 'Removes a report.',
    description: 'Removes a report.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      reportId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReportsReportIdDuplicate = os
  .route({
    method: 'POST',
    path: '/reports/{reportId}/duplicate',
    tags: ['Reports'],
    summary: 'Duplicates a report.',
    description: 'Duplicates a report.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      reportId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putReportsReportIdPreferred = os
  .route({
    method: 'PUT',
    path: '/reports/{reportId}/preferred',
    tags: ['Reports'],
    summary: 'Marks report as preferred or not.',
    description: 'Marks report as preferred or not.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      reportId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsReportIdResultCsv = os
  .route({
    method: 'GET',
    path: '/reports/{reportId}/result/csv',
    tags: ['Reports'],
    summary: 'Generates CSV content for a report.',
    description: 'Generates CSV content for a report.',
  })
  .input(
    v.object({
      reportId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsReportIdResultPrinterFriendly = os
  .route({
    method: 'GET',
    path: '/reports/{reportId}/result/printerFriendly',
    tags: ['Reports'],
    summary: 'Generates printer friendly content for a report.',
    description: 'Generates printer friendly content for a report.',
  })
  .input(
    v.object({
      reportId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
