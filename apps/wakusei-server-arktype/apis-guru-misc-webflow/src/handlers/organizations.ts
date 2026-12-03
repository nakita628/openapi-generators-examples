import { os } from '@orpc/server'
import { type } from 'arktype'
import { OrganizationSchema, OrganizationsSchema, PostOrganizationsSchema } from '../components'

export const getOrganizations = os
  .route({ method: 'GET', path: '/organizations', successDescription: '200 response' })
  .input(type({ 'nextToken?': type('string'), 'maxResults?': type('string') }))
  .output(OrganizationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizations = os
  .route({ method: 'POST', path: '/organizations', successDescription: '200 response' })
  .input(PostOrganizationsSchema)
  .output(OrganizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsOrganizationId = os
  .route({
    method: 'GET',
    path: '/organizations/{organizationId}',
    successDescription: '200 response',
  })
  .input(type({ organizationId: type('string') }))
  .output(OrganizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOrganizationsOrganizationId = os
  .route({
    method: 'PATCH',
    path: '/organizations/{organizationId}',
    successDescription: '200 response',
  })
  .input(
    type({
      organizationId: type('string'),
      'description?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      'name?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      'paymentMethodId?': type('string').and(/^las:payment-method:[a-f0-9]{32}$/),
      'planId?': type('string').and(
        /^(|las:organization:[a-z0-9-_]+\/)las:plan:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$/,
      ),
    }),
  )
  .output(OrganizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
