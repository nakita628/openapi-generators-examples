import { os } from '@orpc/server'
import * as v from 'valibot'
import { OrganizationDetailSchema } from '../components'

export const getOrganizationDetails = os
  .route({
    method: 'GET',
    path: '/organization_details',
    tags: ['organization_details'],
    summary: 'List organization details',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.description('The number of resources to be returned.'),
          v.metadata({ default: 10 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(1000)),
          v.description(
            "Determines your position in the list for pagination. To ensure that the next page is retrieved correctly, always set 'offset' to the value of 'next_offset' obtained in the previous iteration of the API call.",
          ),
        ),
      ),
      business_entity_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.partial(
            v.object({
              is: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: [null] })),
            }),
          ),
          v.description(
            'The unique ID of the [business entity](/docs/api?prod_cat_ver=2#mbe) of this subscription. This is always the same as the [business entity](/docs/api/subscriptions?prod_cat_ver=2#subscription_customer_id) of the customer.  \nThe ID of the business entity created for the site. For Product Catalog 1.0, all the site data is tied to this business entity.  \n**Note**\n\n[Multiple Business Entities](/docs/api?prod_cat_ver=2#mbe) is a feature available only on Product Catalog 2.0.\n',
          ),
          v.metadata({ examples: ['business_entity_id'], deprecated: false }),
        ),
      ),
    }),
  )
  .output(
    v.pipe(
      v.object({
        list: v.pipe(
          v.array(
            v.pipe(
              v.object({
                organization_detail: v.pipe(
                  OrganizationDetailSchema,
                  v.description('Resource object representing organization_detail'),
                ),
              }),
              v.metadata({ examples: [null] }),
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
        next_offset: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1000)),
            v.description(
              'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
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
    v.pipe(
      v.object({
        organization_detail: v.pipe(
          OrganizationDetailSchema,
          v.description('Resource object representing organization_detail'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationDetailsOrganizationDetailId = os
  .route({
    method: 'GET',
    path: '/organization_details/{organization-detail-id}',
    tags: ['organization_details'],
    summary: 'Retrieve organization details',
  })
  .input(v.object({ 'organization-detail-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        organization_detail: v.pipe(
          OrganizationDetailSchema,
          v.description('Resource object representing organization_detail'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
