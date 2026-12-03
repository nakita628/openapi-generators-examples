import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(PaginationSchema).and(type({ vendors: type(VendorSchema).array() })))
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
  .input(type({ id: type('string') }))
  .output(type({ vendor: type(VendorSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
