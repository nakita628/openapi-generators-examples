import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ConfigIssueSchema,
  CryptoKeySchema,
  DefaultAccountSchema,
  ExpiredCertSchema,
  FirmwareRiskSchema,
  WeakCertSchema,
} from '../components'

export const getFirmwareFirmwareHashAccounts = os
  .route({
    method: 'GET',
    path: '/firmware/{firmware_hash}/accounts',
    tags: ['firmware'],
    summary: 'Get default accounts and password hashes of a firmware',
    successDescription: 'Successful Response',
  })
  .input(type({ firmware_hash: type('string').describe('SHA2 hash of device firmware') }))
  .output(type(DefaultAccountSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFirmwareFirmwareHashConfigIssues = os
  .route({
    method: 'GET',
    path: '/firmware/{firmware_hash}/config-issues',
    tags: ['firmware'],
    summary: 'Get default OS configuration issues of a device firmware',
    successDescription: 'Successful Response',
  })
  .input(type({ firmware_hash: type('string').describe('SHA2 hash of device firmware') }))
  .output(type(ConfigIssueSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFirmwareFirmwareHashExpiredCerts = os
  .route({
    method: 'GET',
    path: '/firmware/{firmware_hash}/expired-certs',
    tags: ['firmware'],
    summary: 'Get expired digital certificates embedded in a device firmware',
    successDescription: 'Successful Response',
  })
  .input(type({ firmware_hash: type('string').describe('SHA2 hash of device firmware') }))
  .output(type(ExpiredCertSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFirmwareFirmwareHashPrivateKeys = os
  .route({
    method: 'GET',
    path: '/firmware/{firmware_hash}/private-keys',
    tags: ['firmware'],
    summary: 'Get private crypto keys embedded in a device firmware',
    successDescription: 'Successful Response',
  })
  .input(type({ firmware_hash: type('string').describe('SHA2 hash of device firmware') }))
  .output(type(CryptoKeySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFirmwareFirmwareHashRisk = os
  .route({
    method: 'GET',
    path: '/firmware/{firmware_hash}/risk',
    tags: ['firmware'],
    summary: 'Get iot device firmware risk analysis',
    successDescription: 'Successful Response',
  })
  .input(type({ firmware_hash: type('string').describe('SHA2 hash of device firmware') }))
  .output(FirmwareRiskSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFirmwareFirmwareHashWeakCerts = os
  .route({
    method: 'GET',
    path: '/firmware/{firmware_hash}/weak-certs',
    tags: ['firmware'],
    summary:
      'Get certificates with weak fingerprinting algorithms that are mebedded in a device firmware',
    successDescription: 'Successful Response',
  })
  .input(type({ firmware_hash: type('string').describe('SHA2 hash of device firmware') }))
  .output(type(WeakCertSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFirmwareFirmwareHashWeakKeys = os
  .route({
    method: 'GET',
    path: '/firmware/{firmware_hash}/weak-keys',
    tags: ['firmware'],
    summary: 'Get weak crypto keys with short length',
    successDescription: 'Successful Response',
  })
  .input(type({ firmware_hash: type('string').describe('SHA2 hash of device firmware') }))
  .output(type(CryptoKeySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
