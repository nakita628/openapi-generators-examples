import { os } from '@orpc/server'
import * as z from 'zod'
import { OrganizationSchema, OrganizationsSchema, PostOrganizationsSchema } from '../components'

export const getOrganizations = os
  .route({ method: 'GET', path: '/organizations', successDescription: '200 response' })
  .input(
    z.object({ nextToken: z.string().exactOptional(), maxResults: z.string().exactOptional() }),
  )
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
  .input(z.object({ organizationId: z.string() }))
  .output(OrganizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOrganizationsOrganizationId = os
  .route({
    method: 'PATCH',
    path: '/organizations/{organizationId}',
    successDescription: '200 response',
  })
  .input(
    z.object({
      organizationId: z.string(),
      description: z.string().max(4096).nullable().exactOptional(),
      name: z.string().max(4096).nullable().exactOptional(),
      paymentMethodId: z
        .string()
        .regex(/^las:payment-method:[a-f0-9]{32}$/)
        .exactOptional(),
      planId: z
        .string()
        .regex(/^(|las:organization:[a-z0-9-_]+\/)las:plan:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$/)
        .exactOptional(),
    }),
  )
  .output(OrganizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
