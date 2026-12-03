import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  postMultipleTypesMultipleExamples: oc
    .route({
      method: 'POST',
      path: '/multiple-types-multiple-examples',
      summary: 'Multiple response types with multiple examples',
    })
    .input(
      z.object({
        'string (format: date)': z.iso.date().exactOptional(),
        'string (format: date-time)': z.iso.datetime({ offset: true }).exactOptional(),
        'string (format: string)': z.string().exactOptional(),
      }),
    ),
  postMultipleTypesSingleExample: oc
    .route({
      method: 'POST',
      path: '/multiple-types-single-example',
      summary: 'Multiple response types with a single example',
    })
    .input(
      z.object({
        'string (format: date)': z.iso.date().exactOptional(),
        'string (format: date-time)': z.iso.datetime({ offset: true }).exactOptional(),
        'string (format: string)': z.string().exactOptional(),
      }),
    ),
  getSingleTypeMultipleExamples: oc.route({
    method: 'GET',
    path: '/single-type-multiple-examples',
    summary: 'Single media type with multiple examples',
  }),
  getSingleTypeSingleExample: oc.route({
    method: 'GET',
    path: '/single-type-single-example',
    summary: 'Single media type with a single example',
  }),
}
