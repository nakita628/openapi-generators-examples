import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  TemplateApplySchema,
  TemplateExportByIDSchema,
  TemplateExportByNameSchema,
  TemplateSchema,
  TemplateSummarySchema,
} from '../components'

export const postTemplatesApply = os
  .route({
    method: 'POST',
    path: '/templates/apply',
    tags: ['InfluxDB Templates'],
    summary: 'Apply or dry-run an InfluxDB Template',
    successDescription:
      'Influx package dry-run successful, no new resources created. The provided diff and summary will not have IDs for resources that do not exist at the time of the dry run.\n',
  })
  .input(TemplateApplySchema)
  .output(TemplateSummarySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTemplatesExport = os
  .route({
    method: 'POST',
    path: '/templates/export',
    tags: ['InfluxDB Templates'],
    summary: 'Export a new Influx Template',
    successDescription: 'InfluxDB template created',
  })
  .input(v.union([TemplateExportByIDSchema, TemplateExportByNameSchema]))
  .output(TemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
