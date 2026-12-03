import { os } from '@orpc/server'
import { type } from 'arktype'
import { ProspectSchema, SchemaSchema } from '../components'

export const postApiStorageProfileSystemProfiles = os
  .route({
    method: 'POST',
    path: '/api/storage/profile-system/profiles',
    tags: ['Profiles'],
    summary: 'Create client profile',
    description:
      "Creates new client profile.\n\r\n\r> Since your store's profile schema is customizable, the schema and examples presented below may differ from yours. Your integration must be adapted accordingly.\n\r\n\r> The `id` field returned by this request is the `profileId` used to retrieve information on a specific profile later.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.",
    successStatus: 201,
  })
  .input(
    type({
      'ttl?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'birthDate?': type('string').describe("Client's birth date in ISO 8601 format."),
      document: type('string').describe("Client's document."),
      documentType: type('string').describe('Type of document informed in `document`.'),
      email: type('string').describe("Client's email address."),
      firstName: type('string').describe("Client's first name."),
      lastName: type('string').describe("Client's last name."),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiStorageProfileSystemProfilesSchema = os
  .route({
    method: 'PUT',
    path: '/api/storage/profile-system/profiles/schema',
    tags: ['Schemas'],
    summary: 'Create or update profile schema',
    description:
      'Creates or updates profile schema.\n\r\n\r> Each account has one profile schema. Updating it with this request will substitute the previous version.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.',
    successStatus: 201,
  })
  .input(SchemaSchema)
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiStorageProfileSystemProfilesProfileId = os
  .route({
    method: 'GET',
    path: '/api/storage/profile-system/profiles/{profileId}',
    tags: ['Profiles'],
    summary: 'Get profile',
    description:
      "Retrieves the information of a specific client, by its `profileId`.\n\r\n\r> Since your store's profile schema is customizable, the schema and examples presented below may differ from yours. Your integration must be adapted accordingly.\n\r\n\r> For security and privacy reasons, this request returns masked profile data. For unmasked information, see Get unmasked profile.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.",
  })
  .input(type({ profileId: type('string'), 'alternativeKey?': type('string') }))
  .output(type('unknown[]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiStorageProfileSystemProfilesProfileId = os
  .route({
    method: 'DELETE',
    path: '/api/storage/profile-system/profiles/{profileId}',
    tags: ['Profiles'],
    summary: 'Delete client profile',
    description:
      'Deletes a client profile by `profileId`.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(type({ profileId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiStorageProfileSystemProfilesProfileId = os
  .route({
    method: 'PATCH',
    path: '/api/storage/profile-system/profiles/{profileId}',
    tags: ['Profiles'],
    summary: 'Updates client profile',
    description:
      "Updates one or more fields of an existing client profile.\n\r\n\r> Since your store's profile schema is customizable, the schema and examples presented below may differ from yours. Your integration must be adapted accordingly.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.",
  })
  .input(
    type({
      profileId: type('string'),
      'alternativeKey?': type('string'),
      'ttl?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'birthDate?': ProfilePropertiesBirthDateSchema,
      'document?': ProfilePropertiesDocumentSchema,
      'documentType?': ProfilePropertiesDocumentTypeSchema,
      'email?': ProfilePropertiesEmailSchema,
      'firstName?': ProfilePropertiesFirstNameSchema,
      'lastName?': ProfilePropertiesLastNameSchema,
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiStorageProfileSystemProfilesProfileIdAddresses = os
  .route({
    method: 'GET',
    path: '/api/storage/profile-system/profiles/{profileId}/addresses',
    tags: ['Addresses'],
    summary: 'Get client addresses',
    description:
      'Retrieves information of all addresses of a given client, by its `profileId`.\n\r\n\r> For security and privacy reasons, this request returns masked address data. For unmasked information, see Get unmasked client addresses.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.',
  })
  .input(type({ profileId: type('string'), 'alternativeKey?': type('string') }))
  .output(type('unknown[]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiStorageProfileSystemProfilesProfileIdAddresses = os
  .route({
    method: 'POST',
    path: '/api/storage/profile-system/profiles/{profileId}/addresses',
    tags: ['Addresses'],
    summary: 'Create client address',
    description:
      'Creates new address for a given client profile.\n\r\n\r> The `id` field returned by this request is the `addressId` used to retrieve or update information of a specific address later.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.',
    successStatus: 201,
  })
  .input(
    type({
      profileId: type('string'),
      'alternativeKey?': type('string'),
      administrativeAreaLevel1: type('string').describe(
        'Name of administrative area, such as the state or province.',
      ),
      'countryCode?': type('string').describe('Two letter country code.'),
      countryName: type('string').describe('Name of the address country.'),
      locality: type('string').describe('Name of address locality, such as the city.'),
      localityAreaLevel1: type('string').describe(
        'Name of the address locality area, such as the neighborhood or district.',
      ),
      postalCode: type('string').describe('Address postal code.'),
      route: type('string').describe('Address route or street name.'),
      streetNumber: type('string').describe('Address street number.'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiStorageProfileSystemProfilesProfileIdAddressesUnmask = os
  .route({
    method: 'GET',
    path: '/api/storage/profile-system/profiles/{profileId}/addresses/unmask',
    tags: ['Addresses'],
    summary: 'Get unmasked client addresses',
    description:
      'Retrieves unmasked information of all addresses of a given client, by its `profileId`.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.',
  })
  .input(type({ profileId: type('string'), 'alternativeKey?': type('string') }))
  .output(type('unknown[]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiStorageProfileSystemProfilesProfileIdAddressesAddressId = os
  .route({
    method: 'GET',
    path: '/api/storage/profile-system/profiles/{profileId}/addresses/{addressId}',
    tags: ['Addresses'],
    summary: 'Get address',
    description:
      'Retrieves information of a specific address of a given client, by its respectives `adderssId` and `profileId`.\n\r\n\r> For security and privacy reasons, this request returns masked address data. For unmasked information, see Get unmasked address.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.',
  })
  .input(
    type({
      profileId: type('string'),
      addressId: type('string'),
      'alternativeKey?': type('string'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiStorageProfileSystemProfilesProfileIdAddressesAddressId = os
  .route({
    method: 'DELETE',
    path: '/api/storage/profile-system/profiles/{profileId}/addresses/{addressId}',
    tags: ['Addresses'],
    summary: 'Delete address',
    description:
      "Deletes a client's address by `profileId` and `addressId`.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.",
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(
    type({
      profileId: type('string'),
      addressId: type('string'),
      'alternativeKey?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiStorageProfileSystemProfilesProfileIdAddressesAddressId = os
  .route({
    method: 'PATCH',
    path: '/api/storage/profile-system/profiles/{profileId}/addresses/{addressId}',
    tags: ['Addresses'],
    summary: 'Update client address',
    description:
      'Updates one or more fields of an existing address for a given client profile.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.',
  })
  .input(
    type({
      profileId: type('string'),
      addressId: type('string'),
      'alternativeKey?': type('string'),
      'administrativeAreaLevel1?': AddressPropertiesAdministrativeAreaLevel1Schema,
      'countryCode?': AddressPropertiesCountryCodeSchema,
      'countryName?': AddressPropertiesCountryNameSchema,
      'locality?': AddressPropertiesLocalitySchema,
      'localityAreaLevel1?': AddressPropertiesLocalityAreaLevel1Schema,
      'postalCode?': AddressPropertiesPostalCodeSchema,
      'route?': AddressPropertiesCountryNameSchema,
      'streetNumber?': AddressPropertiesCountryNameSchema,
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdUnmask = os
  .route({
    method: 'GET',
    path: '/api/storage/profile-system/profiles/{profileId}/addresses/{addressId}/unmask',
    tags: ['Addresses'],
    summary: 'Get unmasked address',
    description:
      'Retrieves unmasked information of a specific address of a given client, by its respectives `adderssId` and `profileId`.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.',
  })
  .input(
    type({
      profileId: type('string'),
      addressId: type('string'),
      reason: type('string'),
      'alternativeKey?': type('string'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdVersionsAddressVersionId =
  os
    .route({
      method: 'GET',
      path: '/api/storage/profile-system/profiles/{profileId}/addresses/{addressId}/versions/{addressVersionId}',
      tags: ['Addresses'],
      summary: 'Get address by version',
      description:
        'Retrieves information of a specific version address of a given client.\n\r\n\r> For security and privacy reasons, this request returns masked address data by version. For unmasked information, see Get unmasked address by version.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.',
    })
    .input(
      type({
        profileId: type('string'),
        addressId: type('string'),
        addressVersionId: type('string'),
        reason: type('string'),
        'alternativeKey?': type('string'),
      }),
    )
    .output(type({}))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdVersionsAddressVersionIdUnmask =
  os
    .route({
      method: 'GET',
      path: '/api/storage/profile-system/profiles/{profileId}/addresses/{addressId}/versions/{addressVersionId}/unmask',
      tags: ['Addresses'],
      summary: 'Get unmasked address by version',
      description:
        'Retrieves unmasked information of a specific address version of a given client.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.',
    })
    .input(
      type({
        profileId: type('string'),
        addressId: type('string'),
        addressVersionId: type('string'),
        reason: type('string'),
        'alternativeKey?': type('string'),
      }),
    )
    .output(type({}))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiStorageProfileSystemProfilesProfileIdPurchaseInfo = os
  .route({
    method: 'GET',
    path: '/api/storage/profile-system/profiles/{profileId}/purchase-info',
    tags: ['Purchase information'],
    summary: 'Get purchase information',
    description:
      'Retrieves purchase information of a given client, by its `profileId`.\n\r\n\r> For security and privacy reasons, this request returns masked data. For unmasked information, see Get unmasked purchase information.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.',
  })
  .input(type({ profileId: type('string'), 'alternativeKey?': type('string') }))
  .output(type('unknown[]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiStorageProfileSystemProfilesProfileIdPurchaseInfo = os
  .route({
    method: 'POST',
    path: '/api/storage/profile-system/profiles/{profileId}/purchase-info',
    tags: ['Purchase information'],
    summary: 'Create purchase information',
    description:
      'Creates purchase information for a given client profile.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.',
    successStatus: 201,
  })
  .input(type({ profileId: type('string'), 'alternativeKey?': type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiStorageProfileSystemProfilesProfileIdPurchaseInfo = os
  .route({
    method: 'DELETE',
    path: '/api/storage/profile-system/profiles/{profileId}/purchase-info',
    tags: ['Purchase information'],
    summary: 'Delete purchase information',
    description:
      'Deletes purchase informaiton by `profileId`.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(type({ profileId: type('string'), 'alternativeKey?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiStorageProfileSystemProfilesProfileIdPurchaseInfo = os
  .route({
    method: 'PATCH',
    path: '/api/storage/profile-system/profiles/{profileId}/purchase-info',
    tags: ['Purchase information'],
    summary: 'Update purchase information',
    description:
      'Updates one or more fields of existing purchase information for a given client profile.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.',
  })
  .input(type({ profileId: type('string'), 'alternativeKey?': type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiStorageProfileSystemProfilesProfileIdPurchaseInfoUnmask = os
  .route({
    method: 'GET',
    path: '/api/storage/profile-system/profiles/{profileId}/purchase-info/unmask',
    tags: ['Purchase information'],
    summary: 'Get unmasked purchase information',
    description:
      'Retrieves unmasked purchase information of a given client, by its `profileId`.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.',
  })
  .input(type({ profileId: type('string') }))
  .output(type(type({})).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiStorageProfileSystemProfilesProfileIdUnmask = os
  .route({
    method: 'GET',
    path: '/api/storage/profile-system/profiles/{profileId}/unmask',
    tags: ['Profiles'],
    summary: 'Get unmasked profile',
    description:
      "Retrieves unmasked information of a specific client, by its `profileId`.\n\r\n\r> Since your store's profile schema is customizable, the schema and examples presented below may differ from yours. Your integration must be adapted accordingly.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.",
  })
  .input(
    type({ profileId: type('string'), reason: type('string'), 'alternativeKey?': type('string') }),
  )
  .output(type('unknown[]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiStorageProfileSystemProfilesProfileIdVersionsProfileVersionId = os
  .route({
    method: 'GET',
    path: '/api/storage/profile-system/profiles/{profileId}/versions/{profileVersionId}',
    tags: ['Profiles'],
    summary: 'Get profile by version',
    description:
      "Retrieves the information of a specific version of a client profile.\n\r\n\r> Since your store's profile schema is customizable, the schema and examples presented below may differ from yours. Your integration must be adapted accordingly.\n\r\n\r> For security and privacy reasons, this request returns masked profile data. For unmasked information, see Get unmasked profile by version.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.",
  })
  .input(type({ profileId: type('string'), profileVersionId: type('string') }))
  .output(type('unknown[]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiStorageProfileSystemProfilesProfileIdVersionsProfileVersionIdUnmask = os
  .route({
    method: 'GET',
    path: '/api/storage/profile-system/profiles/{profileId}/versions/{profileVersionId}/unmask',
    tags: ['Profiles'],
    summary: 'Get unmasked profile by version',
    description:
      "Retrieves unmasked information of a specific version of a client profile.\n\r\n\r> Since your store's profile schema is customizable, the schema and examples presented below may differ from yours. Your integration must be adapted accordingly.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.",
  })
  .input(
    type({ profileId: type('string'), profileVersionId: type('string'), reason: type('string') }),
  )
  .output(type('unknown[]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiStorageProfileSystemProspects = os
  .route({
    method: 'POST',
    path: '/api/storage/profile-system/prospects',
    tags: ['Prospects'],
    summary: 'Create prospect',
    description:
      'Creates new prospect.\n\r\n\r> The `id` field returned by this request is the `prospectId` used to retrieve information on a specific prospect later.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.',
    successStatus: 201,
  })
  .input(ProspectSchema)
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiStorageProfileSystemProspectsProspectId = os
  .route({
    method: 'GET',
    path: '/api/storage/profile-system/prospects/{prospectId}',
    tags: ['Prospects'],
    summary: 'Get prospect',
    description:
      'Retrieves the information of a specific prospect, by its `prospectId`.\n\r\n\r> For security and privacy reasons, this request returns masked prospect data. For unmasked information, see Get unmasked prospect.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.',
  })
  .input(type({ prospectId: type('string') }))
  .output(type('unknown[]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiStorageProfileSystemProspectsProspectId = os
  .route({
    method: 'DELETE',
    path: '/api/storage/profile-system/prospects/{prospectId}',
    tags: ['Prospects'],
    summary: 'Delete prospect',
    description:
      'Deletes a prospect by `prospectId`.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(type({ prospectId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiStorageProfileSystemProspectsProspectId = os
  .route({
    method: 'PATCH',
    path: '/api/storage/profile-system/prospects/{prospectId}',
    tags: ['Prospects'],
    summary: 'Update prospect',
    description:
      'Updates one or more fields of an existing prospect.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.',
  })
  .input(type({ prospectId: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiStorageProfileSystemProspectsProspectIdUnmask = os
  .route({
    method: 'GET',
    path: '/api/storage/profile-system/prospects/{prospectId}/unmask',
    tags: ['Prospects'],
    summary: 'Get unmasked prospect',
    description:
      'Retrieves unmasked information of a specific prospect, by its `prospectId`.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.',
  })
  .input(type({ prospectId: type('string'), reason: type('string') }))
  .output(type('unknown[]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
