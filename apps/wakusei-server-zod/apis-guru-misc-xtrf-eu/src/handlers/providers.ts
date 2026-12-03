import { os } from '@orpc/server'
import * as z from 'zod'

export const getProvidersIds = os
  .route({
    method: 'GET',
    path: '/providers/ids',
    tags: ['Vendors'],
    summary: "Returns providers' internal identifiers.",
    description: "Returns providers' internal identifiers.",
  })
  .input(z.object({ updatedSince: z.coerce.bigint().pipe(z.int64()).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersPersonsIds = os
  .route({
    method: 'GET',
    path: '/providers/persons/ids',
    tags: ['Vendors'],
    summary: "Returns persons' internal identifiers.",
    description: "Returns persons' internal identifiers.",
  })
  .input(z.object({ updatedSince: z.coerce.bigint().pipe(z.int64()).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersPersonsPersonId = os
  .route({
    method: 'GET',
    path: '/providers/persons/{personId}',
    tags: ['Vendors'],
    summary: 'Returns person details.',
    description: 'Returns person details.',
  })
  .input(z.object({ personId: z.coerce.bigint().pipe(z.int64()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProvidersPersonsPersonId = os
  .route({
    method: 'DELETE',
    path: '/providers/persons/{personId}',
    tags: ['Vendors'],
    summary: 'Removes a person.',
    description: 'Removes a person.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ personId: z.coerce.bigint().pipe(z.int64()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersPersonsPersonIdContact = os
  .route({
    method: 'GET',
    path: '/providers/persons/{personId}/contact',
    tags: ['Vendors'],
    summary: 'Returns contact of a given person.',
    description: 'Returns contact of a given person.',
  })
  .input(z.object({ personId: z.coerce.bigint().pipe(z.int64()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersPersonsPersonIdCustomFields = os
  .route({
    method: 'GET',
    path: '/providers/persons/{personId}/customFields',
    tags: ['Vendors'],
    summary: 'Returns custom fields of a given person.',
    description: 'Returns custom fields of a given person.',
  })
  .input(z.object({ personId: z.coerce.bigint().pipe(z.int64()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProvidersPersonsPersonIdNotificationInvitation = os
  .route({
    method: 'POST',
    path: '/providers/persons/{personId}/notification/invitation',
    tags: ['Vendors'],
    summary: 'Sends invitation to Vendor Portal.',
    description: 'Sends invitation to Vendor Portal.',
    successStatus: 201,
  })
  .input(z.object({ personId: z.coerce.bigint().pipe(z.int64()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProvidersPriceListsPriceListId = os
  .route({
    method: 'DELETE',
    path: '/providers/priceLists/{priceListId}',
    tags: ['Vendors'],
    summary: 'Removes a provider price list.',
    description: 'Removes a provider price list.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ priceListId: z.coerce.bigint().pipe(z.int64()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersProviderId = os
  .route({
    method: 'GET',
    path: '/providers/{providerId}',
    tags: ['Vendors'],
    summary: 'Returns provider details.',
    description: 'Returns provider details.',
  })
  .input(
    z.object({ providerId: z.coerce.bigint().pipe(z.int64()), embed: z.string().exactOptional() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProvidersProviderId = os
  .route({
    method: 'DELETE',
    path: '/providers/{providerId}',
    tags: ['Vendors'],
    summary: 'Removes a provider.',
    description: 'Removes a provider.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ providerId: z.coerce.bigint().pipe(z.int64()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersProviderIdAddress = os
  .route({
    method: 'GET',
    path: '/providers/{providerId}/address',
    tags: ['Vendors'],
    summary: 'Returns address of a given provider.',
    description: 'Returns address of a given provider.',
  })
  .input(z.object({ providerId: z.coerce.bigint().pipe(z.int64()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersProviderIdCompetencies = os
  .route({
    method: 'GET',
    path: '/providers/{providerId}/competencies',
    tags: ['Vendors'],
    summary: 'Returns competencies of a given provider.',
    description: 'Returns competencies of a given provider.',
  })
  .input(z.object({ providerId: z.coerce.bigint().pipe(z.int64()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersProviderIdContact = os
  .route({
    method: 'GET',
    path: '/providers/{providerId}/contact',
    tags: ['Vendors'],
    summary: 'Returns contact of a given provider.',
    description: 'Returns contact of a given provider.',
  })
  .input(z.object({ providerId: z.coerce.bigint().pipe(z.int64()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersProviderIdCorrespondenceAddress = os
  .route({
    method: 'GET',
    path: '/providers/{providerId}/correspondenceAddress',
    tags: ['Vendors'],
    summary: 'Returns correspondence address of a given provider.',
    description: 'Returns correspondence address of a given provider.',
  })
  .input(z.object({ providerId: z.coerce.bigint().pipe(z.int64()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersProviderIdCustomFields = os
  .route({
    method: 'GET',
    path: '/providers/{providerId}/customFields',
    tags: ['Vendors'],
    summary: 'Returns custom fields of a given provider.',
    description: 'Returns custom fields of a given provider.',
  })
  .input(z.object({ providerId: z.coerce.bigint().pipe(z.int64()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProvidersProviderIdNotificationInvitation = os
  .route({
    method: 'POST',
    path: '/providers/{providerId}/notification/invitation',
    tags: ['Vendors'],
    summary: 'Sends invitations to Vendor Portal.',
    description: 'Sends invitations to Vendor Portal.',
    successStatus: 201,
  })
  .input(z.object({ providerId: z.coerce.bigint().pipe(z.int64()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
