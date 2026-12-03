import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  ActionResponseWithSingleResultURISchema,
  PublicExportRequestSchema,
  PublicExportResponseSchema,
  TaskLocatorSchema,
} from './components'

export const contract = {
  postCrmExports202609ExportAsync: oc
    .route({
      method: 'POST',
      path: '/crm/exports/2026-09/export/async',
      tags: ['Advanced'],
      summary: 'Start an export',
      description: 'Begins exporting CRM data for the portal as specified in the request body',
      successStatus: 202,
      successDescription: 'accepted',
    })
    .input(PublicExportRequestSchema)
    .output(TaskLocatorSchema),
  getCrmExports202609ExportAsyncTasksTaskIdStatus: oc
    .route({
      method: 'GET',
      path: '/crm/exports/2026-09/export/async/tasks/{taskId}/status',
      tags: ['Advanced'],
      summary: 'Get the status of the export including the URL to download the file',
      description:
        'Returns the status of the export with taskId, including the URL of the resulting file if the export status is COMPLETE',
      successDescription: 'successful operation',
    })
    .input(
      type({
        taskId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(ActionResponseWithSingleResultURISchema),
  getCrmExports202609ExportExportId: oc
    .route({
      method: 'GET',
      path: '/crm/exports/2026-09/export/{exportId}',
      tags: ['Basic'],
      summary: 'Retrieve details of a specific export by its unique ID.',
      description:
        'Retrieve detailed information about a specific CRM export, including its current state and properties.',
      successDescription: 'successful operation',
    })
    .input(
      type({
        exportId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(PublicExportResponseSchema),
}
