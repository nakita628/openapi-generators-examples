import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(
    v.object({
      firmware_hash: v.pipe(
        v.string(),
        v.description('SHA2 hash of device firmware'),
        v.metadata({
          examples: ['af88b1aaac0b222df8539f3ae1479b5c8eaeae41f1776b5dd2fa805cb33a1175'],
        }),
      ),
    }),
  )
  .output(v.array(DefaultAccountSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFirmwareFirmwareHashConfigIssues = os
  .route({
    method: 'GET',
    path: '/firmware/{firmware_hash}/config-issues',
    tags: ['firmware'],
    summary: 'Get default OS configuration issues of a device firmware',
    successDescription: 'Successful Response',
  })
  .input(
    v.object({
      firmware_hash: v.pipe(
        v.string(),
        v.description('SHA2 hash of device firmware'),
        v.metadata({
          examples: ['aa96e4d41a4b0ceb3f1ae4d94f3cb445621b9501e3a9c69e6b9eb37c5888a03c'],
        }),
      ),
    }),
  )
  .output(v.array(ConfigIssueSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFirmwareFirmwareHashExpiredCerts = os
  .route({
    method: 'GET',
    path: '/firmware/{firmware_hash}/expired-certs',
    tags: ['firmware'],
    summary: 'Get expired digital certificates embedded in a device firmware',
    successDescription: 'Successful Response',
  })
  .input(
    v.object({
      firmware_hash: v.pipe(
        v.string(),
        v.description('SHA2 hash of device firmware'),
        v.metadata({
          examples: ['ac7c090c34338ea6a3b335004755e24578e7e4eee739c5c33736f0822b64907e'],
        }),
      ),
    }),
  )
  .output(v.array(ExpiredCertSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFirmwareFirmwareHashPrivateKeys = os
  .route({
    method: 'GET',
    path: '/firmware/{firmware_hash}/private-keys',
    tags: ['firmware'],
    summary: 'Get private crypto keys embedded in a device firmware',
    successDescription: 'Successful Response',
  })
  .input(
    v.object({
      firmware_hash: v.pipe(
        v.string(),
        v.description('SHA2 hash of device firmware'),
        v.metadata({
          examples: ['90e3e68e1c61850f20c50e551816d47d484d7feb46890f5bc0a0e0dab3e3ba0b'],
        }),
      ),
    }),
  )
  .output(v.array(CryptoKeySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFirmwareFirmwareHashRisk = os
  .route({
    method: 'GET',
    path: '/firmware/{firmware_hash}/risk',
    tags: ['firmware'],
    summary: 'Get iot device firmware risk analysis',
    successDescription: 'Successful Response',
  })
  .input(
    v.object({
      firmware_hash: v.pipe(
        v.string(),
        v.description('SHA2 hash of device firmware'),
        v.metadata({
          examples: ['af88b1aaac0b222df8539f3ae1479b5c8eaeae41f1776b5dd2fa805cb33a1175'],
        }),
      ),
    }),
  )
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
  .input(
    v.object({
      firmware_hash: v.pipe(
        v.string(),
        v.description('SHA2 hash of device firmware'),
        v.metadata({
          examples: ['52841661d61e00649451cc471e9b56d169df8041926b1252bb3fd0710c27b12c'],
        }),
      ),
    }),
  )
  .output(v.array(WeakCertSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFirmwareFirmwareHashWeakKeys = os
  .route({
    method: 'GET',
    path: '/firmware/{firmware_hash}/weak-keys',
    tags: ['firmware'],
    summary: 'Get weak crypto keys with short length',
    successDescription: 'Successful Response',
  })
  .input(
    v.object({
      firmware_hash: v.pipe(
        v.string(),
        v.description('SHA2 hash of device firmware'),
        v.metadata({
          examples: ['852031776c09f8152c90496f2c3fac85b46a938d20612d7fc03eea8aab46f23e'],
        }),
      ),
    }),
  )
  .output(v.array(CryptoKeySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
