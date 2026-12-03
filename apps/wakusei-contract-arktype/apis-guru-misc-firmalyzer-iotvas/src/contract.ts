import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
    .input(type({ firmware_hash: type('string').describe('SHA2 hash of device firmware') }))
    .output(type(DefaultAccountSchema).array()),
  getFirmwareFirmwareHashConfigIssues: oc
    .route({
      method: 'GET',
      path: '/firmware/{firmware_hash}/config-issues',
      tags: ['firmware'],
      summary: 'Get default OS configuration issues of a device firmware',
      successDescription: 'Successful Response',
    })
    .input(type({ firmware_hash: type('string').describe('SHA2 hash of device firmware') }))
    .output(type(ConfigIssueSchema).array()),
  getFirmwareFirmwareHashExpiredCerts: oc
    .route({
      method: 'GET',
      path: '/firmware/{firmware_hash}/expired-certs',
      tags: ['firmware'],
      summary: 'Get expired digital certificates embedded in a device firmware',
      successDescription: 'Successful Response',
    })
    .input(type({ firmware_hash: type('string').describe('SHA2 hash of device firmware') }))
    .output(type(ExpiredCertSchema).array()),
  getFirmwareFirmwareHashPrivateKeys: oc
    .route({
      method: 'GET',
      path: '/firmware/{firmware_hash}/private-keys',
      tags: ['firmware'],
      summary: 'Get private crypto keys embedded in a device firmware',
      successDescription: 'Successful Response',
    })
    .input(type({ firmware_hash: type('string').describe('SHA2 hash of device firmware') }))
    .output(type(CryptoKeySchema).array()),
  getFirmwareFirmwareHashRisk: oc
    .route({
      method: 'GET',
      path: '/firmware/{firmware_hash}/risk',
      tags: ['firmware'],
      summary: 'Get iot device firmware risk analysis',
      successDescription: 'Successful Response',
    })
    .input(type({ firmware_hash: type('string').describe('SHA2 hash of device firmware') }))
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
    .input(type({ firmware_hash: type('string').describe('SHA2 hash of device firmware') }))
    .output(type(WeakCertSchema).array()),
  getFirmwareFirmwareHashWeakKeys: oc
    .route({
      method: 'GET',
      path: '/firmware/{firmware_hash}/weak-keys',
      tags: ['firmware'],
      summary: 'Get weak crypto keys with short length',
      successDescription: 'Successful Response',
    })
    .input(type({ firmware_hash: type('string').describe('SHA2 hash of device firmware') }))
    .output(type(CryptoKeySchema).array()),
}
