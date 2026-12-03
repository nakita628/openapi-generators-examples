import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      total: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(v.intersect([PaginationSchema, v.object({ vendors: v.array(VendorSchema) })]))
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
  .input(v.object({ id: v.string() }))
  .output(v.object({ vendor: v.array(VendorSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
