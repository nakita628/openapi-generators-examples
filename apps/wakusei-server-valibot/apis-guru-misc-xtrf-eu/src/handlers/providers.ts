import { os } from '@orpc/server'
import * as v from 'valibot'

export const getProvidersIds = os
  .route({
    method: 'GET',
    path: '/providers/ids',
    tags: ['Vendors'],
    summary: "Returns providers' internal identifiers.",
    description: "Returns providers' internal identifiers.",
  })
  .input(
    v.object({
      updatedSince: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersPersonsIds = os
  .route({
    method: 'GET',
    path: '/providers/persons/ids',
    tags: ['Vendors'],
    summary: "Returns persons' internal identifiers.",
    description: "Returns persons' internal identifiers.",
  })
  .input(
    v.object({
      updatedSince: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersPersonsPersonId = os
  .route({
    method: 'GET',
    path: '/providers/persons/{personId}',
    tags: ['Vendors'],
    summary: 'Returns person details.',
    description: 'Returns person details.',
  })
  .input(
    v.object({
      personId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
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
  .input(
    v.object({
      personId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersPersonsPersonIdContact = os
  .route({
    method: 'GET',
    path: '/providers/persons/{personId}/contact',
    tags: ['Vendors'],
    summary: 'Returns contact of a given person.',
    description: 'Returns contact of a given person.',
  })
  .input(
    v.object({
      personId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersPersonsPersonIdCustomFields = os
  .route({
    method: 'GET',
    path: '/providers/persons/{personId}/customFields',
    tags: ['Vendors'],
    summary: 'Returns custom fields of a given person.',
    description: 'Returns custom fields of a given person.',
  })
  .input(
    v.object({
      personId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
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
  .input(
    v.object({
      personId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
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
  .input(
    v.object({
      priceListId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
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
    v.object({
      providerId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      embed: v.optional(v.string()),
    }),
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
  .input(
    v.object({
      providerId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersProviderIdAddress = os
  .route({
    method: 'GET',
    path: '/providers/{providerId}/address',
    tags: ['Vendors'],
    summary: 'Returns address of a given provider.',
    description: 'Returns address of a given provider.',
  })
  .input(
    v.object({
      providerId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersProviderIdCompetencies = os
  .route({
    method: 'GET',
    path: '/providers/{providerId}/competencies',
    tags: ['Vendors'],
    summary: 'Returns competencies of a given provider.',
    description: 'Returns competencies of a given provider.',
  })
  .input(
    v.object({
      providerId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersProviderIdContact = os
  .route({
    method: 'GET',
    path: '/providers/{providerId}/contact',
    tags: ['Vendors'],
    summary: 'Returns contact of a given provider.',
    description: 'Returns contact of a given provider.',
  })
  .input(
    v.object({
      providerId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersProviderIdCorrespondenceAddress = os
  .route({
    method: 'GET',
    path: '/providers/{providerId}/correspondenceAddress',
    tags: ['Vendors'],
    summary: 'Returns correspondence address of a given provider.',
    description: 'Returns correspondence address of a given provider.',
  })
  .input(
    v.object({
      providerId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersProviderIdCustomFields = os
  .route({
    method: 'GET',
    path: '/providers/{providerId}/customFields',
    tags: ['Vendors'],
    summary: 'Returns custom fields of a given provider.',
    description: 'Returns custom fields of a given provider.',
  })
  .input(
    v.object({
      providerId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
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
  .input(
    v.object({
      providerId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
