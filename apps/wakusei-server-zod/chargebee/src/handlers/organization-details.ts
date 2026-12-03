import { os } from '@orpc/server'
import * as z from 'zod'
import { OrganizationDetailSchema } from '../components'

export const getOrganizationDetails = os
  .route({
    method: 'GET',
    path: '/organization_details',
    tags: ['organization_details'],
    summary: 'List organization details',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(100),
        )
        .default(10)
        .meta({ description: 'The number of resources to be returned.' })
        .exactOptional(),
      offset: z
        .string()
        .max(1000)
        .meta({
          description:
            "Determines your position in the list for pagination. To ensure that the next page is retrieved correctly, always set 'offset' to the value of 'next_offset' obtained in the previous iteration of the API call.",
        })
        .exactOptional(),
      business_entity_id: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z
            .object({
              is: z
                .string()
                .min(1)
                .meta({ examples: [null] })
                .exactOptional(),
            })
            .meta({
              description:
                'The unique ID of the [business entity](/docs/api?prod_cat_ver=2#mbe) of this subscription. This is always the same as the [business entity](/docs/api/subscriptions?prod_cat_ver=2#subscription_customer_id) of the customer.  \nThe ID of the business entity created for the site. For Product Catalog 1.0, all the site data is tied to this business entity.  \n**Note**\n\n[Multiple Business Entities](/docs/api?prod_cat_ver=2#mbe) is a feature available only on Product Catalog 2.0.\n',
              examples: ['business_entity_id'],
              deprecated: false,
            }),
        )
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        list: z
          .array(
            z
              .object({
                organization_detail: OrganizationDetailSchema.meta({
                  description: 'Resource object representing organization_detail',
                }),
              })
              .meta({ examples: [null] }),
          )
          .meta({ examples: [null] }),
        next_offset: z
          .string()
          .max(1000)
          .meta({
            description:
              'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.',
            examples: [null],
          })
          .exactOptional(),
      })
      .meta({ examples: [null] }),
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
    z
      .object({
        organization_detail: OrganizationDetailSchema.meta({
          description: 'Resource object representing organization_detail',
        }),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationDetailsOrganizationDetailId = os
  .route({
    method: 'GET',
    path: '/organization_details/{organization-detail-id}',
    tags: ['organization_details'],
    summary: 'Retrieve organization details',
  })
  .input(z.object({ 'organization-detail-id': z.string() }))
  .output(
    z
      .object({
        organization_detail: OrganizationDetailSchema.meta({
          description: 'Resource object representing organization_detail',
        }),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
