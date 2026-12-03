import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  ConfigIssueSchema,
  CryptoKeySchema,
  DefaultAccountSchema,
  DeviceFeaturesSchema,
  DeviceInfoSchema,
  ExpiredCertSchema,
  FirmwareRiskSchema,
  WeakCertSchema,
} from './components'

export const contract = {
  postDeviceDetect: oc
    .route({
      method: 'POST',
      path: '/device/detect',
      tags: ['device'],
      summary: 'Detect iot device by service banners and mac address',
      description:
        'Use device service banners and mac address captured by your network port scanner, vulnerability assessment or asset discovery tools to detect device maker, model and firmware information',
      successDescription: 'Successful Response',
    })
    .input(DeviceFeaturesSchema)
    .output(DeviceInfoSchema),
  getFirmwareFirmwareHashAccounts: oc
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
    .output(v.array(DefaultAccountSchema)),
  getFirmwareFirmwareHashConfigIssues: oc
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
    .output(v.array(ConfigIssueSchema)),
  getFirmwareFirmwareHashExpiredCerts: oc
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
    .output(v.array(ExpiredCertSchema)),
  getFirmwareFirmwareHashPrivateKeys: oc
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
    .output(v.array(CryptoKeySchema)),
  getFirmwareFirmwareHashRisk: oc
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
    .output(FirmwareRiskSchema),
  getFirmwareFirmwareHashWeakCerts: oc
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
    .output(v.array(WeakCertSchema)),
  getFirmwareFirmwareHashWeakKeys: oc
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
    .output(v.array(CryptoKeySchema)),
}
