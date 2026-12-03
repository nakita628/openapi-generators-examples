import { os } from '@orpc/server'
import * as v from 'valibot'
import { OrganizationSchema, OrganizationsSchema, PostOrganizationsSchema } from '../components'

export const getOrganizations = os
  .route({ method: 'GET', path: '/organizations', successDescription: '200 response' })
  .input(v.object({ nextToken: v.optional(v.string()), maxResults: v.optional(v.string()) }))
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
  .input(v.object({ organizationId: v.string() }))
  .output(OrganizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOrganizationsOrganizationId = os
  .route({
    method: 'PATCH',
    path: '/organizations/{organizationId}',
    successDescription: '200 response',
  })
  .input(
    v.object({
      organizationId: v.string(),
      description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
      name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
      paymentMethodId: v.optional(v.pipe(v.string(), v.regex(/^las:payment-method:[a-f0-9]{32}$/))),
      planId: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(|las:organization:[a-z0-9-_]+\/)las:plan:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$/,
          ),
        ),
      ),
    }),
  )
  .output(OrganizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
