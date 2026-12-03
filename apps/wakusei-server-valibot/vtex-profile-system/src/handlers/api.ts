import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      ttl: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [365] }),
        ),
      ),
      birthDate: v.optional(
        v.pipe(
          v.string(),
          v.description("Client's birth date in ISO 8601 format."),
          v.metadata({ examples: ['1925-11-17'] }),
        ),
      ),
      document: v.pipe(
        v.string(),
        v.description("Client's document."),
        v.metadata({ examples: ['12345678900'] }),
      ),
      documentType: v.pipe(
        v.string(),
        v.description('Type of document informed in `document`.'),
        v.metadata({ examples: ['CPF'] }),
      ),
      email: v.pipe(
        v.string(),
        v.description("Client's email address."),
        v.metadata({ examples: ['john.doe@example.com'] }),
      ),
      firstName: v.pipe(
        v.string(),
        v.description("Client's first name."),
        v.metadata({ examples: ['John'] }),
      ),
      lastName: v.pipe(
        v.string(),
        v.description("Client's last name."),
        v.metadata({ examples: ['Doe'] }),
      ),
    }),
  )
  .output(v.object({}))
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
  .output(v.object({}))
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
  .input(
    v.object({
      profileId: v.pipe(
        v.string(),
        v.metadata({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
      ),
      alternativeKey: v.optional(v.pipe(v.string(), v.metadata({ examples: ['email'] }))),
    }),
  )
  .output(v.array(v.any()))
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
  .input(
    v.object({
      profileId: v.pipe(
        v.string(),
        v.metadata({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
      ),
    }),
  )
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
    v.object({
      profileId: v.pipe(
        v.string(),
        v.metadata({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
      ),
      alternativeKey: v.optional(v.pipe(v.string(), v.metadata({ examples: ['email'] }))),
      ttl: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [365] }),
        ),
      ),
      birthDate: v.optional(ProfilePropertiesBirthDateSchema),
      document: v.optional(ProfilePropertiesDocumentSchema),
      documentType: v.optional(ProfilePropertiesDocumentTypeSchema),
      email: v.optional(ProfilePropertiesEmailSchema),
      firstName: v.optional(ProfilePropertiesFirstNameSchema),
      lastName: v.optional(ProfilePropertiesLastNameSchema),
    }),
  )
  .output(v.object({}))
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
  .input(
    v.object({
      profileId: v.pipe(
        v.string(),
        v.metadata({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
      ),
      alternativeKey: v.optional(v.pipe(v.string(), v.metadata({ examples: ['email'] }))),
    }),
  )
  .output(v.array(v.any()))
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
    v.object({
      profileId: v.pipe(
        v.string(),
        v.metadata({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
      ),
      alternativeKey: v.optional(v.pipe(v.string(), v.metadata({ examples: ['email'] }))),
      administrativeAreaLevel1: v.pipe(
        v.string(),
        v.description('Name of administrative area, such as the state or province.'),
        v.metadata({ examples: ['RJ'] }),
      ),
      countryCode: v.optional(
        v.pipe(
          v.string(),
          v.description('Two letter country code.'),
          v.metadata({ examples: ['BR'] }),
        ),
      ),
      countryName: v.pipe(
        v.string(),
        v.description('Name of the address country.'),
        v.metadata({ examples: ['Brasil'] }),
      ),
      locality: v.pipe(
        v.string(),
        v.description('Name of address locality, such as the city.'),
        v.metadata({ examples: ['Locality'] }),
      ),
      localityAreaLevel1: v.pipe(
        v.string(),
        v.description('Name of the address locality area, such as the neighborhood or district.'),
        v.metadata({ examples: ['Locality area'] }),
      ),
      postalCode: v.pipe(
        v.string(),
        v.description('Address postal code.'),
        v.metadata({ examples: ['20200-000'] }),
      ),
      route: v.pipe(
        v.string(),
        v.description('Address route or street name.'),
        v.metadata({ examples: ['51'] }),
      ),
      streetNumber: v.pipe(
        v.string(),
        v.description('Address street number.'),
        v.metadata({ examples: ['999'] }),
      ),
    }),
  )
  .output(v.object({}))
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
  .input(
    v.object({
      profileId: v.pipe(
        v.string(),
        v.metadata({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
      ),
      alternativeKey: v.optional(v.pipe(v.string(), v.metadata({ examples: ['email'] }))),
    }),
  )
  .output(v.array(v.any()))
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
    v.object({
      profileId: v.pipe(
        v.string(),
        v.metadata({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
      ),
      addressId: v.pipe(
        v.string(),
        v.metadata({ examples: ['bf82180e-cf9e-4089-9af6-ae1518555992'] }),
      ),
      alternativeKey: v.optional(v.pipe(v.string(), v.metadata({ examples: ['email'] }))),
    }),
  )
  .output(v.object({}))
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
    v.object({
      profileId: v.pipe(
        v.string(),
        v.metadata({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
      ),
      addressId: v.pipe(
        v.string(),
        v.metadata({ examples: ['bf82180e-cf9e-4089-9af6-ae1518555992'] }),
      ),
      alternativeKey: v.optional(v.pipe(v.string(), v.metadata({ examples: ['email'] }))),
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
    v.object({
      profileId: v.pipe(
        v.string(),
        v.metadata({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
      ),
      addressId: v.pipe(
        v.string(),
        v.metadata({ examples: ['bf82180e-cf9e-4089-9af6-ae1518555992'] }),
      ),
      alternativeKey: v.optional(v.pipe(v.string(), v.metadata({ examples: ['email'] }))),
      administrativeAreaLevel1: v.optional(AddressPropertiesAdministrativeAreaLevel1Schema),
      countryCode: v.optional(AddressPropertiesCountryCodeSchema),
      countryName: v.optional(AddressPropertiesCountryNameSchema),
      locality: v.optional(AddressPropertiesLocalitySchema),
      localityAreaLevel1: v.optional(AddressPropertiesLocalityAreaLevel1Schema),
      postalCode: v.optional(AddressPropertiesPostalCodeSchema),
      route: v.optional(AddressPropertiesCountryNameSchema),
      streetNumber: v.optional(AddressPropertiesCountryNameSchema),
    }),
  )
  .output(v.object({}))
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
    v.object({
      profileId: v.pipe(
        v.string(),
        v.metadata({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
      ),
      addressId: v.pipe(
        v.string(),
        v.metadata({ examples: ['bf82180e-cf9e-4089-9af6-ae1518555992'] }),
      ),
      reason: v.pipe(v.string(), v.metadata({ examples: ['data-validation'] })),
      alternativeKey: v.optional(v.pipe(v.string(), v.metadata({ examples: ['email'] }))),
    }),
  )
  .output(v.object({}))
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
      v.object({
        profileId: v.pipe(
          v.string(),
          v.metadata({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        ),
        addressId: v.pipe(
          v.string(),
          v.metadata({ examples: ['bf82180e-cf9e-4089-9af6-ae1518555992'] }),
        ),
        addressVersionId: v.pipe(
          v.string(),
          v.metadata({ examples: ['86dfae79-1d23-43f2-a643-2fc8f1839461'] }),
        ),
        reason: v.pipe(v.string(), v.metadata({ examples: ['data-validation'] })),
        alternativeKey: v.optional(v.pipe(v.string(), v.metadata({ examples: ['email'] }))),
      }),
    )
    .output(v.object({}))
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
      v.object({
        profileId: v.pipe(
          v.string(),
          v.metadata({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        ),
        addressId: v.pipe(
          v.string(),
          v.metadata({ examples: ['bf82180e-cf9e-4089-9af6-ae1518555992'] }),
        ),
        addressVersionId: v.pipe(
          v.string(),
          v.metadata({ examples: ['86dfae79-1d23-43f2-a643-2fc8f1839461'] }),
        ),
        reason: v.pipe(v.string(), v.metadata({ examples: ['data-validation'] })),
        alternativeKey: v.optional(v.pipe(v.string(), v.metadata({ examples: ['email'] }))),
      }),
    )
    .output(v.object({}))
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
  .input(
    v.object({
      profileId: v.pipe(
        v.string(),
        v.metadata({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
      ),
      alternativeKey: v.optional(v.pipe(v.string(), v.metadata({ examples: ['email'] }))),
    }),
  )
  .output(v.array(v.any()))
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
  .input(
    v.object({
      profileId: v.pipe(
        v.string(),
        v.metadata({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
      ),
      alternativeKey: v.optional(v.pipe(v.string(), v.metadata({ examples: ['email'] }))),
    }),
  )
  .output(v.object({}))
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
  .input(
    v.object({
      profileId: v.pipe(
        v.string(),
        v.metadata({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
      ),
      alternativeKey: v.optional(v.pipe(v.string(), v.metadata({ examples: ['email'] }))),
    }),
  )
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
  .input(
    v.object({
      profileId: v.pipe(
        v.string(),
        v.metadata({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
      ),
      alternativeKey: v.optional(v.pipe(v.string(), v.metadata({ examples: ['email'] }))),
    }),
  )
  .output(v.object({}))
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
  .input(
    v.object({
      profileId: v.pipe(
        v.string(),
        v.metadata({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
      ),
    }),
  )
  .output(v.array(v.object({})))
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
    v.object({
      profileId: v.pipe(
        v.string(),
        v.metadata({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
      ),
      reason: v.pipe(v.string(), v.metadata({ examples: ['data-validation'] })),
      alternativeKey: v.optional(v.pipe(v.string(), v.metadata({ examples: ['email'] }))),
    }),
  )
  .output(v.array(v.any()))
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
  .input(
    v.object({
      profileId: v.pipe(
        v.string(),
        v.metadata({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
      ),
      profileVersionId: v.pipe(
        v.string(),
        v.metadata({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
      ),
    }),
  )
  .output(v.array(v.any()))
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
    v.object({
      profileId: v.pipe(
        v.string(),
        v.metadata({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
      ),
      profileVersionId: v.pipe(
        v.string(),
        v.metadata({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
      ),
      reason: v.pipe(v.string(), v.metadata({ examples: ['data-validation'] })),
    }),
  )
  .output(v.array(v.any()))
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
  .output(v.object({}))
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
  .input(
    v.object({
      prospectId: v.pipe(
        v.string(),
        v.metadata({ examples: ['51clk394-8534-447e-a0ca-1803p669c987'] }),
      ),
    }),
  )
  .output(v.array(v.any()))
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
  .input(
    v.object({
      prospectId: v.pipe(
        v.string(),
        v.metadata({ examples: ['51clk394-8534-447e-a0ca-1803p669c987'] }),
      ),
    }),
  )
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
  .input(
    v.object({
      prospectId: v.pipe(
        v.string(),
        v.metadata({ examples: ['51clk394-8534-447e-a0ca-1803p669c987'] }),
      ),
    }),
  )
  .output(v.object({}))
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
  .input(
    v.object({
      prospectId: v.pipe(
        v.string(),
        v.metadata({ examples: ['51clk394-8534-447e-a0ca-1803p669c987'] }),
      ),
      reason: v.pipe(v.string(), v.metadata({ examples: ['data-validation'] })),
    }),
  )
  .output(v.array(v.any()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
