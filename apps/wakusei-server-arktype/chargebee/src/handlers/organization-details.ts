import { os } from '@orpc/server'
import { type } from 'arktype'
import { OrganizationDetailSchema } from '../components'

export const getOrganizationDetails = os
  .route({
    method: 'GET',
    path: '/organization_details',
    tags: ['organization_details'],
    summary: 'List organization details',
  })
  .input(
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        )
        .describe('The number of resources to be returned.'),
      'offset?': type('string')
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(
          "Determines your position in the list for pagination. To ensure that the next page is retrieved correctly, always set 'offset' to the value of 'next_offset' obtained in the previous iteration of the API call.",
        ),
      'business_entity_id?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({
          'is?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        }).describe(
          'The unique ID of the [business entity](/docs/api?prod_cat_ver=2#mbe) of this subscription. This is always the same as the [business entity](/docs/api/subscriptions?prod_cat_ver=2#subscription_customer_id) of the customer.  \nThe ID of the business entity created for the site. For Product Catalog 1.0, all the site data is tied to this business entity.  \n**Note**\n\n[Multiple Business Entities](/docs/api?prod_cat_ver=2#mbe) is a feature available only on Product Catalog 2.0.\n',
        ),
      ),
    }),
  )
  .output(
    type({
      list: type(
        type({
          organization_detail: OrganizationDetailSchema.describe(
            'Resource object representing organization_detail',
          ),
        }),
      ).array(),
      'next_offset?': type('string')
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(
          'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.',
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationDetails = os
  .route({
    method: 'POST',
    path: '/organization_details',
    tags: ['organization_details'],
    summary: 'Update organization details',
  })
  .output(
    type({
      organization_detail: OrganizationDetailSchema.describe(
        'Resource object representing organization_detail',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationDetailsOrganizationDetailId = os
  .route({
    method: 'GET',
    path: '/organization_details/{organization-detail-id}',
    tags: ['organization_details'],
    summary: 'Retrieve organization details',
  })
  .input(type({ 'organization-detail-id': type('string') }))
  .output(
    type({
      organization_detail: OrganizationDetailSchema.describe(
        'Resource object representing organization_detail',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
