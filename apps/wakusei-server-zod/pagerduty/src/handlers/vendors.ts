import { os } from '@orpc/server'
import * as z from 'zod'
import { PaginationSchema, VendorSchema } from '../components'

export const getVendors = os
  .route({
    method: 'GET',
    path: '/vendors',
    tags: ['Vendors'],
    summary: 'List vendors',
    description:
      'List all vendors.\n\nA PagerDuty Vendor represents a specific type of integration. AWS Cloudwatch, Splunk, Datadog are all examples of vendors\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#vendors)\n\nScoped OAuth requires: `vendors.read`\n',
    successDescription: 'A paginated array of vendors.',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      total: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(z.intersection(PaginationSchema, z.object({ vendors: z.array(VendorSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVendorsId = os
  .route({
    method: 'GET',
    path: '/vendors/{id}',
    tags: ['Vendors'],
    summary: 'Get a vendor',
    description:
      'Get details about one specific vendor.\n\nA PagerDuty Vendor represents a specific type of integration. AWS Cloudwatch, Splunk, Datadog are all examples of vendors\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#vendors)\n\nScoped OAuth requires: `vendors.read`\n',
    successDescription: 'The vendor requested',
  })
  .input(z.object({ id: z.string() }))
  .output(z.object({ vendor: z.array(VendorSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
