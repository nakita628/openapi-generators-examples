import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AddressTypeSchema,
  BusinessNameLifecycleStateSchema,
  ElectronicAddressTypeSchema,
  GenderSchema,
  LegalEntityTypeSchema,
  LicenseLifecycleStateSchema,
  LicenseTypeSchema,
  NameDirectionSchema,
  NamePrefixSchema,
  NameTypeSchema,
  RegisteredIdentifierTypeSchema,
  RoleSchema,
} from '../components'

export const getClassificationsAddressTypes = os
  .route({
    method: 'GET',
    path: '/classifications/address-types',
    tags: ['Address Types'],
    summary: 'Retrieve a list of address types',
    successDescription: 'Address types were retrieved successfully',
  })
  .output(type(AddressTypeSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClassificationsBusinessNameLifecycleStates = os
  .route({
    method: 'GET',
    path: '/classifications/business-name-lifecycle-states',
    tags: ['Business Name Lifecycle States'],
    summary: 'Retrieve a list of business name lifecycle states',
    successDescription: 'Business name lifecycle states were retrieved successfully',
  })
  .output(type(BusinessNameLifecycleStateSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClassificationsElectronicAddressTypes = os
  .route({
    method: 'GET',
    path: '/classifications/electronic-address-types',
    tags: ['Electronic Address Types'],
    summary: 'Retrieve a list of electronic address types',
    successDescription: 'Electronic address types were retrieved successfully',
  })
  .output(type(ElectronicAddressTypeSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClassificationsGenders = os
  .route({
    method: 'GET',
    path: '/classifications/genders',
    tags: ['Genders'],
    summary: 'Retrieve a list of genders',
    successDescription: 'Genders were retrieved successfully',
  })
  .output(type(GenderSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClassificationsLegalEntityTypes = os
  .route({
    method: 'GET',
    path: '/classifications/legal-entity-types',
    tags: ['Legal Entity Types'],
    summary: 'Retrieve a list of legal entity types',
    successDescription: 'Legal entity types were retrieved successfully',
  })
  .output(type(LegalEntityTypeSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClassificationsLicenseLifecycleStates = os
  .route({
    method: 'GET',
    path: '/classifications/license-lifecycle-states',
    tags: ['License Lifecycle States'],
    summary: 'Retrieve a list of license lifecycle states',
    successDescription: 'License lifecycle states were retrieved successfully',
  })
  .output(type(LicenseLifecycleStateSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClassificationsLicenseTypes = os
  .route({
    method: 'GET',
    path: '/classifications/license-types',
    tags: ['License Types'],
    summary: 'Retrieve a list of license types',
    successDescription: 'License types were retrieved successfully',
  })
  .output(type(LicenseTypeSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClassificationsNameDirections = os
  .route({
    method: 'GET',
    path: '/classifications/name-directions',
    tags: ['Name Directions'],
    summary: 'Retrieve a list of name directions',
    successDescription: 'Name directions were retrieved successfully',
  })
  .output(type(NameDirectionSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClassificationsNamePrefixes = os
  .route({
    method: 'GET',
    path: '/classifications/name-prefixes',
    tags: ['Name Prefixes'],
    summary: 'Retrieve a list of name prefixes',
    successDescription: 'Name prefixes were retrieved successfully',
  })
  .output(type(NamePrefixSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClassificationsNameTypes = os
  .route({
    method: 'GET',
    path: '/classifications/name-types',
    tags: ['Name Types'],
    summary: 'Retrieve a list of name types',
    successDescription: 'Name types were retrieved successfully',
  })
  .output(type(NameTypeSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClassificationsRegisteredIdentifierTypes = os
  .route({
    method: 'GET',
    path: '/classifications/registered-identifier-types',
    tags: ['Registered Identifier Types'],
    summary: 'Retrieve a list of registered identifier types',
    successDescription: 'Registered identifier types were retrieved successfully',
  })
  .output(type(RegisteredIdentifierTypeSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClassificationsRoles = os
  .route({
    method: 'GET',
    path: '/classifications/roles',
    tags: ['Roles'],
    summary: 'Retrieve a list of roles',
    successDescription: 'Roles were retrieved successfully',
  })
  .output(type(RoleSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
