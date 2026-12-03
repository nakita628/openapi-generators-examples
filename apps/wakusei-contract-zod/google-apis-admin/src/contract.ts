import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AliasSchema,
  AliasesSchema,
  AspSchema,
  AspsSchema,
  AuxiliaryMessageSchema,
  BatchChangeChromeOsDeviceStatusResponseSchema,
  BatchCreatePrintServersResponseSchema,
  BatchCreatePrintersResponseSchema,
  BatchDeletePrintServersResponseSchema,
  BatchDeletePrintersResponseSchema,
  BuildingAddressSchema,
  BuildingCoordinatesSchema,
  BuildingSchema,
  BuildingsSchema,
  CalendarResourceSchema,
  CalendarResourcesSchema,
  ChannelSchema,
  ChromeOsDeviceSchema,
  ChromeOsDevicesSchema,
  CreatePrintServerRequestSchema,
  CreatePrinterRequestSchema,
  CustomerPostalAddressSchema,
  CustomerSchema,
  DirectoryChromeosdevicesCommandSchema,
  DirectoryChromeosdevicesIssueCommandResponseSchema,
  DomainAliasSchema,
  DomainAliasesSchema,
  Domains2Schema,
  DomainsSchema,
  EmptySchema,
  FeatureSchema,
  FeaturesSchema,
  GroupSchema,
  GroupsSchema,
  ListPrintServersResponseSchema,
  ListPrinterModelsResponseSchema,
  ListPrintersResponseSchema,
  MemberSchema,
  MembersHasMemberSchema,
  MembersSchema,
  MobileDeviceSchema,
  MobileDevicesSchema,
  OrgUnitSchema,
  OrgUnitsSchema,
  OsUpdateStatusSchema,
  PrintServerSchema,
  PrinterSchema,
  PrivilegesSchema,
  RoleAssignmentSchema,
  RoleAssignmentsSchema,
  RoleSchema,
  RolesSchema,
  SchemaSchema,
  SchemasSchema,
  TokenSchema,
  TokensSchema,
  UserCustomPropertiesSchema,
  UserNameSchema,
  UserPhotoSchema,
  UserSchema,
  UsersSchema,
  VerificationCodesSchema,
} from './components'

export const contract = {
  getAdminDirectoryV1CustomerCustomerIdDevicesChromeos: oc
    .route({
      method: 'GET',
      path: '/admin/directory/v1/customer/{customerId}/devices/chromeos',
      tags: ['chromeosdevices'],
      description: 'Retrieves a paginated list of Chrome OS devices within an account.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        customerId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        includeChildOrgunits: z.stringbool().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        orderBy: z
          .enum([
            'annotatedLocation',
            'annotatedUser',
            'lastSync',
            'notes',
            'serialNumber',
            'status',
          ])
          .exactOptional(),
        orgUnitPath: z.string().exactOptional(),
        pageToken: z.string().exactOptional(),
        projection: z.enum(['BASIC', 'FULL']).exactOptional(),
        query: z.string().exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
      }),
    )
    .output(ChromeOsDevicesSchema),
  postAdminDirectoryV1CustomerCustomerIdDevicesChromeosMoveDevicesToOu: oc
    .route({
      method: 'POST',
      path: '/admin/directory/v1/customer/{customerId}/devices/chromeos/moveDevicesToOu',
      tags: ['chromeosdevices'],
      description:
        'Moves or inserts multiple Chrome OS devices to an organizational unit. You can move up to 50 devices at once.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        customerId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        orgUnitPath: z.string(),
        deviceIds: z
          .array(z.string())
          .meta({ description: 'Chrome OS devices to be moved to OU' })
          .exactOptional(),
      }),
    ),
  getAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceId: oc
    .route({
      method: 'GET',
      path: '/admin/directory/v1/customer/{customerId}/devices/chromeos/{deviceId}',
      tags: ['chromeosdevices'],
      description: "Retrieves a Chrome OS device's properties.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        customerId: z.string(),
        deviceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        projection: z.enum(['BASIC', 'FULL']).exactOptional(),
      }),
    )
    .output(ChromeOsDeviceSchema),
  putAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceId: oc
    .route({
      method: 'PUT',
      path: '/admin/directory/v1/customer/{customerId}/devices/chromeos/{deviceId}',
      tags: ['chromeosdevices'],
      description:
        "Updates a device's updatable properties, such as `annotatedUser`, `annotatedLocation`, `notes`, `orgUnitPath`, or `annotatedAssetId`.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        customerId: z.string(),
        deviceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        projection: z.enum(['BASIC', 'FULL']).exactOptional(),
        activeTimeRanges: z
          .array(
            z.object({
              activeTime: z
                .int32()
                .meta({ description: 'Duration of usage in milliseconds.' })
                .exactOptional(),
              date: z.iso.date().meta({ description: 'Date of usage' }).exactOptional(),
            }),
          )
          .meta({ description: 'A list of active time ranges (Read-only).' })
          .exactOptional(),
        annotatedAssetId: z
          .string()
          .meta({
            description:
              'The asset identifier as noted by an administrator or specified during enrollment.',
          })
          .exactOptional(),
        annotatedLocation: z
          .string()
          .meta({
            description:
              'The address or location of the device as noted by the administrator. Maximum length is `200` characters. Empty values are allowed.',
          })
          .exactOptional(),
        annotatedUser: z
          .string()
          .meta({
            description:
              'The user of the device as noted by the administrator. Maximum length is 100 characters. Empty values are allowed.',
          })
          .exactOptional(),
        autoUpdateExpiration: z
          .string()
          .meta({
            description:
              '(Read-only) The timestamp after which the device will stop receiving Chrome updates or support',
          })
          .exactOptional(),
        bootMode: z
          .string()
          .meta({
            description:
              "The boot mode for the device. The possible values are: * `Verified`: The device is running a valid version of the Chrome OS. * `Dev`: The devices's developer hardware switch is enabled. When booted, the device has a command line shell. For an example of a developer switch, see the [Chromebook developer information](https://www.chromium.org/chromium-os/developer-information-for-chrome-os-devices/samsung-series-5-chromebook#TOC-Developer-switch).",
          })
          .exactOptional(),
        cpuInfo: z
          .array(
            z
              .object({
                architecture: z
                  .string()
                  .meta({ description: 'The CPU architecture.' })
                  .exactOptional(),
                logicalCpus: z
                  .array(
                    z
                      .object({
                        cStates: z
                          .array(
                            z
                              .object({
                                displayName: z
                                  .string()
                                  .meta({ description: 'Name of the state.' })
                                  .exactOptional(),
                                sessionDuration: z
                                  .string()
                                  .meta({
                                    description: 'Time spent in the state since the last reboot.',
                                  })
                                  .exactOptional(),
                              })
                              .meta({
                                description:
                                  'Status of a single C-state. C-states are various modes the CPU can transition to in order to use more or less power.',
                              }),
                          )
                          .meta({
                            description:
                              'C-States indicate the power consumption state of the CPU. For more information look at documentation published by the CPU maker.',
                          })
                          .exactOptional(),
                        currentScalingFrequencyKhz: z
                          .int32()
                          .meta({ description: 'Current frequency the CPU is running at.' })
                          .exactOptional(),
                        idleDuration: z
                          .string()
                          .meta({ description: 'Idle time since last boot.' })
                          .exactOptional(),
                        maxScalingFrequencyKhz: z
                          .int32()
                          .meta({
                            description:
                              'Maximum frequency the CPU is allowed to run at, by policy.',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'Status of a single logical CPU.' }),
                  )
                  .meta({ description: 'Information for the Logical CPUs' })
                  .exactOptional(),
                maxClockSpeedKhz: z
                  .int32()
                  .meta({ description: 'The max CPU clock speed in kHz.' })
                  .exactOptional(),
                model: z.string().meta({ description: 'The CPU model name.' }).exactOptional(),
              })
              .meta({ description: 'CPU specs for a CPU.' }),
          )
          .meta({ description: 'Information regarding CPU specs in the device.' })
          .exactOptional(),
        cpuStatusReports: z
          .array(
            z.object({
              cpuTemperatureInfo: z
                .array(
                  z.object({
                    label: z.string().meta({ description: 'CPU label' }).exactOptional(),
                    temperature: z
                      .int32()
                      .meta({ description: 'Temperature in Celsius degrees.' })
                      .exactOptional(),
                  }),
                )
                .meta({ description: 'A list of CPU temperature samples.' })
                .exactOptional(),
              cpuUtilizationPercentageInfo: z.array(z.int32()).exactOptional(),
              reportTime: z.iso
                .datetime({ offset: true })
                .meta({ description: 'Date and time the report was received.' })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Reports of CPU utilization and temperature (Read-only)' })
          .exactOptional(),
        deprovisionReason: z
          .enum([
            'DEPROVISION_REASON_UNSPECIFIED',
            'DEPROVISION_REASON_SAME_MODEL_REPLACEMENT',
            'DEPROVISION_REASON_UPGRADE',
            'DEPROVISION_REASON_DOMAIN_MOVE',
            'DEPROVISION_REASON_SERVICE_EXPIRATION',
            'DEPROVISION_REASON_OTHER',
            'DEPROVISION_REASON_DIFFERENT_MODEL_REPLACEMENT',
            'DEPROVISION_REASON_RETIRING_DEVICE',
            'DEPROVISION_REASON_UPGRADE_TRANSFER',
            'DEPROVISION_REASON_NOT_REQUIRED',
            'DEPROVISION_REASON_REPAIR_CENTER',
          ])
          .meta({ description: '(Read-only) Deprovision reason.' })
          .exactOptional(),
        deviceFiles: z
          .array(
            z.object({
              createTime: z.iso
                .datetime({ offset: true })
                .meta({ description: 'Date and time the file was created' })
                .exactOptional(),
              downloadUrl: z.string().meta({ description: 'File download URL' }).exactOptional(),
              name: z.string().meta({ description: 'File name' }).exactOptional(),
              type: z.string().meta({ description: 'File type' }).exactOptional(),
            }),
          )
          .meta({ description: 'A list of device files to download (Read-only)' })
          .exactOptional(),
        deviceLicenseType: z
          .enum([
            'deviceLicenseTypeUnspecified',
            'enterprise',
            'enterpriseUpgrade',
            'educationUpgrade',
            'education',
            'kioskUpgrade',
          ])
          .meta({ description: 'Output only. Device license type.', readOnly: true })
          .exactOptional(),
        diskVolumeReports: z
          .array(
            z.object({
              volumeInfo: z
                .array(
                  z.object({
                    storageFree: z
                      .string()
                      .meta({ description: 'Free disk space [in bytes]' })
                      .exactOptional(),
                    storageTotal: z
                      .string()
                      .meta({ description: 'Total disk space [in bytes]' })
                      .exactOptional(),
                    volumeId: z.string().meta({ description: 'Volume id' }).exactOptional(),
                  }),
                )
                .meta({ description: 'Disk volumes' })
                .exactOptional(),
            }),
          )
          .meta({
            description: 'Reports of disk space and other info about mounted/connected volumes.',
          })
          .exactOptional(),
        dockMacAddress: z
          .string()
          .meta({
            description:
              '(Read-only) Built-in MAC address for the docking station that the device connected to. Factory sets Media access control address (MAC address) assigned for use by a dock. It is reserved specifically for MAC pass through device policy. The format is twelve (12) hexadecimal digits without any delimiter (uppercase letters). This is only relevant for some devices.',
          })
          .exactOptional(),
        etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
        ethernetMacAddress: z
          .string()
          .meta({ description: "The device's MAC address on the ethernet network interface." })
          .exactOptional(),
        ethernetMacAddress0: z
          .string()
          .meta({
            description:
              '(Read-only) MAC address used by the Chromebook’s internal ethernet port, and for onboard network (ethernet) interface. The format is twelve (12) hexadecimal digits without any delimiter (uppercase letters). This is only relevant for some devices.',
          })
          .exactOptional(),
        firmwareVersion: z
          .string()
          .meta({ description: "The Chrome device's firmware version." })
          .exactOptional(),
        firstEnrollmentTime: z
          .string()
          .meta({ description: 'Date and time for the first time the device was enrolled.' })
          .exactOptional(),
        kind: z
          .string()
          .default('admin#directory#chromeosdevice')
          .meta({
            description:
              'The type of resource. For the Chromeosdevices resource, the value is `admin#directory#chromeosdevice`.',
          })
          .exactOptional(),
        lastDeprovisionTimestamp: z
          .string()
          .meta({
            description: '(Read-only) Date and time for the last deprovision of the device.',
          })
          .exactOptional(),
        lastEnrollmentTime: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Date and time the device was last enrolled (Read-only)' })
          .exactOptional(),
        lastKnownNetwork: z
          .array(
            z
              .object({
                ipAddress: z.string().meta({ description: 'The IP address.' }).exactOptional(),
                wanIpAddress: z
                  .string()
                  .meta({ description: 'The WAN IP address.' })
                  .exactOptional(),
              })
              .meta({ description: 'Information for an ip address.' }),
          )
          .meta({ description: 'Contains last known network (Read-only)' })
          .exactOptional(),
        lastSync: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Date and time the device was last synchronized with the policy settings in the G Suite administrator control panel (Read-only)',
          })
          .exactOptional(),
        macAddress: z
          .string()
          .meta({
            description:
              "The device's wireless MAC address. If the device does not have this information, it is not included in the response.",
          })
          .exactOptional(),
        manufactureDate: z
          .string()
          .meta({
            description: '(Read-only) The date the device was manufactured in yyyy-mm-dd format.',
          })
          .exactOptional(),
        meid: z
          .string()
          .meta({
            description:
              "The Mobile Equipment Identifier (MEID) or the International Mobile Equipment Identity (IMEI) for the 3G mobile card in a mobile device. A MEID/IMEI is typically used when adding a device to a wireless carrier's post-pay service plan. If the device does not have this information, this property is not included in the response. For more information on how to export a MEID/IMEI list, see the [Developer's Guide](/admin-sdk/directory/v1/guides/manage-chrome-devices.html#export_meid).",
          })
          .exactOptional(),
        model: z
          .string()
          .meta({
            description:
              "The device's model information. If the device does not have this information, this property is not included in the response.",
          })
          .exactOptional(),
        notes: z
          .string()
          .meta({
            description:
              "Notes about this device added by the administrator. This property can be [searched](https://support.google.com/chrome/a/answer/1698333) with the [list](/admin-sdk/directory/v1/reference/chromeosdevices/list) method's `query` parameter. Maximum length is 500 characters. Empty values are allowed.",
          })
          .exactOptional(),
        orderNumber: z
          .string()
          .meta({
            description:
              "The device's order number. Only devices directly purchased from Google have an order number.",
          })
          .exactOptional(),
        orgUnitId: z
          .string()
          .meta({
            description:
              'The unique ID of the organizational unit. orgUnitPath is the human readable version of orgUnitId. While orgUnitPath may change by renaming an organizational unit within the path, orgUnitId is unchangeable for one organizational unit. This property can be [updated](/admin-sdk/directory/v1/guides/manage-chrome-devices#move_chrome_devices_to_ou) using the API. For more information about how to create an organizational structure for your device, see the [administration help center](https://support.google.com/a/answer/182433).',
          })
          .exactOptional(),
        orgUnitPath: z
          .string()
          .meta({
            description:
              "The full parent path with the organizational unit's name associated with the device. Path names are case insensitive. If the parent organizational unit is the top-level organization, it is represented as a forward slash, `/`. This property can be [updated](/admin-sdk/directory/v1/guides/manage-chrome-devices#move_chrome_devices_to_ou) using the API. For more information about how to create an organizational structure for your device, see the [administration help center](https://support.google.com/a/answer/182433).",
          })
          .exactOptional(),
        osUpdateStatus: OsUpdateStatusSchema.exactOptional(),
        osVersion: z
          .string()
          .meta({ description: "The Chrome device's operating system version." })
          .exactOptional(),
        platformVersion: z
          .string()
          .meta({ description: "The Chrome device's platform version." })
          .exactOptional(),
        recentUsers: z
          .array(
            z
              .object({
                email: z
                  .string()
                  .meta({
                    description:
                      "The user's email address. This is only present if the user type is `USER_TYPE_MANAGED`.",
                  })
                  .exactOptional(),
                type: z.string().meta({ description: 'The type of the user.' }).exactOptional(),
              })
              .meta({
                description:
                  'A list of recent device users, in descending order, by last login time.',
              }),
          )
          .meta({
            description: 'A list of recent device users, in descending order, by last login time.',
          })
          .exactOptional(),
        screenshotFiles: z
          .array(
            z.object({
              createTime: z.iso
                .datetime({ offset: true })
                .meta({ description: 'Date and time the file was created' })
                .exactOptional(),
              downloadUrl: z.string().meta({ description: 'File download URL' }).exactOptional(),
              name: z.string().meta({ description: 'File name' }).exactOptional(),
              type: z.string().meta({ description: 'File type' }).exactOptional(),
            }),
          )
          .meta({
            description:
              'A list of screenshot files to download. Type is always "SCREENSHOT_FILE". (Read-only)',
          })
          .exactOptional(),
        serialNumber: z
          .string()
          .meta({
            description:
              "The Chrome device serial number entered when the device was enabled. This value is the same as the Admin console's *Serial Number* in the *Chrome OS Devices* tab.",
          })
          .exactOptional(),
        status: z.string().meta({ description: 'The status of the device.' }).exactOptional(),
        supportEndDate: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Final date the device will be supported (Read-only)' })
          .exactOptional(),
        systemRamFreeReports: z
          .array(
            z.object({
              reportTime: z.iso
                .datetime({ offset: true })
                .meta({ description: 'Date and time the report was received.' })
                .exactOptional(),
              systemRamFreeInfo: z.array(z.string()).exactOptional(),
            }),
          )
          .meta({ description: 'Reports of amounts of available RAM memory (Read-only)' })
          .exactOptional(),
        systemRamTotal: z
          .string()
          .meta({ description: 'Total RAM on the device [in bytes] (Read-only)' })
          .exactOptional(),
        tpmVersionInfo: z
          .object({
            family: z
              .string()
              .meta({
                description:
                  'TPM family. We use the TPM 2.0 style encoding, e.g.: TPM 1.2: "1.2" -> 312e3200 TPM 2.0: "2.0" -> 322e3000',
              })
              .exactOptional(),
            firmwareVersion: z
              .string()
              .meta({ description: 'TPM firmware version.' })
              .exactOptional(),
            manufacturer: z
              .string()
              .meta({ description: 'TPM manufacturer code.' })
              .exactOptional(),
            specLevel: z
              .string()
              .meta({
                description:
                  'TPM specification level. See Library Specification for TPM 2.0 and Main Specification for TPM 1.2.',
              })
              .exactOptional(),
            tpmModel: z.string().meta({ description: 'TPM model number.' }).exactOptional(),
            vendorSpecific: z
              .string()
              .meta({ description: 'Vendor-specific information such as Vendor ID.' })
              .exactOptional(),
          })
          .meta({ description: 'Trusted Platform Module (TPM) (Read-only)' })
          .exactOptional(),
        willAutoRenew: z
          .boolean()
          .meta({
            description:
              'Determines if the device will auto renew its support after the support end date. This is a read-only property.',
          })
          .exactOptional(),
      }),
    )
    .output(ChromeOsDeviceSchema),
  patchAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceId: oc
    .route({
      method: 'PATCH',
      path: '/admin/directory/v1/customer/{customerId}/devices/chromeos/{deviceId}',
      tags: ['chromeosdevices'],
      description:
        "Updates a device's updatable properties, such as `annotatedUser`, `annotatedLocation`, `notes`, `orgUnitPath`, or `annotatedAssetId`. This method supports [patch semantics](/admin-sdk/directory/v1/guides/performance#patch).",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        customerId: z.string(),
        deviceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        projection: z.enum(['BASIC', 'FULL']).exactOptional(),
        activeTimeRanges: z
          .array(
            z.object({
              activeTime: z
                .int32()
                .meta({ description: 'Duration of usage in milliseconds.' })
                .exactOptional(),
              date: z.iso.date().meta({ description: 'Date of usage' }).exactOptional(),
            }),
          )
          .meta({ description: 'A list of active time ranges (Read-only).' })
          .exactOptional(),
        annotatedAssetId: z
          .string()
          .meta({
            description:
              'The asset identifier as noted by an administrator or specified during enrollment.',
          })
          .exactOptional(),
        annotatedLocation: z
          .string()
          .meta({
            description:
              'The address or location of the device as noted by the administrator. Maximum length is `200` characters. Empty values are allowed.',
          })
          .exactOptional(),
        annotatedUser: z
          .string()
          .meta({
            description:
              'The user of the device as noted by the administrator. Maximum length is 100 characters. Empty values are allowed.',
          })
          .exactOptional(),
        autoUpdateExpiration: z
          .string()
          .meta({
            description:
              '(Read-only) The timestamp after which the device will stop receiving Chrome updates or support',
          })
          .exactOptional(),
        bootMode: z
          .string()
          .meta({
            description:
              "The boot mode for the device. The possible values are: * `Verified`: The device is running a valid version of the Chrome OS. * `Dev`: The devices's developer hardware switch is enabled. When booted, the device has a command line shell. For an example of a developer switch, see the [Chromebook developer information](https://www.chromium.org/chromium-os/developer-information-for-chrome-os-devices/samsung-series-5-chromebook#TOC-Developer-switch).",
          })
          .exactOptional(),
        cpuInfo: z
          .array(
            z
              .object({
                architecture: z
                  .string()
                  .meta({ description: 'The CPU architecture.' })
                  .exactOptional(),
                logicalCpus: z
                  .array(
                    z
                      .object({
                        cStates: z
                          .array(
                            z
                              .object({
                                displayName: z
                                  .string()
                                  .meta({ description: 'Name of the state.' })
                                  .exactOptional(),
                                sessionDuration: z
                                  .string()
                                  .meta({
                                    description: 'Time spent in the state since the last reboot.',
                                  })
                                  .exactOptional(),
                              })
                              .meta({
                                description:
                                  'Status of a single C-state. C-states are various modes the CPU can transition to in order to use more or less power.',
                              }),
                          )
                          .meta({
                            description:
                              'C-States indicate the power consumption state of the CPU. For more information look at documentation published by the CPU maker.',
                          })
                          .exactOptional(),
                        currentScalingFrequencyKhz: z
                          .int32()
                          .meta({ description: 'Current frequency the CPU is running at.' })
                          .exactOptional(),
                        idleDuration: z
                          .string()
                          .meta({ description: 'Idle time since last boot.' })
                          .exactOptional(),
                        maxScalingFrequencyKhz: z
                          .int32()
                          .meta({
                            description:
                              'Maximum frequency the CPU is allowed to run at, by policy.',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'Status of a single logical CPU.' }),
                  )
                  .meta({ description: 'Information for the Logical CPUs' })
                  .exactOptional(),
                maxClockSpeedKhz: z
                  .int32()
                  .meta({ description: 'The max CPU clock speed in kHz.' })
                  .exactOptional(),
                model: z.string().meta({ description: 'The CPU model name.' }).exactOptional(),
              })
              .meta({ description: 'CPU specs for a CPU.' }),
          )
          .meta({ description: 'Information regarding CPU specs in the device.' })
          .exactOptional(),
        cpuStatusReports: z
          .array(
            z.object({
              cpuTemperatureInfo: z
                .array(
                  z.object({
                    label: z.string().meta({ description: 'CPU label' }).exactOptional(),
                    temperature: z
                      .int32()
                      .meta({ description: 'Temperature in Celsius degrees.' })
                      .exactOptional(),
                  }),
                )
                .meta({ description: 'A list of CPU temperature samples.' })
                .exactOptional(),
              cpuUtilizationPercentageInfo: z.array(z.int32()).exactOptional(),
              reportTime: z.iso
                .datetime({ offset: true })
                .meta({ description: 'Date and time the report was received.' })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Reports of CPU utilization and temperature (Read-only)' })
          .exactOptional(),
        deprovisionReason: z
          .enum([
            'DEPROVISION_REASON_UNSPECIFIED',
            'DEPROVISION_REASON_SAME_MODEL_REPLACEMENT',
            'DEPROVISION_REASON_UPGRADE',
            'DEPROVISION_REASON_DOMAIN_MOVE',
            'DEPROVISION_REASON_SERVICE_EXPIRATION',
            'DEPROVISION_REASON_OTHER',
            'DEPROVISION_REASON_DIFFERENT_MODEL_REPLACEMENT',
            'DEPROVISION_REASON_RETIRING_DEVICE',
            'DEPROVISION_REASON_UPGRADE_TRANSFER',
            'DEPROVISION_REASON_NOT_REQUIRED',
            'DEPROVISION_REASON_REPAIR_CENTER',
          ])
          .meta({ description: '(Read-only) Deprovision reason.' })
          .exactOptional(),
        deviceFiles: z
          .array(
            z.object({
              createTime: z.iso
                .datetime({ offset: true })
                .meta({ description: 'Date and time the file was created' })
                .exactOptional(),
              downloadUrl: z.string().meta({ description: 'File download URL' }).exactOptional(),
              name: z.string().meta({ description: 'File name' }).exactOptional(),
              type: z.string().meta({ description: 'File type' }).exactOptional(),
            }),
          )
          .meta({ description: 'A list of device files to download (Read-only)' })
          .exactOptional(),
        deviceLicenseType: z
          .enum([
            'deviceLicenseTypeUnspecified',
            'enterprise',
            'enterpriseUpgrade',
            'educationUpgrade',
            'education',
            'kioskUpgrade',
          ])
          .meta({ description: 'Output only. Device license type.', readOnly: true })
          .exactOptional(),
        diskVolumeReports: z
          .array(
            z.object({
              volumeInfo: z
                .array(
                  z.object({
                    storageFree: z
                      .string()
                      .meta({ description: 'Free disk space [in bytes]' })
                      .exactOptional(),
                    storageTotal: z
                      .string()
                      .meta({ description: 'Total disk space [in bytes]' })
                      .exactOptional(),
                    volumeId: z.string().meta({ description: 'Volume id' }).exactOptional(),
                  }),
                )
                .meta({ description: 'Disk volumes' })
                .exactOptional(),
            }),
          )
          .meta({
            description: 'Reports of disk space and other info about mounted/connected volumes.',
          })
          .exactOptional(),
        dockMacAddress: z
          .string()
          .meta({
            description:
              '(Read-only) Built-in MAC address for the docking station that the device connected to. Factory sets Media access control address (MAC address) assigned for use by a dock. It is reserved specifically for MAC pass through device policy. The format is twelve (12) hexadecimal digits without any delimiter (uppercase letters). This is only relevant for some devices.',
          })
          .exactOptional(),
        etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
        ethernetMacAddress: z
          .string()
          .meta({ description: "The device's MAC address on the ethernet network interface." })
          .exactOptional(),
        ethernetMacAddress0: z
          .string()
          .meta({
            description:
              '(Read-only) MAC address used by the Chromebook’s internal ethernet port, and for onboard network (ethernet) interface. The format is twelve (12) hexadecimal digits without any delimiter (uppercase letters). This is only relevant for some devices.',
          })
          .exactOptional(),
        firmwareVersion: z
          .string()
          .meta({ description: "The Chrome device's firmware version." })
          .exactOptional(),
        firstEnrollmentTime: z
          .string()
          .meta({ description: 'Date and time for the first time the device was enrolled.' })
          .exactOptional(),
        kind: z
          .string()
          .default('admin#directory#chromeosdevice')
          .meta({
            description:
              'The type of resource. For the Chromeosdevices resource, the value is `admin#directory#chromeosdevice`.',
          })
          .exactOptional(),
        lastDeprovisionTimestamp: z
          .string()
          .meta({
            description: '(Read-only) Date and time for the last deprovision of the device.',
          })
          .exactOptional(),
        lastEnrollmentTime: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Date and time the device was last enrolled (Read-only)' })
          .exactOptional(),
        lastKnownNetwork: z
          .array(
            z
              .object({
                ipAddress: z.string().meta({ description: 'The IP address.' }).exactOptional(),
                wanIpAddress: z
                  .string()
                  .meta({ description: 'The WAN IP address.' })
                  .exactOptional(),
              })
              .meta({ description: 'Information for an ip address.' }),
          )
          .meta({ description: 'Contains last known network (Read-only)' })
          .exactOptional(),
        lastSync: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Date and time the device was last synchronized with the policy settings in the G Suite administrator control panel (Read-only)',
          })
          .exactOptional(),
        macAddress: z
          .string()
          .meta({
            description:
              "The device's wireless MAC address. If the device does not have this information, it is not included in the response.",
          })
          .exactOptional(),
        manufactureDate: z
          .string()
          .meta({
            description: '(Read-only) The date the device was manufactured in yyyy-mm-dd format.',
          })
          .exactOptional(),
        meid: z
          .string()
          .meta({
            description:
              "The Mobile Equipment Identifier (MEID) or the International Mobile Equipment Identity (IMEI) for the 3G mobile card in a mobile device. A MEID/IMEI is typically used when adding a device to a wireless carrier's post-pay service plan. If the device does not have this information, this property is not included in the response. For more information on how to export a MEID/IMEI list, see the [Developer's Guide](/admin-sdk/directory/v1/guides/manage-chrome-devices.html#export_meid).",
          })
          .exactOptional(),
        model: z
          .string()
          .meta({
            description:
              "The device's model information. If the device does not have this information, this property is not included in the response.",
          })
          .exactOptional(),
        notes: z
          .string()
          .meta({
            description:
              "Notes about this device added by the administrator. This property can be [searched](https://support.google.com/chrome/a/answer/1698333) with the [list](/admin-sdk/directory/v1/reference/chromeosdevices/list) method's `query` parameter. Maximum length is 500 characters. Empty values are allowed.",
          })
          .exactOptional(),
        orderNumber: z
          .string()
          .meta({
            description:
              "The device's order number. Only devices directly purchased from Google have an order number.",
          })
          .exactOptional(),
        orgUnitId: z
          .string()
          .meta({
            description:
              'The unique ID of the organizational unit. orgUnitPath is the human readable version of orgUnitId. While orgUnitPath may change by renaming an organizational unit within the path, orgUnitId is unchangeable for one organizational unit. This property can be [updated](/admin-sdk/directory/v1/guides/manage-chrome-devices#move_chrome_devices_to_ou) using the API. For more information about how to create an organizational structure for your device, see the [administration help center](https://support.google.com/a/answer/182433).',
          })
          .exactOptional(),
        orgUnitPath: z
          .string()
          .meta({
            description:
              "The full parent path with the organizational unit's name associated with the device. Path names are case insensitive. If the parent organizational unit is the top-level organization, it is represented as a forward slash, `/`. This property can be [updated](/admin-sdk/directory/v1/guides/manage-chrome-devices#move_chrome_devices_to_ou) using the API. For more information about how to create an organizational structure for your device, see the [administration help center](https://support.google.com/a/answer/182433).",
          })
          .exactOptional(),
        osUpdateStatus: OsUpdateStatusSchema.exactOptional(),
        osVersion: z
          .string()
          .meta({ description: "The Chrome device's operating system version." })
          .exactOptional(),
        platformVersion: z
          .string()
          .meta({ description: "The Chrome device's platform version." })
          .exactOptional(),
        recentUsers: z
          .array(
            z
              .object({
                email: z
                  .string()
                  .meta({
                    description:
                      "The user's email address. This is only present if the user type is `USER_TYPE_MANAGED`.",
                  })
                  .exactOptional(),
                type: z.string().meta({ description: 'The type of the user.' }).exactOptional(),
              })
              .meta({
                description:
                  'A list of recent device users, in descending order, by last login time.',
              }),
          )
          .meta({
            description: 'A list of recent device users, in descending order, by last login time.',
          })
          .exactOptional(),
        screenshotFiles: z
          .array(
            z.object({
              createTime: z.iso
                .datetime({ offset: true })
                .meta({ description: 'Date and time the file was created' })
                .exactOptional(),
              downloadUrl: z.string().meta({ description: 'File download URL' }).exactOptional(),
              name: z.string().meta({ description: 'File name' }).exactOptional(),
              type: z.string().meta({ description: 'File type' }).exactOptional(),
            }),
          )
          .meta({
            description:
              'A list of screenshot files to download. Type is always "SCREENSHOT_FILE". (Read-only)',
          })
          .exactOptional(),
        serialNumber: z
          .string()
          .meta({
            description:
              "The Chrome device serial number entered when the device was enabled. This value is the same as the Admin console's *Serial Number* in the *Chrome OS Devices* tab.",
          })
          .exactOptional(),
        status: z.string().meta({ description: 'The status of the device.' }).exactOptional(),
        supportEndDate: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Final date the device will be supported (Read-only)' })
          .exactOptional(),
        systemRamFreeReports: z
          .array(
            z.object({
              reportTime: z.iso
                .datetime({ offset: true })
                .meta({ description: 'Date and time the report was received.' })
                .exactOptional(),
              systemRamFreeInfo: z.array(z.string()).exactOptional(),
            }),
          )
          .meta({ description: 'Reports of amounts of available RAM memory (Read-only)' })
          .exactOptional(),
        systemRamTotal: z
          .string()
          .meta({ description: 'Total RAM on the device [in bytes] (Read-only)' })
          .exactOptional(),
        tpmVersionInfo: z
          .object({
            family: z
              .string()
              .meta({
                description:
                  'TPM family. We use the TPM 2.0 style encoding, e.g.: TPM 1.2: "1.2" -> 312e3200 TPM 2.0: "2.0" -> 322e3000',
              })
              .exactOptional(),
            firmwareVersion: z
              .string()
              .meta({ description: 'TPM firmware version.' })
              .exactOptional(),
            manufacturer: z
              .string()
              .meta({ description: 'TPM manufacturer code.' })
              .exactOptional(),
            specLevel: z
              .string()
              .meta({
                description:
                  'TPM specification level. See Library Specification for TPM 2.0 and Main Specification for TPM 1.2.',
              })
              .exactOptional(),
            tpmModel: z.string().meta({ description: 'TPM model number.' }).exactOptional(),
            vendorSpecific: z
              .string()
              .meta({ description: 'Vendor-specific information such as Vendor ID.' })
              .exactOptional(),
          })
          .meta({ description: 'Trusted Platform Module (TPM) (Read-only)' })
          .exactOptional(),
        willAutoRenew: z
          .boolean()
          .meta({
            description:
              'Determines if the device will auto renew its support after the support end date. This is a read-only property.',
          })
          .exactOptional(),
      }),
    )
    .output(ChromeOsDeviceSchema),
  getAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdCommandsCommandId: oc
    .route({
      method: 'GET',
      path: '/admin/directory/v1/customer/{customerId}/devices/chromeos/{deviceId}/commands/{commandId}',
      tags: ['customer'],
      description: 'Gets command data a specific command issued to the device.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        customerId: z.string(),
        deviceId: z.string(),
        commandId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(DirectoryChromeosdevicesCommandSchema),
  postAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdIssueCommand: oc
    .route({
      method: 'POST',
      path: '/admin/directory/v1/customer/{customerId}/devices/chromeos/{deviceId}:issueCommand',
      tags: ['customer'],
      description: 'Issues a command for the device to execute.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        customerId: z.string(),
        deviceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        commandType: z
          .enum([
            'COMMAND_TYPE_UNSPECIFIED',
            'REBOOT',
            'TAKE_A_SCREENSHOT',
            'SET_VOLUME',
            'WIPE_USERS',
            'REMOTE_POWERWASH',
            'DEVICE_START_CRD_SESSION',
            'CAPTURE_LOGS',
            'FETCH_SUPPORT_PACKET',
          ])
          .meta({ description: 'The type of command.' })
          .exactOptional(),
        payload: z
          .string()
          .meta({
            description:
              'The payload for the command, provide it only if command supports it. The following commands support adding payload: * `SET_VOLUME`: Payload is a stringified JSON object in the form: { "volume": 50 }. The volume has to be an integer in the range [0,100]. * `DEVICE_START_CRD_SESSION`: Payload is optionally a stringified JSON object in the form: { "ackedUserPresence": true }. `ackedUserPresence` is a boolean. By default, `ackedUserPresence` is set to `false`. To start a Chrome Remote Desktop session for an active device, set `ackedUserPresence` to `true`. * `REBOOT`: Payload is a stringified JSON object in the form: { "user_session_delay_seconds": 300 }. The delay has to be in the range [0, 300]. * `FETCH_SUPPORT_PACKET`: Payload is optionally a stringified JSON object in the form: {"supportPacketDetails":{ "issueCaseId": optional_support_case_id_string, "issueDescription": optional_issue_description_string, "requestedDataCollectors": []}} The list of available `data_collector_enums` are as following: Chrome System Information (1), Crash IDs (2), Memory Details (3), UI Hierarchy (4), Additional ChromeOS Platform Logs (5), Device Event (6), Intel WiFi NICs Debug Dump (7), Touch Events (8), Lacros (9), Lacros System Information (10), ChromeOS Flex Logs (11), DBus Details (12), ChromeOS Network Routes (13), ChromeOS Shill (Connection Manager) Logs (14), Policies (15), ChromeOS System State and Logs (16), ChromeOS System Logs (17), ChromeOS Chrome User Logs (18), ChromeOS Bluetooth (19), ChromeOS Connected Input Devices (20), ChromeOS Traffic Counters (21), ChromeOS Virtual Keyboard (22), ChromeOS Network Health (23). See more details in [help article](https://support.google.com/chrome/a?p=remote-log).',
          })
          .exactOptional(),
      }),
    )
    .output(DirectoryChromeosdevicesIssueCommandResponseSchema),
  postAdminDirectoryV1CustomerCustomerIdDevicesChromeosResourceIdAction: oc
    .route({
      method: 'POST',
      path: '/admin/directory/v1/customer/{customerId}/devices/chromeos/{resourceId}/action',
      tags: ['chromeosdevices'],
      description:
        'Use [BatchChangeChromeOsDeviceStatus](/admin-sdk/directory/reference/rest/v1/customer.devices.chromeos/batchChangeStatus) instead. Takes an action that affects a Chrome OS Device. This includes deprovisioning, disabling, and re-enabling devices. *Warning:* * Deprovisioning a device will stop device policy syncing and remove device-level printers. After a device is deprovisioned, it must be wiped before it can be re-enrolled. * Lost or stolen devices should use the disable action. * Re-enabling a disabled device will consume a device license. If you do not have sufficient licenses available when completing the re-enable action, you will receive an error. For more information about deprovisioning and disabling devices, visit the [help center](https://support.google.com/chrome/a/answer/3523633).',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        customerId: z.string(),
        resourceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        action: z
          .string()
          .meta({ description: 'Action to be taken on the Chrome OS device.' })
          .exactOptional(),
        deprovisionReason: z
          .string()
          .meta({
            description:
              'Only used when the action is `deprovision`. With the `deprovision` action, this field is required. *Note*: The deprovision reason is audited because it might have implications on licenses for perpetual subscription customers.',
          })
          .exactOptional(),
      }),
    ),
  postAdminDirectoryV1CustomerCustomerIdDevicesChromeosBatchChangeStatus: oc
    .route({
      method: 'POST',
      path: '/admin/directory/v1/customer/{customerId}/devices/chromeos:batchChangeStatus',
      tags: ['customer'],
      description:
        'Changes the status of a batch of ChromeOS devices. For more information about changing a ChromeOS device state [Repair, repurpose, or retire ChromeOS devices](https://support.google.com/chrome/a/answer/3523633).',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        customerId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        changeChromeOsDeviceStatusAction: z
          .enum([
            'CHANGE_CHROME_OS_DEVICE_STATUS_ACTION_UNSPECIFIED',
            'CHANGE_CHROME_OS_DEVICE_STATUS_ACTION_DEPROVISION',
            'CHANGE_CHROME_OS_DEVICE_STATUS_ACTION_DISABLE',
            'CHANGE_CHROME_OS_DEVICE_STATUS_ACTION_REENABLE',
          ])
          .meta({
            description:
              'Required. The action to take on the ChromeOS device in order to change its status.',
          })
          .exactOptional(),
        deprovisionReason: z
          .enum([
            'DEPROVISION_REASON_UNSPECIFIED',
            'DEPROVISION_REASON_SAME_MODEL_REPLACEMENT',
            'DEPROVISION_REASON_UPGRADE',
            'DEPROVISION_REASON_DOMAIN_MOVE',
            'DEPROVISION_REASON_SERVICE_EXPIRATION',
            'DEPROVISION_REASON_OTHER',
            'DEPROVISION_REASON_DIFFERENT_MODEL_REPLACEMENT',
            'DEPROVISION_REASON_RETIRING_DEVICE',
            'DEPROVISION_REASON_UPGRADE_TRANSFER',
            'DEPROVISION_REASON_NOT_REQUIRED',
            'DEPROVISION_REASON_REPAIR_CENTER',
          ])
          .meta({
            description:
              "Optional. The reason behind a device deprovision. Must be provided if 'changeChromeOsDeviceStatusAction' is set to 'CHANGE_CHROME_OS_DEVICE_STATUS_ACTION_DEPROVISION'. Otherwise, omit this field.",
          })
          .exactOptional(),
        deviceIds: z
          .array(z.string())
          .meta({
            description: 'Required. List of the IDs of the ChromeOS devices to change. Maximum 50.',
          })
          .exactOptional(),
      }),
    )
    .output(BatchChangeChromeOsDeviceStatusResponseSchema),
  getAdminDirectoryV1CustomerCustomerIdDevicesMobile: oc
    .route({
      method: 'GET',
      path: '/admin/directory/v1/customer/{customerId}/devices/mobile',
      tags: ['mobiledevices'],
      description:
        'Retrieves a paginated list of all user-owned mobile devices for an account. To retrieve a list that includes company-owned devices, use the Cloud Identity [Devices API](https://cloud.google.com/identity/docs/concepts/overview-devices) instead. This method times out after 60 minutes. For more information, see [Troubleshoot error codes](https://developers.google.com/admin-sdk/directory/v1/guides/troubleshoot-error-codes).',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        customerId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        orderBy: z
          .enum(['deviceId', 'email', 'lastSync', 'model', 'name', 'os', 'status', 'type'])
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        projection: z.enum(['BASIC', 'FULL']).exactOptional(),
        query: z.string().exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
      }),
    )
    .output(MobileDevicesSchema),
  getAdminDirectoryV1CustomerCustomerIdDevicesMobileResourceId: oc
    .route({
      method: 'GET',
      path: '/admin/directory/v1/customer/{customerId}/devices/mobile/{resourceId}',
      tags: ['mobiledevices'],
      description: "Retrieves a mobile device's properties.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        customerId: z.string(),
        resourceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        projection: z.enum(['BASIC', 'FULL']).exactOptional(),
      }),
    )
    .output(MobileDeviceSchema),
  deleteAdminDirectoryV1CustomerCustomerIdDevicesMobileResourceId: oc
    .route({
      method: 'DELETE',
      path: '/admin/directory/v1/customer/{customerId}/devices/mobile/{resourceId}',
      tags: ['mobiledevices'],
      description: 'Removes a mobile device.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        customerId: z.string(),
        resourceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
  postAdminDirectoryV1CustomerCustomerIdDevicesMobileResourceIdAction: oc
    .route({
      method: 'POST',
      path: '/admin/directory/v1/customer/{customerId}/devices/mobile/{resourceId}/action',
      tags: ['mobiledevices'],
      description:
        'Takes an action that affects a mobile device. For example, remotely wiping a device.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        customerId: z.string(),
        resourceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        action: z
          .string()
          .meta({ description: 'The action to be performed on the device.' })
          .exactOptional(),
      }),
    ),
  getAdminDirectoryV1CustomerCustomerIdOrgunits: oc
    .route({
      method: 'GET',
      path: '/admin/directory/v1/customer/{customerId}/orgunits',
      tags: ['orgunits'],
      description: 'Retrieves a list of all organizational units for an account.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        customerId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        orgUnitPath: z.string().exactOptional(),
        type: z.enum(['all', 'children', 'allIncludingParent']).exactOptional(),
      }),
    )
    .output(OrgUnitsSchema),
  postAdminDirectoryV1CustomerCustomerIdOrgunits: oc
    .route({
      method: 'POST',
      path: '/admin/directory/v1/customer/{customerId}/orgunits',
      tags: ['orgunits'],
      description: 'Adds an organizational unit.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        customerId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        blockInheritance: z
          .boolean()
          .meta({
            description:
              'Determines if a sub-organizational unit can inherit the settings of the parent organization. The default value is `false`, meaning a sub-organizational unit inherits the settings of the nearest parent organizational unit. This field is deprecated. Setting it to `true` is no longer supported and can have _unintended consequences_. For more information about inheritance and users in an organization structure, see the [administration help center](https://support.google.com/a/answer/4352075).',
            deprecated: true,
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'Description of the organizational unit.' })
          .exactOptional(),
        etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
        kind: z
          .string()
          .default('admin#directory#orgUnit')
          .meta({
            description:
              'The type of the API resource. For Orgunits resources, the value is `admin#directory#orgUnit`.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              "The organizational unit's path name. For example, an organizational unit's name within the /corp/support/sales_support parent path is sales_support. Required.",
          })
          .exactOptional(),
        orgUnitId: z
          .string()
          .meta({ description: 'The unique ID of the organizational unit.' })
          .exactOptional(),
        orgUnitPath: z
          .string()
          .meta({
            description:
              "The full path to the organizational unit. The `orgUnitPath` is a derived property. When listed, it is derived from `parentOrgunitPath` and organizational unit's `name`. For example, for an organizational unit named 'apps' under parent organization '/engineering', the orgUnitPath is '/engineering/apps'. In order to edit an `orgUnitPath`, either update the name of the organization or the `parentOrgunitPath`. A user's organizational unit determines which Google Workspace services the user has access to. If the user is moved to a new organization, the user's access changes. For more information about organization structures, see the [administration help center](https://support.google.com/a/answer/4352075). For more information about moving a user to a different organization, see [Update a user](/admin-sdk/directory/v1/guides/manage-users.html#update_user).",
          })
          .exactOptional(),
        parentOrgUnitId: z
          .string()
          .meta({
            description:
              'The unique ID of the parent organizational unit. Required, unless `parentOrgUnitPath` is set.',
          })
          .exactOptional(),
        parentOrgUnitPath: z
          .string()
          .meta({
            description:
              "The organizational unit's parent path. For example, /corp/sales is the parent path for /corp/sales/sales_support organizational unit. Required, unless `parentOrgUnitId` is set.",
          })
          .exactOptional(),
      }),
    )
    .output(OrgUnitSchema),
  getAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPath: oc
    .route({
      method: 'GET',
      path: '/admin/directory/v1/customer/{customerId}/orgunits/{orgUnitPath}',
      tags: ['orgunits'],
      description: 'Retrieves an organizational unit.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        customerId: z.string(),
        orgUnitPath: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(OrgUnitSchema),
  putAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPath: oc
    .route({
      method: 'PUT',
      path: '/admin/directory/v1/customer/{customerId}/orgunits/{orgUnitPath}',
      tags: ['orgunits'],
      description: 'Updates an organizational unit.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        customerId: z.string(),
        orgUnitPath: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        blockInheritance: z
          .boolean()
          .meta({
            description:
              'Determines if a sub-organizational unit can inherit the settings of the parent organization. The default value is `false`, meaning a sub-organizational unit inherits the settings of the nearest parent organizational unit. This field is deprecated. Setting it to `true` is no longer supported and can have _unintended consequences_. For more information about inheritance and users in an organization structure, see the [administration help center](https://support.google.com/a/answer/4352075).',
            deprecated: true,
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'Description of the organizational unit.' })
          .exactOptional(),
        etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
        kind: z
          .string()
          .default('admin#directory#orgUnit')
          .meta({
            description:
              'The type of the API resource. For Orgunits resources, the value is `admin#directory#orgUnit`.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              "The organizational unit's path name. For example, an organizational unit's name within the /corp/support/sales_support parent path is sales_support. Required.",
          })
          .exactOptional(),
        orgUnitId: z
          .string()
          .meta({ description: 'The unique ID of the organizational unit.' })
          .exactOptional(),
        parentOrgUnitId: z
          .string()
          .meta({
            description:
              'The unique ID of the parent organizational unit. Required, unless `parentOrgUnitPath` is set.',
          })
          .exactOptional(),
        parentOrgUnitPath: z
          .string()
          .meta({
            description:
              "The organizational unit's parent path. For example, /corp/sales is the parent path for /corp/sales/sales_support organizational unit. Required, unless `parentOrgUnitId` is set.",
          })
          .exactOptional(),
      }),
    )
    .output(OrgUnitSchema),
  deleteAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPath: oc
    .route({
      method: 'DELETE',
      path: '/admin/directory/v1/customer/{customerId}/orgunits/{orgUnitPath}',
      tags: ['orgunits'],
      description: 'Removes an organizational unit.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        customerId: z.string(),
        orgUnitPath: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
  patchAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPath: oc
    .route({
      method: 'PATCH',
      path: '/admin/directory/v1/customer/{customerId}/orgunits/{orgUnitPath}',
      tags: ['orgunits'],
      description:
        'Updates an organizational unit. This method supports [patch semantics](/admin-sdk/directory/v1/guides/performance#patch)',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        customerId: z.string(),
        orgUnitPath: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        blockInheritance: z
          .boolean()
          .meta({
            description:
              'Determines if a sub-organizational unit can inherit the settings of the parent organization. The default value is `false`, meaning a sub-organizational unit inherits the settings of the nearest parent organizational unit. This field is deprecated. Setting it to `true` is no longer supported and can have _unintended consequences_. For more information about inheritance and users in an organization structure, see the [administration help center](https://support.google.com/a/answer/4352075).',
            deprecated: true,
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'Description of the organizational unit.' })
          .exactOptional(),
        etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
        kind: z
          .string()
          .default('admin#directory#orgUnit')
          .meta({
            description:
              'The type of the API resource. For Orgunits resources, the value is `admin#directory#orgUnit`.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              "The organizational unit's path name. For example, an organizational unit's name within the /corp/support/sales_support parent path is sales_support. Required.",
          })
          .exactOptional(),
        orgUnitId: z
          .string()
          .meta({ description: 'The unique ID of the organizational unit.' })
          .exactOptional(),
        parentOrgUnitId: z
          .string()
          .meta({
            description:
              'The unique ID of the parent organizational unit. Required, unless `parentOrgUnitPath` is set.',
          })
          .exactOptional(),
        parentOrgUnitPath: z
          .string()
          .meta({
            description:
              "The organizational unit's parent path. For example, /corp/sales is the parent path for /corp/sales/sales_support organizational unit. Required, unless `parentOrgUnitId` is set.",
          })
          .exactOptional(),
      }),
    )
    .output(OrgUnitSchema),
  getAdminDirectoryV1CustomerCustomerIdSchemas: oc
    .route({
      method: 'GET',
      path: '/admin/directory/v1/customer/{customerId}/schemas',
      tags: ['schemas'],
      description: 'Retrieves all schemas for a customer.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        customerId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(SchemasSchema),
  postAdminDirectoryV1CustomerCustomerIdSchemas: oc
    .route({
      method: 'POST',
      path: '/admin/directory/v1/customer/{customerId}/schemas',
      tags: ['schemas'],
      description: 'Creates a schema.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        customerId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'Display name for the schema.' })
          .exactOptional(),
        etag: z.string().meta({ description: 'The ETag of the resource.' }).exactOptional(),
        kind: z
          .string()
          .default('admin#directory#schema')
          .meta({ description: 'Kind of resource this is.' })
          .exactOptional(),
        schemaId: z
          .string()
          .meta({ description: 'The unique identifier of the schema (Read-only)' })
          .exactOptional(),
        schemaName: z
          .string()
          .meta({
            description:
              "The schema's name. Each `schema_name` must be unique within a customer. Reusing a name results in a `409: Entity already exists` error.",
          })
          .exactOptional(),
      }),
    )
    .output(SchemaSchema),
  getAdminDirectoryV1CustomerCustomerIdSchemasSchemaKey: oc
    .route({
      method: 'GET',
      path: '/admin/directory/v1/customer/{customerId}/schemas/{schemaKey}',
      tags: ['schemas'],
      description: 'Retrieves a schema.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        customerId: z.string(),
        schemaKey: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(SchemaSchema),
  putAdminDirectoryV1CustomerCustomerIdSchemasSchemaKey: oc
    .route({
      method: 'PUT',
      path: '/admin/directory/v1/customer/{customerId}/schemas/{schemaKey}',
      tags: ['schemas'],
      description: 'Updates a schema.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        customerId: z.string(),
        schemaKey: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'Display name for the schema.' })
          .exactOptional(),
        etag: z.string().meta({ description: 'The ETag of the resource.' }).exactOptional(),
        kind: z
          .string()
          .default('admin#directory#schema')
          .meta({ description: 'Kind of resource this is.' })
          .exactOptional(),
        schemaId: z
          .string()
          .meta({ description: 'The unique identifier of the schema (Read-only)' })
          .exactOptional(),
        schemaName: z
          .string()
          .meta({
            description:
              "The schema's name. Each `schema_name` must be unique within a customer. Reusing a name results in a `409: Entity already exists` error.",
          })
          .exactOptional(),
      }),
    )
    .output(SchemaSchema),
  deleteAdminDirectoryV1CustomerCustomerIdSchemasSchemaKey: oc
    .route({
      method: 'DELETE',
      path: '/admin/directory/v1/customer/{customerId}/schemas/{schemaKey}',
      tags: ['schemas'],
      description: 'Deletes a schema.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        customerId: z.string(),
        schemaKey: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
  patchAdminDirectoryV1CustomerCustomerIdSchemasSchemaKey: oc
    .route({
      method: 'PATCH',
      path: '/admin/directory/v1/customer/{customerId}/schemas/{schemaKey}',
      tags: ['schemas'],
      description: 'Patches a schema.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        customerId: z.string(),
        schemaKey: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'Display name for the schema.' })
          .exactOptional(),
        etag: z.string().meta({ description: 'The ETag of the resource.' }).exactOptional(),
        kind: z
          .string()
          .default('admin#directory#schema')
          .meta({ description: 'Kind of resource this is.' })
          .exactOptional(),
        schemaId: z
          .string()
          .meta({ description: 'The unique identifier of the schema (Read-only)' })
          .exactOptional(),
        schemaName: z
          .string()
          .meta({
            description:
              "The schema's name. Each `schema_name` must be unique within a customer. Reusing a name results in a `409: Entity already exists` error.",
          })
          .exactOptional(),
      }),
    )
    .output(SchemaSchema),
  getAdminDirectoryV1CustomerCustomerDomainaliases: oc
    .route({
      method: 'GET',
      path: '/admin/directory/v1/customer/{customer}/domainaliases',
      tags: ['domainAliases'],
      description: 'Lists the domain aliases of the customer.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        customer: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parentDomainName: z.string().exactOptional(),
      }),
    )
    .output(DomainAliasesSchema),
  postAdminDirectoryV1CustomerCustomerDomainaliases: oc
    .route({
      method: 'POST',
      path: '/admin/directory/v1/customer/{customer}/domainaliases',
      tags: ['domainAliases'],
      description: 'Inserts a domain alias of the customer.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        customer: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        creationTime: z
          .string()
          .meta({ description: 'The creation time of the domain alias. (Read-only).' })
          .exactOptional(),
        domainAliasName: z.string().meta({ description: 'The domain alias name.' }).exactOptional(),
        etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
        kind: z
          .string()
          .default('admin#directory#domainAlias')
          .meta({ description: 'Kind of resource this is.' })
          .exactOptional(),
        parentDomainName: z
          .string()
          .meta({
            description:
              'The parent domain name that the domain alias is associated with. This can either be a primary or secondary domain name within a customer.',
          })
          .exactOptional(),
        verified: z
          .boolean()
          .meta({ description: 'Indicates the verification state of a domain alias. (Read-only)' })
          .exactOptional(),
      }),
    )
    .output(DomainAliasSchema),
  getAdminDirectoryV1CustomerCustomerDomainaliasesDomainAliasName: oc
    .route({
      method: 'GET',
      path: '/admin/directory/v1/customer/{customer}/domainaliases/{domainAliasName}',
      tags: ['domainAliases'],
      description: 'Retrieves a domain alias of the customer.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        customer: z.string(),
        domainAliasName: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(DomainAliasSchema),
  deleteAdminDirectoryV1CustomerCustomerDomainaliasesDomainAliasName: oc
    .route({
      method: 'DELETE',
      path: '/admin/directory/v1/customer/{customer}/domainaliases/{domainAliasName}',
      tags: ['domainAliases'],
      description: 'Deletes a domain Alias of the customer.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        customer: z.string(),
        domainAliasName: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
  getAdminDirectoryV1CustomerCustomerDomains: oc
    .route({
      method: 'GET',
      path: '/admin/directory/v1/customer/{customer}/domains',
      tags: ['domains'],
      description: 'Lists the domains of the customer.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        customer: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(Domains2Schema),
  postAdminDirectoryV1CustomerCustomerDomains: oc
    .route({
      method: 'POST',
      path: '/admin/directory/v1/customer/{customer}/domains',
      tags: ['domains'],
      description: 'Inserts a domain of the customer.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        customer: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        creationTime: z
          .string()
          .meta({
            description:
              'Creation time of the domain. Expressed in [Unix time](https://en.wikipedia.org/wiki/Epoch_time) format. (Read-only).',
          })
          .exactOptional(),
        domainAliases: z
          .array(DomainAliasSchema)
          .meta({ description: 'A list of domain alias objects. (Read-only)' })
          .exactOptional(),
        domainName: z
          .string()
          .meta({ description: 'The domain name of the customer.' })
          .exactOptional(),
        etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
        isPrimary: z
          .boolean()
          .meta({ description: 'Indicates if the domain is a primary domain (Read-only).' })
          .exactOptional(),
        kind: z
          .string()
          .default('admin#directory#domain')
          .meta({ description: 'Kind of resource this is.' })
          .exactOptional(),
        verified: z
          .boolean()
          .meta({ description: 'Indicates the verification state of a domain. (Read-only).' })
          .exactOptional(),
      }),
    )
    .output(DomainsSchema),
  getAdminDirectoryV1CustomerCustomerDomainsDomainName: oc
    .route({
      method: 'GET',
      path: '/admin/directory/v1/customer/{customer}/domains/{domainName}',
      tags: ['domains'],
      description: 'Retrieves a domain of the customer.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        customer: z.string(),
        domainName: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(DomainsSchema),
  deleteAdminDirectoryV1CustomerCustomerDomainsDomainName: oc
    .route({
      method: 'DELETE',
      path: '/admin/directory/v1/customer/{customer}/domains/{domainName}',
      tags: ['domains'],
      description: 'Deletes a domain of the customer.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        customer: z.string(),
        domainName: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
  getAdminDirectoryV1CustomerCustomerResourcesBuildings: oc
    .route({
      method: 'GET',
      path: '/admin/directory/v1/customer/{customer}/resources/buildings',
      tags: ['resources'],
      description: 'Retrieves a list of buildings for an account.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        customer: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(BuildingsSchema),
  postAdminDirectoryV1CustomerCustomerResourcesBuildings: oc
    .route({
      method: 'POST',
      path: '/admin/directory/v1/customer/{customer}/resources/buildings',
      tags: ['resources'],
      description: 'Inserts a building.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        customer: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        coordinatesSource: z
          .enum(['CLIENT_SPECIFIED', 'RESOLVED_FROM_ADDRESS', 'SOURCE_UNSPECIFIED'])
          .exactOptional(),
        address: BuildingAddressSchema.exactOptional(),
        buildingId: z
          .string()
          .meta({
            description:
              'Unique identifier for the building. The maximum length is 100 characters.',
          })
          .exactOptional(),
        buildingName: z
          .string()
          .meta({
            description:
              'The building name as seen by users in Calendar. Must be unique for the customer. For example, "NYC-CHEL". The maximum length is 100 characters.',
          })
          .exactOptional(),
        coordinates: BuildingCoordinatesSchema.exactOptional(),
        description: z
          .string()
          .meta({
            description: 'A brief description of the building. For example, "Chelsea Market".',
          })
          .exactOptional(),
        etags: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
        floorNames: z
          .array(z.string())
          .meta({
            description:
              'The display names for all floors in this building. The floors are expected to be sorted in ascending order, from lowest floor to highest floor. For example, ["B2", "B1", "L", "1", "2", "2M", "3", "PH"] Must contain at least one entry.',
          })
          .exactOptional(),
        kind: z
          .string()
          .default('admin#directory#resources#buildings#Building')
          .meta({ description: 'Kind of resource this is.' })
          .exactOptional(),
      }),
    )
    .output(BuildingSchema),
  getAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingId: oc
    .route({
      method: 'GET',
      path: '/admin/directory/v1/customer/{customer}/resources/buildings/{buildingId}',
      tags: ['resources'],
      description: 'Retrieves a building.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        customer: z.string(),
        buildingId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(BuildingSchema),
  putAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingId: oc
    .route({
      method: 'PUT',
      path: '/admin/directory/v1/customer/{customer}/resources/buildings/{buildingId}',
      tags: ['resources'],
      description: 'Updates a building.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        customer: z.string(),
        buildingId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        coordinatesSource: z
          .enum(['CLIENT_SPECIFIED', 'RESOLVED_FROM_ADDRESS', 'SOURCE_UNSPECIFIED'])
          .exactOptional(),
        address: BuildingAddressSchema.exactOptional(),
        buildingName: z
          .string()
          .meta({
            description:
              'The building name as seen by users in Calendar. Must be unique for the customer. For example, "NYC-CHEL". The maximum length is 100 characters.',
          })
          .exactOptional(),
        coordinates: BuildingCoordinatesSchema.exactOptional(),
        description: z
          .string()
          .meta({
            description: 'A brief description of the building. For example, "Chelsea Market".',
          })
          .exactOptional(),
        etags: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
        floorNames: z
          .array(z.string())
          .meta({
            description:
              'The display names for all floors in this building. The floors are expected to be sorted in ascending order, from lowest floor to highest floor. For example, ["B2", "B1", "L", "1", "2", "2M", "3", "PH"] Must contain at least one entry.',
          })
          .exactOptional(),
        kind: z
          .string()
          .default('admin#directory#resources#buildings#Building')
          .meta({ description: 'Kind of resource this is.' })
          .exactOptional(),
      }),
    )
    .output(BuildingSchema),
  deleteAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingId: oc
    .route({
      method: 'DELETE',
      path: '/admin/directory/v1/customer/{customer}/resources/buildings/{buildingId}',
      tags: ['resources'],
      description: 'Deletes a building.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        customer: z.string(),
        buildingId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
  patchAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingId: oc
    .route({
      method: 'PATCH',
      path: '/admin/directory/v1/customer/{customer}/resources/buildings/{buildingId}',
      tags: ['resources'],
      description: 'Patches a building.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        customer: z.string(),
        buildingId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        coordinatesSource: z
          .enum(['CLIENT_SPECIFIED', 'RESOLVED_FROM_ADDRESS', 'SOURCE_UNSPECIFIED'])
          .exactOptional(),
        address: BuildingAddressSchema.exactOptional(),
        buildingName: z
          .string()
          .meta({
            description:
              'The building name as seen by users in Calendar. Must be unique for the customer. For example, "NYC-CHEL". The maximum length is 100 characters.',
          })
          .exactOptional(),
        coordinates: BuildingCoordinatesSchema.exactOptional(),
        description: z
          .string()
          .meta({
            description: 'A brief description of the building. For example, "Chelsea Market".',
          })
          .exactOptional(),
        etags: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
        floorNames: z
          .array(z.string())
          .meta({
            description:
              'The display names for all floors in this building. The floors are expected to be sorted in ascending order, from lowest floor to highest floor. For example, ["B2", "B1", "L", "1", "2", "2M", "3", "PH"] Must contain at least one entry.',
          })
          .exactOptional(),
        kind: z
          .string()
          .default('admin#directory#resources#buildings#Building')
          .meta({ description: 'Kind of resource this is.' })
          .exactOptional(),
      }),
    )
    .output(BuildingSchema),
  getAdminDirectoryV1CustomerCustomerResourcesCalendars: oc
    .route({
      method: 'GET',
      path: '/admin/directory/v1/customer/{customer}/resources/calendars',
      tags: ['resources'],
      description: 'Retrieves a list of calendar resources for an account.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        customer: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .exactOptional(),
        orderBy: z.string().exactOptional(),
        pageToken: z.string().exactOptional(),
        query: z.string().exactOptional(),
      }),
    )
    .output(CalendarResourcesSchema),
  postAdminDirectoryV1CustomerCustomerResourcesCalendars: oc
    .route({
      method: 'POST',
      path: '/admin/directory/v1/customer/{customer}/resources/calendars',
      tags: ['resources'],
      description: 'Inserts a calendar resource.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        customer: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        buildingId: z
          .string()
          .meta({ description: 'Unique ID for the building a resource is located in.' })
          .exactOptional(),
        capacity: z
          .int32()
          .meta({ description: 'Capacity of a resource, number of seats in a room.' })
          .exactOptional(),
        etags: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
        featureInstances: z
          .any()
          .meta({ description: 'Instances of features for the calendar resource.' })
          .exactOptional(),
        floorName: z
          .string()
          .meta({ description: 'Name of the floor a resource is located on.' })
          .exactOptional(),
        floorSection: z
          .string()
          .meta({ description: 'Name of the section within a floor a resource is located in.' })
          .exactOptional(),
        generatedResourceName: z
          .string()
          .meta({
            description:
              'The read-only auto-generated name of the calendar resource which includes metadata about the resource such as building name, floor, capacity, etc. For example, "NYC-2-Training Room 1A (16)".',
          })
          .exactOptional(),
        kind: z
          .string()
          .default('admin#directory#resources#calendars#CalendarResource')
          .meta({
            description:
              'The type of the resource. For calendar resources, the value is `admin#directory#resources#calendars#CalendarResource`.',
          })
          .exactOptional(),
        resourceCategory: z
          .string()
          .meta({
            description:
              'The category of the calendar resource. Either CONFERENCE_ROOM or OTHER. Legacy data is set to CATEGORY_UNKNOWN.',
          })
          .exactOptional(),
        resourceDescription: z
          .string()
          .meta({ description: 'Description of the resource, visible only to admins.' })
          .exactOptional(),
        resourceEmail: z
          .string()
          .meta({
            description:
              'The read-only email for the calendar resource. Generated as part of creating a new calendar resource.',
          })
          .exactOptional(),
        resourceId: z
          .string()
          .meta({ description: 'The unique ID for the calendar resource.' })
          .exactOptional(),
        resourceName: z
          .string()
          .meta({
            description: 'The name of the calendar resource. For example, "Training Room 1A".',
          })
          .exactOptional(),
        resourceType: z
          .string()
          .meta({
            description: 'The type of the calendar resource, intended for non-room resources.',
          })
          .exactOptional(),
        userVisibleDescription: z
          .string()
          .meta({ description: 'Description of the resource, visible to users and admins.' })
          .exactOptional(),
      }),
    )
    .output(CalendarResourceSchema),
  getAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceId: oc
    .route({
      method: 'GET',
      path: '/admin/directory/v1/customer/{customer}/resources/calendars/{calendarResourceId}',
      tags: ['resources'],
      description: 'Retrieves a calendar resource.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        customer: z.string(),
        calendarResourceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(CalendarResourceSchema),
  putAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceId: oc
    .route({
      method: 'PUT',
      path: '/admin/directory/v1/customer/{customer}/resources/calendars/{calendarResourceId}',
      tags: ['resources'],
      description:
        'Updates a calendar resource. This method supports patch semantics, meaning you only need to include the fields you wish to update. Fields that are not present in the request will be preserved.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        customer: z.string(),
        calendarResourceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        buildingId: z
          .string()
          .meta({ description: 'Unique ID for the building a resource is located in.' })
          .exactOptional(),
        capacity: z
          .int32()
          .meta({ description: 'Capacity of a resource, number of seats in a room.' })
          .exactOptional(),
        etags: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
        featureInstances: z
          .any()
          .meta({ description: 'Instances of features for the calendar resource.' })
          .exactOptional(),
        floorName: z
          .string()
          .meta({ description: 'Name of the floor a resource is located on.' })
          .exactOptional(),
        floorSection: z
          .string()
          .meta({ description: 'Name of the section within a floor a resource is located in.' })
          .exactOptional(),
        generatedResourceName: z
          .string()
          .meta({
            description:
              'The read-only auto-generated name of the calendar resource which includes metadata about the resource such as building name, floor, capacity, etc. For example, "NYC-2-Training Room 1A (16)".',
          })
          .exactOptional(),
        kind: z
          .string()
          .default('admin#directory#resources#calendars#CalendarResource')
          .meta({
            description:
              'The type of the resource. For calendar resources, the value is `admin#directory#resources#calendars#CalendarResource`.',
          })
          .exactOptional(),
        resourceCategory: z
          .string()
          .meta({
            description:
              'The category of the calendar resource. Either CONFERENCE_ROOM or OTHER. Legacy data is set to CATEGORY_UNKNOWN.',
          })
          .exactOptional(),
        resourceDescription: z
          .string()
          .meta({ description: 'Description of the resource, visible only to admins.' })
          .exactOptional(),
        resourceEmail: z
          .string()
          .meta({
            description:
              'The read-only email for the calendar resource. Generated as part of creating a new calendar resource.',
          })
          .exactOptional(),
        resourceId: z
          .string()
          .meta({ description: 'The unique ID for the calendar resource.' })
          .exactOptional(),
        resourceName: z
          .string()
          .meta({
            description: 'The name of the calendar resource. For example, "Training Room 1A".',
          })
          .exactOptional(),
        resourceType: z
          .string()
          .meta({
            description: 'The type of the calendar resource, intended for non-room resources.',
          })
          .exactOptional(),
        userVisibleDescription: z
          .string()
          .meta({ description: 'Description of the resource, visible to users and admins.' })
          .exactOptional(),
      }),
    )
    .output(CalendarResourceSchema),
  deleteAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceId: oc
    .route({
      method: 'DELETE',
      path: '/admin/directory/v1/customer/{customer}/resources/calendars/{calendarResourceId}',
      tags: ['resources'],
      description: 'Deletes a calendar resource.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        customer: z.string(),
        calendarResourceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
  patchAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceId: oc
    .route({
      method: 'PATCH',
      path: '/admin/directory/v1/customer/{customer}/resources/calendars/{calendarResourceId}',
      tags: ['resources'],
      description: 'Patches a calendar resource.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        customer: z.string(),
        calendarResourceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        buildingId: z
          .string()
          .meta({ description: 'Unique ID for the building a resource is located in.' })
          .exactOptional(),
        capacity: z
          .int32()
          .meta({ description: 'Capacity of a resource, number of seats in a room.' })
          .exactOptional(),
        etags: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
        featureInstances: z
          .any()
          .meta({ description: 'Instances of features for the calendar resource.' })
          .exactOptional(),
        floorName: z
          .string()
          .meta({ description: 'Name of the floor a resource is located on.' })
          .exactOptional(),
        floorSection: z
          .string()
          .meta({ description: 'Name of the section within a floor a resource is located in.' })
          .exactOptional(),
        generatedResourceName: z
          .string()
          .meta({
            description:
              'The read-only auto-generated name of the calendar resource which includes metadata about the resource such as building name, floor, capacity, etc. For example, "NYC-2-Training Room 1A (16)".',
          })
          .exactOptional(),
        kind: z
          .string()
          .default('admin#directory#resources#calendars#CalendarResource')
          .meta({
            description:
              'The type of the resource. For calendar resources, the value is `admin#directory#resources#calendars#CalendarResource`.',
          })
          .exactOptional(),
        resourceCategory: z
          .string()
          .meta({
            description:
              'The category of the calendar resource. Either CONFERENCE_ROOM or OTHER. Legacy data is set to CATEGORY_UNKNOWN.',
          })
          .exactOptional(),
        resourceDescription: z
          .string()
          .meta({ description: 'Description of the resource, visible only to admins.' })
          .exactOptional(),
        resourceEmail: z
          .string()
          .meta({
            description:
              'The read-only email for the calendar resource. Generated as part of creating a new calendar resource.',
          })
          .exactOptional(),
        resourceId: z
          .string()
          .meta({ description: 'The unique ID for the calendar resource.' })
          .exactOptional(),
        resourceName: z
          .string()
          .meta({
            description: 'The name of the calendar resource. For example, "Training Room 1A".',
          })
          .exactOptional(),
        resourceType: z
          .string()
          .meta({
            description: 'The type of the calendar resource, intended for non-room resources.',
          })
          .exactOptional(),
        userVisibleDescription: z
          .string()
          .meta({ description: 'Description of the resource, visible to users and admins.' })
          .exactOptional(),
      }),
    )
    .output(CalendarResourceSchema),
  getAdminDirectoryV1CustomerCustomerResourcesFeatures: oc
    .route({
      method: 'GET',
      path: '/admin/directory/v1/customer/{customer}/resources/features',
      tags: ['resources'],
      description: 'Retrieves a list of features for an account.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        customer: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(FeaturesSchema),
  postAdminDirectoryV1CustomerCustomerResourcesFeatures: oc
    .route({
      method: 'POST',
      path: '/admin/directory/v1/customer/{customer}/resources/features',
      tags: ['resources'],
      description: 'Inserts a feature.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        customer: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        etags: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
        kind: z
          .string()
          .default('admin#directory#resources#features#Feature')
          .meta({ description: 'Kind of resource this is.' })
          .exactOptional(),
        name: z.string().meta({ description: 'The name of the feature.' }).exactOptional(),
      }),
    )
    .output(FeatureSchema),
  getAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKey: oc
    .route({
      method: 'GET',
      path: '/admin/directory/v1/customer/{customer}/resources/features/{featureKey}',
      tags: ['resources'],
      description: 'Retrieves a feature.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        customer: z.string(),
        featureKey: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(FeatureSchema),
  putAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKey: oc
    .route({
      method: 'PUT',
      path: '/admin/directory/v1/customer/{customer}/resources/features/{featureKey}',
      tags: ['resources'],
      description: 'Updates a feature.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        customer: z.string(),
        featureKey: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        etags: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
        kind: z
          .string()
          .default('admin#directory#resources#features#Feature')
          .meta({ description: 'Kind of resource this is.' })
          .exactOptional(),
        name: z.string().meta({ description: 'The name of the feature.' }).exactOptional(),
      }),
    )
    .output(FeatureSchema),
  deleteAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKey: oc
    .route({
      method: 'DELETE',
      path: '/admin/directory/v1/customer/{customer}/resources/features/{featureKey}',
      tags: ['resources'],
      description: 'Deletes a feature.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        customer: z.string(),
        featureKey: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
  patchAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKey: oc
    .route({
      method: 'PATCH',
      path: '/admin/directory/v1/customer/{customer}/resources/features/{featureKey}',
      tags: ['resources'],
      description: 'Patches a feature.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        customer: z.string(),
        featureKey: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        etags: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
        kind: z
          .string()
          .default('admin#directory#resources#features#Feature')
          .meta({ description: 'Kind of resource this is.' })
          .exactOptional(),
        name: z.string().meta({ description: 'The name of the feature.' }).exactOptional(),
      }),
    )
    .output(FeatureSchema),
  postAdminDirectoryV1CustomerCustomerResourcesFeaturesOldNameRename: oc
    .route({
      method: 'POST',
      path: '/admin/directory/v1/customer/{customer}/resources/features/{oldName}/rename',
      tags: ['resources'],
      description: 'Renames a feature.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        customer: z.string(),
        oldName: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        newName: z.string().meta({ description: 'New name of the feature.' }).exactOptional(),
      }),
    ),
  getAdminDirectoryV1CustomerCustomerRoleassignments: oc
    .route({
      method: 'GET',
      path: '/admin/directory/v1/customer/{customer}/roleassignments',
      tags: ['roleAssignments'],
      description: 'Retrieves a paginated list of all roleAssignments.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        customer: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        includeIndirectRoleAssignments: z.stringbool().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        roleId: z.string().exactOptional(),
        userKey: z.string().exactOptional(),
      }),
    )
    .output(RoleAssignmentsSchema),
  postAdminDirectoryV1CustomerCustomerRoleassignments: oc
    .route({
      method: 'POST',
      path: '/admin/directory/v1/customer/{customer}/roleassignments',
      tags: ['roleAssignments'],
      description: 'Creates a role assignment.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        customer: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        assignedTo: z
          .string()
          .meta({
            description:
              'The unique ID of the entity this role is assigned to—either the `user_id` of a user, the `group_id` of a group, or the `uniqueId` of a service account as defined in [Identity and Access Management (IAM)](https://cloud.google.com/iam/docs/reference/rest/v1/projects.serviceAccounts).',
          })
          .exactOptional(),
        assigneeType: z
          .enum(['user', 'group'])
          .meta({
            description: 'Output only. The type of the assignee (`USER` or `GROUP`).',
            readOnly: true,
          })
          .exactOptional(),
        etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
        kind: z
          .string()
          .default('admin#directory#roleAssignment')
          .meta({
            description:
              'The type of the API resource. This is always `admin#directory#roleAssignment`.',
          })
          .exactOptional(),
        orgUnitId: z
          .string()
          .meta({
            description:
              'If the role is restricted to an organization unit, this contains the ID for the organization unit the exercise of this role is restricted to.',
          })
          .exactOptional(),
        roleAssignmentId: z
          .string()
          .meta({ description: 'ID of this roleAssignment.' })
          .exactOptional(),
        roleId: z
          .string()
          .meta({ description: 'The ID of the role that is assigned.' })
          .exactOptional(),
        scopeType: z
          .string()
          .meta({ description: 'The scope in which this role is assigned.' })
          .exactOptional(),
      }),
    )
    .output(RoleAssignmentSchema),
  getAdminDirectoryV1CustomerCustomerRoleassignmentsRoleAssignmentId: oc
    .route({
      method: 'GET',
      path: '/admin/directory/v1/customer/{customer}/roleassignments/{roleAssignmentId}',
      tags: ['roleAssignments'],
      description: 'Retrieves a role assignment.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        customer: z.string(),
        roleAssignmentId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(RoleAssignmentSchema),
  deleteAdminDirectoryV1CustomerCustomerRoleassignmentsRoleAssignmentId: oc
    .route({
      method: 'DELETE',
      path: '/admin/directory/v1/customer/{customer}/roleassignments/{roleAssignmentId}',
      tags: ['roleAssignments'],
      description: 'Deletes a role assignment.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        customer: z.string(),
        roleAssignmentId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
  getAdminDirectoryV1CustomerCustomerRoles: oc
    .route({
      method: 'GET',
      path: '/admin/directory/v1/customer/{customer}/roles',
      tags: ['roles'],
      description: 'Retrieves a paginated list of all the roles in a domain.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        customer: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(RolesSchema),
  postAdminDirectoryV1CustomerCustomerRoles: oc
    .route({
      method: 'POST',
      path: '/admin/directory/v1/customer/{customer}/roles',
      tags: ['roles'],
      description: 'Creates a role.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        customer: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
        isSuperAdminRole: z
          .boolean()
          .meta({ description: 'Returns `true` if the role is a super admin role.' })
          .exactOptional(),
        isSystemRole: z
          .boolean()
          .meta({ description: 'Returns `true` if this is a pre-defined system role.' })
          .exactOptional(),
        kind: z
          .string()
          .default('admin#directory#role')
          .meta({
            description: 'The type of the API resource. This is always `admin#directory#role`.',
          })
          .exactOptional(),
        roleDescription: z
          .string()
          .meta({ description: 'A short description of the role.' })
          .exactOptional(),
        roleId: z.string().meta({ description: 'ID of the role.' }).exactOptional(),
        roleName: z.string().meta({ description: 'Name of the role.' }).exactOptional(),
        rolePrivileges: z
          .array(
            z.object({
              privilegeName: z
                .string()
                .meta({ description: 'The name of the privilege.' })
                .exactOptional(),
              serviceId: z
                .string()
                .meta({
                  description:
                    'The obfuscated ID of the service this privilege is for. This value is returned with [`Privileges.list()`](/admin-sdk/directory/v1/reference/privileges/list).',
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'The set of privileges that are granted to this role.' })
          .exactOptional(),
      }),
    )
    .output(RoleSchema),
  getAdminDirectoryV1CustomerCustomerRolesALLPrivileges: oc
    .route({
      method: 'GET',
      path: '/admin/directory/v1/customer/{customer}/roles/ALL/privileges',
      tags: ['privileges'],
      description: 'Retrieves a paginated list of all privileges for a customer.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        customer: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(PrivilegesSchema),
  getAdminDirectoryV1CustomerCustomerRolesRoleId: oc
    .route({
      method: 'GET',
      path: '/admin/directory/v1/customer/{customer}/roles/{roleId}',
      tags: ['roles'],
      description: 'Retrieves a role.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        customer: z.string(),
        roleId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(RoleSchema),
  putAdminDirectoryV1CustomerCustomerRolesRoleId: oc
    .route({
      method: 'PUT',
      path: '/admin/directory/v1/customer/{customer}/roles/{roleId}',
      tags: ['roles'],
      description: 'Updates a role.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        customer: z.string(),
        roleId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
        isSuperAdminRole: z
          .boolean()
          .meta({ description: 'Returns `true` if the role is a super admin role.' })
          .exactOptional(),
        isSystemRole: z
          .boolean()
          .meta({ description: 'Returns `true` if this is a pre-defined system role.' })
          .exactOptional(),
        kind: z
          .string()
          .default('admin#directory#role')
          .meta({
            description: 'The type of the API resource. This is always `admin#directory#role`.',
          })
          .exactOptional(),
        roleDescription: z
          .string()
          .meta({ description: 'A short description of the role.' })
          .exactOptional(),
        roleName: z.string().meta({ description: 'Name of the role.' }).exactOptional(),
        rolePrivileges: z
          .array(
            z.object({
              privilegeName: z
                .string()
                .meta({ description: 'The name of the privilege.' })
                .exactOptional(),
              serviceId: z
                .string()
                .meta({
                  description:
                    'The obfuscated ID of the service this privilege is for. This value is returned with [`Privileges.list()`](/admin-sdk/directory/v1/reference/privileges/list).',
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'The set of privileges that are granted to this role.' })
          .exactOptional(),
      }),
    )
    .output(RoleSchema),
  deleteAdminDirectoryV1CustomerCustomerRolesRoleId: oc
    .route({
      method: 'DELETE',
      path: '/admin/directory/v1/customer/{customer}/roles/{roleId}',
      tags: ['roles'],
      description: 'Deletes a role.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        customer: z.string(),
        roleId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
  patchAdminDirectoryV1CustomerCustomerRolesRoleId: oc
    .route({
      method: 'PATCH',
      path: '/admin/directory/v1/customer/{customer}/roles/{roleId}',
      tags: ['roles'],
      description: 'Patches a role.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        customer: z.string(),
        roleId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
        isSuperAdminRole: z
          .boolean()
          .meta({ description: 'Returns `true` if the role is a super admin role.' })
          .exactOptional(),
        isSystemRole: z
          .boolean()
          .meta({ description: 'Returns `true` if this is a pre-defined system role.' })
          .exactOptional(),
        kind: z
          .string()
          .default('admin#directory#role')
          .meta({
            description: 'The type of the API resource. This is always `admin#directory#role`.',
          })
          .exactOptional(),
        roleDescription: z
          .string()
          .meta({ description: 'A short description of the role.' })
          .exactOptional(),
        roleName: z.string().meta({ description: 'Name of the role.' }).exactOptional(),
        rolePrivileges: z
          .array(
            z.object({
              privilegeName: z
                .string()
                .meta({ description: 'The name of the privilege.' })
                .exactOptional(),
              serviceId: z
                .string()
                .meta({
                  description:
                    'The obfuscated ID of the service this privilege is for. This value is returned with [`Privileges.list()`](/admin-sdk/directory/v1/reference/privileges/list).',
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'The set of privileges that are granted to this role.' })
          .exactOptional(),
      }),
    )
    .output(RoleSchema),
  getAdminDirectoryV1CustomersCustomerKey: oc
    .route({
      method: 'GET',
      path: '/admin/directory/v1/customers/{customerKey}',
      tags: ['customers'],
      description: 'Retrieves a customer.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        customerKey: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(CustomerSchema),
  putAdminDirectoryV1CustomersCustomerKey: oc
    .route({
      method: 'PUT',
      path: '/admin/directory/v1/customers/{customerKey}',
      tags: ['customers'],
      description: 'Updates a customer.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        customerKey: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        alternateEmail: z
          .string()
          .meta({
            description:
              "The customer's secondary contact email address. This email address cannot be on the same domain as the `customerDomain`",
          })
          .exactOptional(),
        customerCreationTime: z.iso
          .datetime({ offset: true })
          .meta({ description: "The customer's creation time (Readonly)" })
          .exactOptional(),
        customerDomain: z
          .string()
          .meta({
            description:
              "The customer's primary domain name string. Do not include the `www` prefix when creating a new customer.",
          })
          .exactOptional(),
        etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
        id: z
          .string()
          .meta({
            description: "The unique ID for the customer's Google Workspace account. (Readonly)",
          })
          .exactOptional(),
        kind: z
          .string()
          .default('admin#directory#customer')
          .meta({
            description: 'Identifies the resource as a customer. Value: `admin#directory#customer`',
          })
          .exactOptional(),
        language: z
          .string()
          .meta({
            description:
              "The customer's ISO 639-2 language code. See the [Language Codes](/admin-sdk/directory/v1/languages) page for the list of supported codes. Valid language codes outside the supported set will be accepted by the API but may lead to unexpected behavior. The default value is `en`.",
          })
          .exactOptional(),
        phoneNumber: z
          .string()
          .meta({
            description:
              "The customer's contact phone number in [E.164](https://en.wikipedia.org/wiki/E.164) format.",
          })
          .exactOptional(),
        postalAddress: CustomerPostalAddressSchema.exactOptional(),
      }),
    )
    .output(CustomerSchema),
  patchAdminDirectoryV1CustomersCustomerKey: oc
    .route({
      method: 'PATCH',
      path: '/admin/directory/v1/customers/{customerKey}',
      tags: ['customers'],
      description: 'Patches a customer.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        customerKey: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        alternateEmail: z
          .string()
          .meta({
            description:
              "The customer's secondary contact email address. This email address cannot be on the same domain as the `customerDomain`",
          })
          .exactOptional(),
        customerCreationTime: z.iso
          .datetime({ offset: true })
          .meta({ description: "The customer's creation time (Readonly)" })
          .exactOptional(),
        customerDomain: z
          .string()
          .meta({
            description:
              "The customer's primary domain name string. Do not include the `www` prefix when creating a new customer.",
          })
          .exactOptional(),
        etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
        id: z
          .string()
          .meta({
            description: "The unique ID for the customer's Google Workspace account. (Readonly)",
          })
          .exactOptional(),
        kind: z
          .string()
          .default('admin#directory#customer')
          .meta({
            description: 'Identifies the resource as a customer. Value: `admin#directory#customer`',
          })
          .exactOptional(),
        language: z
          .string()
          .meta({
            description:
              "The customer's ISO 639-2 language code. See the [Language Codes](/admin-sdk/directory/v1/languages) page for the list of supported codes. Valid language codes outside the supported set will be accepted by the API but may lead to unexpected behavior. The default value is `en`.",
          })
          .exactOptional(),
        phoneNumber: z
          .string()
          .meta({
            description:
              "The customer's contact phone number in [E.164](https://en.wikipedia.org/wiki/E.164) format.",
          })
          .exactOptional(),
        postalAddress: CustomerPostalAddressSchema.exactOptional(),
      }),
    )
    .output(CustomerSchema),
  getAdminDirectoryV1Groups: oc
    .route({
      method: 'GET',
      path: '/admin/directory/v1/groups',
      tags: ['groups'],
      description: 'Retrieves all groups of a domain or of a user given a userKey (paginated).',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customer: z.string().exactOptional(),
        domain: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        orderBy: z.literal('email').exactOptional(),
        pageToken: z.string().exactOptional(),
        query: z.string().exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
        userKey: z.string().exactOptional(),
      }),
    )
    .output(GroupsSchema),
  postAdminDirectoryV1Groups: oc
    .route({
      method: 'POST',
      path: '/admin/directory/v1/groups',
      tags: ['groups'],
      description: 'Creates a group.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        adminCreated: z
          .boolean()
          .meta({
            description:
              'Read-only. Value is `true` if this group was created by an administrator rather than a user.',
          })
          .exactOptional(),
        aliases: z
          .array(z.string())
          .meta({
            description:
              "Read-only. The list of a group's alias email addresses. To add, update, or remove a group's aliases, use the `groups.aliases` methods. If edited in a group's POST or PUT request, the edit is ignored.",
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description:
              'An extended description to help users determine the purpose of a group. For example, you can include information about who should join the group, the types of messages to send to the group, links to FAQs about the group, or related groups. Maximum length is `4,096` characters.',
          })
          .exactOptional(),
        directMembersCount: z
          .string()
          .meta({
            description:
              'The number of users that are direct members of the group. If a group is a member (child) of this group (the parent), members of the child group are not counted in the `directMembersCount` property of the parent group.',
          })
          .exactOptional(),
        email: z
          .string()
          .meta({
            description:
              "The group's email address. If your account has multiple domains, select the appropriate domain for the email address. The `email` must be unique. This property is required when creating a group. Group email addresses are subject to the same character usage rules as usernames, see the [help center](https://support.google.com/a/answer/9193374) for details.",
          })
          .exactOptional(),
        etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
        id: z
          .string()
          .meta({
            description:
              "Read-only. The unique ID of a group. A group `id` can be used as a group request URI's `groupKey`.",
          })
          .exactOptional(),
        kind: z
          .string()
          .default('admin#directory#group')
          .meta({
            description:
              'The type of the API resource. For Groups resources, the value is `admin#directory#group`.',
          })
          .exactOptional(),
        name: z.string().meta({ description: "The group's display name." }).exactOptional(),
        nonEditableAliases: z
          .array(z.string())
          .meta({
            description:
              "Read-only. The list of the group's non-editable alias email addresses that are outside of the account's primary domain or subdomains. These are functioning email addresses used by the group. This is a read-only property returned in the API's response for a group. If edited in a group's POST or PUT request, the edit is ignored.",
          })
          .exactOptional(),
      }),
    )
    .output(GroupSchema),
  getAdminDirectoryV1GroupsGroupKey: oc
    .route({
      method: 'GET',
      path: '/admin/directory/v1/groups/{groupKey}',
      tags: ['groups'],
      description: "Retrieves a group's properties.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        groupKey: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(GroupSchema),
  putAdminDirectoryV1GroupsGroupKey: oc
    .route({
      method: 'PUT',
      path: '/admin/directory/v1/groups/{groupKey}',
      tags: ['groups'],
      description: "Updates a group's properties.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        groupKey: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        adminCreated: z
          .boolean()
          .meta({
            description:
              'Read-only. Value is `true` if this group was created by an administrator rather than a user.',
          })
          .exactOptional(),
        aliases: z
          .array(z.string())
          .meta({
            description:
              "Read-only. The list of a group's alias email addresses. To add, update, or remove a group's aliases, use the `groups.aliases` methods. If edited in a group's POST or PUT request, the edit is ignored.",
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description:
              'An extended description to help users determine the purpose of a group. For example, you can include information about who should join the group, the types of messages to send to the group, links to FAQs about the group, or related groups. Maximum length is `4,096` characters.',
          })
          .exactOptional(),
        directMembersCount: z
          .string()
          .meta({
            description:
              'The number of users that are direct members of the group. If a group is a member (child) of this group (the parent), members of the child group are not counted in the `directMembersCount` property of the parent group.',
          })
          .exactOptional(),
        email: z
          .string()
          .meta({
            description:
              "The group's email address. If your account has multiple domains, select the appropriate domain for the email address. The `email` must be unique. This property is required when creating a group. Group email addresses are subject to the same character usage rules as usernames, see the [help center](https://support.google.com/a/answer/9193374) for details.",
          })
          .exactOptional(),
        etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
        id: z
          .string()
          .meta({
            description:
              "Read-only. The unique ID of a group. A group `id` can be used as a group request URI's `groupKey`.",
          })
          .exactOptional(),
        kind: z
          .string()
          .default('admin#directory#group')
          .meta({
            description:
              'The type of the API resource. For Groups resources, the value is `admin#directory#group`.',
          })
          .exactOptional(),
        name: z.string().meta({ description: "The group's display name." }).exactOptional(),
        nonEditableAliases: z
          .array(z.string())
          .meta({
            description:
              "Read-only. The list of the group's non-editable alias email addresses that are outside of the account's primary domain or subdomains. These are functioning email addresses used by the group. This is a read-only property returned in the API's response for a group. If edited in a group's POST or PUT request, the edit is ignored.",
          })
          .exactOptional(),
      }),
    )
    .output(GroupSchema),
  deleteAdminDirectoryV1GroupsGroupKey: oc
    .route({
      method: 'DELETE',
      path: '/admin/directory/v1/groups/{groupKey}',
      tags: ['groups'],
      description: 'Deletes a group.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        groupKey: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
  patchAdminDirectoryV1GroupsGroupKey: oc
    .route({
      method: 'PATCH',
      path: '/admin/directory/v1/groups/{groupKey}',
      tags: ['groups'],
      description:
        "Updates a group's properties. This method supports [patch semantics](/admin-sdk/directory/v1/guides/performance#patch).",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        groupKey: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        adminCreated: z
          .boolean()
          .meta({
            description:
              'Read-only. Value is `true` if this group was created by an administrator rather than a user.',
          })
          .exactOptional(),
        aliases: z
          .array(z.string())
          .meta({
            description:
              "Read-only. The list of a group's alias email addresses. To add, update, or remove a group's aliases, use the `groups.aliases` methods. If edited in a group's POST or PUT request, the edit is ignored.",
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description:
              'An extended description to help users determine the purpose of a group. For example, you can include information about who should join the group, the types of messages to send to the group, links to FAQs about the group, or related groups. Maximum length is `4,096` characters.',
          })
          .exactOptional(),
        directMembersCount: z
          .string()
          .meta({
            description:
              'The number of users that are direct members of the group. If a group is a member (child) of this group (the parent), members of the child group are not counted in the `directMembersCount` property of the parent group.',
          })
          .exactOptional(),
        email: z
          .string()
          .meta({
            description:
              "The group's email address. If your account has multiple domains, select the appropriate domain for the email address. The `email` must be unique. This property is required when creating a group. Group email addresses are subject to the same character usage rules as usernames, see the [help center](https://support.google.com/a/answer/9193374) for details.",
          })
          .exactOptional(),
        etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
        id: z
          .string()
          .meta({
            description:
              "Read-only. The unique ID of a group. A group `id` can be used as a group request URI's `groupKey`.",
          })
          .exactOptional(),
        kind: z
          .string()
          .default('admin#directory#group')
          .meta({
            description:
              'The type of the API resource. For Groups resources, the value is `admin#directory#group`.',
          })
          .exactOptional(),
        name: z.string().meta({ description: "The group's display name." }).exactOptional(),
        nonEditableAliases: z
          .array(z.string())
          .meta({
            description:
              "Read-only. The list of the group's non-editable alias email addresses that are outside of the account's primary domain or subdomains. These are functioning email addresses used by the group. This is a read-only property returned in the API's response for a group. If edited in a group's POST or PUT request, the edit is ignored.",
          })
          .exactOptional(),
      }),
    )
    .output(GroupSchema),
  getAdminDirectoryV1GroupsGroupKeyAliases: oc
    .route({
      method: 'GET',
      path: '/admin/directory/v1/groups/{groupKey}/aliases',
      tags: ['groups'],
      description: 'Lists all aliases for a group.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        groupKey: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(AliasesSchema),
  postAdminDirectoryV1GroupsGroupKeyAliases: oc
    .route({
      method: 'POST',
      path: '/admin/directory/v1/groups/{groupKey}/aliases',
      tags: ['groups'],
      description: 'Adds an alias for the group.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        groupKey: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        alias: z.string().exactOptional(),
        etag: z.string().exactOptional(),
        id: z.string().exactOptional(),
        kind: z.string().default('admin#directory#alias').exactOptional(),
        primaryEmail: z.string().exactOptional(),
      }),
    )
    .output(AliasSchema),
  deleteAdminDirectoryV1GroupsGroupKeyAliasesAlias: oc
    .route({
      method: 'DELETE',
      path: '/admin/directory/v1/groups/{groupKey}/aliases/{alias}',
      tags: ['groups'],
      description: 'Removes an alias.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        groupKey: z.string(),
        alias: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
  getAdminDirectoryV1GroupsGroupKeyHasMemberMemberKey: oc
    .route({
      method: 'GET',
      path: '/admin/directory/v1/groups/{groupKey}/hasMember/{memberKey}',
      tags: ['members'],
      description:
        "Checks whether the given user is a member of the group. Membership can be direct or nested, but if nested, the `memberKey` and `groupKey` must be entities in the same domain or an `Invalid input` error is returned. To check for nested memberships that include entities outside of the group's domain, use the [`checkTransitiveMembership()`](https://cloud.google.com/identity/docs/reference/rest/v1/groups.memberships/checkTransitiveMembership) method in the Cloud Identity Groups API.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        groupKey: z.string(),
        memberKey: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(MembersHasMemberSchema),
  getAdminDirectoryV1GroupsGroupKeyMembers: oc
    .route({
      method: 'GET',
      path: '/admin/directory/v1/groups/{groupKey}/members',
      tags: ['members'],
      description:
        'Retrieves a paginated list of all members in a group. This method times out after 60 minutes. For more information, see [Troubleshoot error codes](https://developers.google.com/admin-sdk/directory/v1/guides/troubleshoot-error-codes).',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        groupKey: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        includeDerivedMembership: z.stringbool().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        roles: z.string().exactOptional(),
      }),
    )
    .output(MembersSchema),
  postAdminDirectoryV1GroupsGroupKeyMembers: oc
    .route({
      method: 'POST',
      path: '/admin/directory/v1/groups/{groupKey}/members',
      tags: ['members'],
      description: 'Adds a user to the specified group.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        groupKey: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        delivery_settings: z
          .string()
          .meta({
            description:
              'Defines mail delivery preferences of member. This field is only supported by `insert`, `update`, and `get` methods.',
          })
          .exactOptional(),
        email: z
          .string()
          .meta({
            description:
              "The member's email address. A member can be a user or another group. This property is required when adding a member to a group. The `email` must be unique and cannot be an alias of another group. If the email address is changed, the API automatically reflects the email address changes.",
          })
          .exactOptional(),
        etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
        id: z
          .string()
          .meta({
            description:
              "The unique ID of the group member. A member `id` can be used as a member request URI's `memberKey`.",
          })
          .exactOptional(),
        kind: z
          .string()
          .default('admin#directory#member')
          .meta({
            description:
              'The type of the API resource. For Members resources, the value is `admin#directory#member`.',
          })
          .exactOptional(),
        role: z
          .string()
          .meta({
            description:
              "The member's role in a group. The API returns an error for cycles in group memberships. For example, if `group1` is a member of `group2`, `group2` cannot be a member of `group1`. For more information about a member's role, see the [administration help center](https://support.google.com/a/answer/167094).",
          })
          .exactOptional(),
        status: z.string().meta({ description: 'Status of member (Immutable)' }).exactOptional(),
        type: z.string().meta({ description: 'The type of group member.' }).exactOptional(),
      }),
    )
    .output(MemberSchema),
  getAdminDirectoryV1GroupsGroupKeyMembersMemberKey: oc
    .route({
      method: 'GET',
      path: '/admin/directory/v1/groups/{groupKey}/members/{memberKey}',
      tags: ['members'],
      description: "Retrieves a group member's properties.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        groupKey: z.string(),
        memberKey: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(MemberSchema),
  putAdminDirectoryV1GroupsGroupKeyMembersMemberKey: oc
    .route({
      method: 'PUT',
      path: '/admin/directory/v1/groups/{groupKey}/members/{memberKey}',
      tags: ['members'],
      description: 'Updates the membership of a user in the specified group.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        groupKey: z.string(),
        memberKey: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        delivery_settings: z
          .string()
          .meta({
            description:
              'Defines mail delivery preferences of member. This field is only supported by `insert`, `update`, and `get` methods.',
          })
          .exactOptional(),
        email: z
          .string()
          .meta({
            description:
              "The member's email address. A member can be a user or another group. This property is required when adding a member to a group. The `email` must be unique and cannot be an alias of another group. If the email address is changed, the API automatically reflects the email address changes.",
          })
          .exactOptional(),
        etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
        id: z
          .string()
          .meta({
            description:
              "The unique ID of the group member. A member `id` can be used as a member request URI's `memberKey`.",
          })
          .exactOptional(),
        kind: z
          .string()
          .default('admin#directory#member')
          .meta({
            description:
              'The type of the API resource. For Members resources, the value is `admin#directory#member`.',
          })
          .exactOptional(),
        role: z
          .string()
          .meta({
            description:
              "The member's role in a group. The API returns an error for cycles in group memberships. For example, if `group1` is a member of `group2`, `group2` cannot be a member of `group1`. For more information about a member's role, see the [administration help center](https://support.google.com/a/answer/167094).",
          })
          .exactOptional(),
        status: z.string().meta({ description: 'Status of member (Immutable)' }).exactOptional(),
        type: z.string().meta({ description: 'The type of group member.' }).exactOptional(),
      }),
    )
    .output(MemberSchema),
  deleteAdminDirectoryV1GroupsGroupKeyMembersMemberKey: oc
    .route({
      method: 'DELETE',
      path: '/admin/directory/v1/groups/{groupKey}/members/{memberKey}',
      tags: ['members'],
      description: 'Removes a member from a group.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        groupKey: z.string(),
        memberKey: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
  patchAdminDirectoryV1GroupsGroupKeyMembersMemberKey: oc
    .route({
      method: 'PATCH',
      path: '/admin/directory/v1/groups/{groupKey}/members/{memberKey}',
      tags: ['members'],
      description:
        'Updates the membership properties of a user in the specified group. This method supports [patch semantics](/admin-sdk/directory/v1/guides/performance#patch).',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        groupKey: z.string(),
        memberKey: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        delivery_settings: z
          .string()
          .meta({
            description:
              'Defines mail delivery preferences of member. This field is only supported by `insert`, `update`, and `get` methods.',
          })
          .exactOptional(),
        email: z
          .string()
          .meta({
            description:
              "The member's email address. A member can be a user or another group. This property is required when adding a member to a group. The `email` must be unique and cannot be an alias of another group. If the email address is changed, the API automatically reflects the email address changes.",
          })
          .exactOptional(),
        etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
        id: z
          .string()
          .meta({
            description:
              "The unique ID of the group member. A member `id` can be used as a member request URI's `memberKey`.",
          })
          .exactOptional(),
        kind: z
          .string()
          .default('admin#directory#member')
          .meta({
            description:
              'The type of the API resource. For Members resources, the value is `admin#directory#member`.',
          })
          .exactOptional(),
        role: z
          .string()
          .meta({
            description:
              "The member's role in a group. The API returns an error for cycles in group memberships. For example, if `group1` is a member of `group2`, `group2` cannot be a member of `group1`. For more information about a member's role, see the [administration help center](https://support.google.com/a/answer/167094).",
          })
          .exactOptional(),
        status: z.string().meta({ description: 'Status of member (Immutable)' }).exactOptional(),
        type: z.string().meta({ description: 'The type of group member.' }).exactOptional(),
      }),
    )
    .output(MemberSchema),
  getAdminDirectoryV1Users: oc
    .route({
      method: 'GET',
      path: '/admin/directory/v1/users',
      tags: ['users'],
      description: 'Retrieves a paginated list of either deleted users or all users in a domain.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customFieldMask: z.string().exactOptional(),
        customer: z.string().exactOptional(),
        domain: z.string().exactOptional(),
        event: z.enum(['add', 'delete', 'makeAdmin', 'undelete', 'update']).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .exactOptional(),
        orderBy: z.enum(['email', 'familyName', 'givenName']).exactOptional(),
        pageToken: z.string().exactOptional(),
        projection: z.enum(['basic', 'custom', 'full']).exactOptional(),
        query: z.string().exactOptional(),
        showDeleted: z.string().exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
        viewType: z.enum(['admin_view', 'domain_public']).exactOptional(),
      }),
    )
    .output(UsersSchema),
  postAdminDirectoryV1Users: oc
    .route({
      method: 'POST',
      path: '/admin/directory/v1/users',
      tags: ['users'],
      description:
        'Creates a user. Mutate calls immediately following user creation might sometimes fail as the user isn\'t fully created due to propagation delay in our backends. Check the error details for the "User creation is not complete" message to see if this is the case. Retrying the calls after some time can help in this case.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resolveConflictAccount: z.stringbool().exactOptional(),
        addresses: z
          .any()
          .meta({
            description:
              "The list of the user's addresses. The maximum allowed data size for this field is 10KB.",
          })
          .exactOptional(),
        agreedToTerms: z
          .boolean()
          .meta({
            description:
              'Output only. This property is `true` if the user has completed an initial login and accepted the Terms of Service agreement.',
            readOnly: true,
          })
          .exactOptional(),
        aliases: z
          .array(z.string())
          .meta({
            description: "Output only. The list of the user's alias email addresses.",
            readOnly: true,
          })
          .exactOptional(),
        archived: z
          .boolean()
          .meta({ description: 'Indicates if user is archived.' })
          .exactOptional(),
        changePasswordAtNextLogin: z
          .boolean()
          .meta({
            description:
              "Indicates if the user is forced to change their password at next login. This setting doesn't apply when [the user signs in via a third-party identity provider](https://support.google.com/a/answer/60224).",
          })
          .exactOptional(),
        creationTime: z.iso
          .datetime({ offset: true })
          .meta({
            description: "User's G Suite account creation time. (Read-only)",
            readOnly: true,
          })
          .exactOptional(),
        customSchemas: z
          .record(z.string(), UserCustomPropertiesSchema)
          .meta({
            description:
              "Custom fields of the user. The key is a `schema_name` and its values are `'field_name': 'field_value'`.",
          })
          .exactOptional(),
        customerId: z
          .string()
          .meta({
            description:
              "Output only. The customer ID to [retrieve all account users](/admin-sdk/directory/v1/guides/manage-users.html#get_all_users). You can use the alias `my_customer` to represent your account's `customerId`. As a reseller administrator, you can use the resold customer account's `customerId`. To get a `customerId`, use the account's primary domain in the `domain` parameter of a [users.list](/admin-sdk/directory/v1/reference/users/list) request.",
            readOnly: true,
          })
          .exactOptional(),
        deletionTime: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        emails: z
          .any()
          .meta({
            description:
              "The list of the user's email addresses. The maximum allowed data size for this field is 10KB. This excludes `publicKeyEncryptionCertificates`.",
          })
          .exactOptional(),
        etag: z
          .string()
          .meta({ description: 'Output only. ETag of the resource.', readOnly: true })
          .exactOptional(),
        externalIds: z
          .any()
          .meta({
            description:
              'The list of external IDs for the user, such as an employee or network ID. The maximum allowed data size for this field is 2KB.',
          })
          .exactOptional(),
        gender: z
          .any()
          .meta({
            description: "The user's gender. The maximum allowed data size for this field is 1KB.",
          })
          .exactOptional(),
        hashFunction: z
          .string()
          .meta({
            description:
              'Stores the hash format of the `password` property. The following `hashFunction` values are allowed: * `MD5` - Accepts simple hex-encoded values. * `SHA-1` - Accepts simple hex-encoded values. * `crypt` - Compliant with the [C crypt library](https://en.wikipedia.org/wiki/Crypt_%28C%29). Supports the DES, MD5 (hash prefix `$1$`), SHA-256 (hash prefix `$5$`), and SHA-512 (hash prefix `$6$`) hash algorithms. If rounds are specified as part of the prefix, they must be 10,000 or fewer.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              "The unique ID for the user. A user `id` can be used as a user request URI's `userKey`.",
          })
          .exactOptional(),
        ims: z
          .any()
          .meta({
            description:
              "The list of the user's Instant Messenger (IM) accounts. A user account can have multiple ims properties. But, only one of these ims properties can be the primary IM contact. The maximum allowed data size for this field is 2KB.",
          })
          .exactOptional(),
        includeInGlobalAddressList: z
          .boolean()
          .meta({
            description:
              "Indicates if the user's profile is visible in the Google Workspace global address list when the contact sharing feature is enabled for the domain. For more information about excluding user profiles, see the [administration help center](https://support.google.com/a/answer/1285988).",
          })
          .exactOptional(),
        ipWhitelisted: z
          .boolean()
          .meta({
            description:
              "If `true`, the user's IP address is subject to a deprecated IP address [`allowlist`](https://support.google.com/a/answer/60752) configuration.",
          })
          .exactOptional(),
        isAdmin: z
          .boolean()
          .meta({
            description:
              'Output only. Indicates a user with super admininistrator privileges. The `isAdmin` property can only be edited in the [Make a user an administrator](/admin-sdk/directory/v1/guides/manage-users.html#make_admin) operation ( [makeAdmin](/admin-sdk/directory/v1/reference/users/makeAdmin.html) method). If edited in the user [insert](/admin-sdk/directory/v1/reference/users/insert.html) or [update](/admin-sdk/directory/v1/reference/users/update.html) methods, the edit is ignored by the API service.',
            readOnly: true,
          })
          .exactOptional(),
        isDelegatedAdmin: z
          .boolean()
          .meta({
            description:
              'Output only. Indicates if the user is a delegated administrator. Delegated administrators are supported by the API but cannot create or undelete users, or make users administrators. These requests are ignored by the API service. Roles and privileges for administrators are assigned using the [Admin console](https://support.google.com/a/answer/33325).',
            readOnly: true,
          })
          .exactOptional(),
        isEnforcedIn2Sv: z
          .boolean()
          .meta({
            description: 'Output only. Is 2-step verification enforced (Read-only)',
            readOnly: true,
          })
          .exactOptional(),
        isEnrolledIn2Sv: z
          .boolean()
          .meta({
            description: 'Output only. Is enrolled in 2-step verification (Read-only)',
            readOnly: true,
          })
          .exactOptional(),
        isMailboxSetup: z
          .boolean()
          .meta({
            description:
              "Output only. Indicates if the user's Google mailbox is created. This property is only applicable if the user has been assigned a Gmail license.",
            readOnly: true,
          })
          .exactOptional(),
        keywords: z
          .any()
          .meta({
            description:
              "The list of the user's keywords. The maximum allowed data size for this field is 1KB.",
          })
          .exactOptional(),
        kind: z
          .string()
          .default('admin#directory#user')
          .meta({
            description:
              'Output only. The type of the API resource. For Users resources, the value is `admin#directory#user`.',
            readOnly: true,
          })
          .exactOptional(),
        languages: z
          .any()
          .meta({
            description:
              "The user's languages. The maximum allowed data size for this field is 1KB.",
          })
          .exactOptional(),
        lastLoginTime: z.iso
          .datetime({ offset: true })
          .meta({ description: "User's last login time. (Read-only)", readOnly: true })
          .exactOptional(),
        locations: z
          .any()
          .meta({
            description:
              "The user's locations. The maximum allowed data size for this field is 10KB.",
          })
          .exactOptional(),
        name: UserNameSchema.exactOptional(),
        nonEditableAliases: z
          .array(z.string())
          .meta({
            description:
              "Output only. The list of the user's non-editable alias email addresses. These are typically outside the account's primary domain or sub-domain.",
            readOnly: true,
          })
          .exactOptional(),
        notes: z.any().meta({ description: 'Notes for the user.' }).exactOptional(),
        orgUnitPath: z
          .string()
          .meta({
            description:
              'The full path of the parent organization associated with the user. If the parent organization is the top-level, it is represented as a forward slash (`/`).',
          })
          .exactOptional(),
        organizations: z
          .any()
          .meta({
            description:
              'The list of organizations the user belongs to. The maximum allowed data size for this field is 10KB.',
          })
          .exactOptional(),
        password: z.string().meta({ description: "User's password" }).exactOptional(),
        phones: z
          .any()
          .meta({
            description:
              "The list of the user's phone numbers. The maximum allowed data size for this field is 1KB.",
          })
          .exactOptional(),
        posixAccounts: z
          .any()
          .meta({
            description:
              'The list of [POSIX](https://www.opengroup.org/austin/papers/posix_faq.html) account information for the user.',
          })
          .exactOptional(),
        primaryEmail: z
          .string()
          .meta({
            description:
              "The user's primary email address. This property is required in a request to create a user account. The `primaryEmail` must be unique and cannot be an alias of another user.",
          })
          .exactOptional(),
        recoveryEmail: z
          .string()
          .meta({ description: 'Recovery email of the user.' })
          .exactOptional(),
        recoveryPhone: z
          .string()
          .meta({
            description:
              'Recovery phone of the user. The phone number must be in the E.164 format, starting with the plus sign (+). Example: *+16506661212*.',
          })
          .exactOptional(),
        relations: z
          .any()
          .meta({
            description:
              "The list of the user's relationships to other users. The maximum allowed data size for this field is 2KB.",
          })
          .exactOptional(),
        sshPublicKeys: z.any().meta({ description: 'A list of SSH public keys.' }).exactOptional(),
        suspended: z
          .boolean()
          .meta({ description: 'Indicates if user is suspended.' })
          .exactOptional(),
        suspensionReason: z
          .string()
          .meta({
            description:
              'Output only. Has the reason a user account is suspended either by the administrator or by Google at the time of suspension. The property is returned only if the `suspended` property is `true`.',
            readOnly: true,
          })
          .exactOptional(),
        thumbnailPhotoEtag: z
          .string()
          .meta({
            description: "Output only. ETag of the user's photo (Read-only)",
            readOnly: true,
          })
          .exactOptional(),
        thumbnailPhotoUrl: z
          .string()
          .meta({
            description:
              "Output only. The URL of the user's profile photo. The URL might be temporary or private.",
            readOnly: true,
          })
          .exactOptional(),
        websites: z
          .any()
          .meta({
            description:
              "The user's websites. The maximum allowed data size for this field is 2KB.",
          })
          .exactOptional(),
      }),
    )
    .output(UserSchema),
  postAdminDirectoryV1UsersWatch: oc
    .route({
      method: 'POST',
      path: '/admin/directory/v1/users/watch',
      tags: ['users'],
      description: 'Watches for changes in users list.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customFieldMask: z.string().exactOptional(),
        customer: z.string().exactOptional(),
        domain: z.string().exactOptional(),
        event: z.enum(['add', 'delete', 'makeAdmin', 'undelete', 'update']).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .exactOptional(),
        orderBy: z.enum(['email', 'familyName', 'givenName']).exactOptional(),
        pageToken: z.string().exactOptional(),
        projection: z.enum(['basic', 'custom', 'full']).exactOptional(),
        query: z.string().exactOptional(),
        showDeleted: z.string().exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
        viewType: z.enum(['admin_view', 'domain_public']).exactOptional(),
        address: z
          .string()
          .meta({ description: 'The address where notifications are delivered for this channel.' })
          .exactOptional(),
        expiration: z
          .string()
          .meta({
            description:
              'Date and time of notification channel expiration, expressed as a Unix timestamp, in milliseconds. Optional.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'A UUID or similar unique string that identifies this channel.' })
          .exactOptional(),
        kind: z
          .string()
          .default('api#channel')
          .meta({
            description:
              'Identifies this as a notification channel used to watch for changes to a resource, which is `api#channel`.',
          })
          .exactOptional(),
        params: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Additional parameters controlling delivery channel behavior. Optional. For example, `params.ttl` specifies the time-to-live in seconds for the notification channel, where the default is 2 hours and the maximum TTL is 2 days.',
          })
          .exactOptional(),
        payload: z
          .boolean()
          .meta({ description: 'A Boolean value to indicate whether payload is wanted. Optional.' })
          .exactOptional(),
        resourceId: z
          .string()
          .meta({
            description:
              'An opaque ID that identifies the resource being watched on this channel. Stable across different API versions.',
          })
          .exactOptional(),
        resourceUri: z
          .string()
          .meta({ description: 'A version-specific identifier for the watched resource.' })
          .exactOptional(),
        token: z
          .string()
          .meta({
            description:
              'An arbitrary string delivered to the target address with each notification delivered over this channel. Optional.',
          })
          .exactOptional(),
        type: z
          .string()
          .meta({ description: 'The type of delivery mechanism used for this channel.' })
          .exactOptional(),
      }),
    )
    .output(ChannelSchema),
  getAdminDirectoryV1UsersUserKey: oc
    .route({
      method: 'GET',
      path: '/admin/directory/v1/users/{userKey}',
      tags: ['users'],
      description: 'Retrieves a user.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        userKey: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customFieldMask: z.string().exactOptional(),
        projection: z.enum(['basic', 'custom', 'full']).exactOptional(),
        viewType: z.enum(['admin_view', 'domain_public']).exactOptional(),
      }),
    )
    .output(UserSchema),
  putAdminDirectoryV1UsersUserKey: oc
    .route({
      method: 'PUT',
      path: '/admin/directory/v1/users/{userKey}',
      tags: ['users'],
      description:
        "Updates a user. This method supports patch semantics, meaning that you only need to include the fields you wish to update. Fields that are not present in the request will be preserved, and fields set to `null` will be cleared. For repeating fields that contain arrays, individual items in the array can't be patched piecemeal; they must be supplied in the request body with the desired values for all items. See the [user accounts guide](https://developers.google.com/admin-sdk/directory/v1/guides/manage-users#update_user) for more information.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        userKey: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        addresses: z
          .any()
          .meta({
            description:
              "The list of the user's addresses. The maximum allowed data size for this field is 10KB.",
          })
          .exactOptional(),
        agreedToTerms: z
          .boolean()
          .meta({
            description:
              'Output only. This property is `true` if the user has completed an initial login and accepted the Terms of Service agreement.',
            readOnly: true,
          })
          .exactOptional(),
        aliases: z
          .array(z.string())
          .meta({
            description: "Output only. The list of the user's alias email addresses.",
            readOnly: true,
          })
          .exactOptional(),
        archived: z
          .boolean()
          .meta({ description: 'Indicates if user is archived.' })
          .exactOptional(),
        changePasswordAtNextLogin: z
          .boolean()
          .meta({
            description:
              "Indicates if the user is forced to change their password at next login. This setting doesn't apply when [the user signs in via a third-party identity provider](https://support.google.com/a/answer/60224).",
          })
          .exactOptional(),
        creationTime: z.iso
          .datetime({ offset: true })
          .meta({
            description: "User's G Suite account creation time. (Read-only)",
            readOnly: true,
          })
          .exactOptional(),
        customSchemas: z
          .record(z.string(), UserCustomPropertiesSchema)
          .meta({
            description:
              "Custom fields of the user. The key is a `schema_name` and its values are `'field_name': 'field_value'`.",
          })
          .exactOptional(),
        customerId: z
          .string()
          .meta({
            description:
              "Output only. The customer ID to [retrieve all account users](/admin-sdk/directory/v1/guides/manage-users.html#get_all_users). You can use the alias `my_customer` to represent your account's `customerId`. As a reseller administrator, you can use the resold customer account's `customerId`. To get a `customerId`, use the account's primary domain in the `domain` parameter of a [users.list](/admin-sdk/directory/v1/reference/users/list) request.",
            readOnly: true,
          })
          .exactOptional(),
        deletionTime: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        emails: z
          .any()
          .meta({
            description:
              "The list of the user's email addresses. The maximum allowed data size for this field is 10KB. This excludes `publicKeyEncryptionCertificates`.",
          })
          .exactOptional(),
        etag: z
          .string()
          .meta({ description: 'Output only. ETag of the resource.', readOnly: true })
          .exactOptional(),
        externalIds: z
          .any()
          .meta({
            description:
              'The list of external IDs for the user, such as an employee or network ID. The maximum allowed data size for this field is 2KB.',
          })
          .exactOptional(),
        gender: z
          .any()
          .meta({
            description: "The user's gender. The maximum allowed data size for this field is 1KB.",
          })
          .exactOptional(),
        hashFunction: z
          .string()
          .meta({
            description:
              'Stores the hash format of the `password` property. The following `hashFunction` values are allowed: * `MD5` - Accepts simple hex-encoded values. * `SHA-1` - Accepts simple hex-encoded values. * `crypt` - Compliant with the [C crypt library](https://en.wikipedia.org/wiki/Crypt_%28C%29). Supports the DES, MD5 (hash prefix `$1$`), SHA-256 (hash prefix `$5$`), and SHA-512 (hash prefix `$6$`) hash algorithms. If rounds are specified as part of the prefix, they must be 10,000 or fewer.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              "The unique ID for the user. A user `id` can be used as a user request URI's `userKey`.",
          })
          .exactOptional(),
        ims: z
          .any()
          .meta({
            description:
              "The list of the user's Instant Messenger (IM) accounts. A user account can have multiple ims properties. But, only one of these ims properties can be the primary IM contact. The maximum allowed data size for this field is 2KB.",
          })
          .exactOptional(),
        includeInGlobalAddressList: z
          .boolean()
          .meta({
            description:
              "Indicates if the user's profile is visible in the Google Workspace global address list when the contact sharing feature is enabled for the domain. For more information about excluding user profiles, see the [administration help center](https://support.google.com/a/answer/1285988).",
          })
          .exactOptional(),
        ipWhitelisted: z
          .boolean()
          .meta({
            description:
              "If `true`, the user's IP address is subject to a deprecated IP address [`allowlist`](https://support.google.com/a/answer/60752) configuration.",
          })
          .exactOptional(),
        isAdmin: z
          .boolean()
          .meta({
            description:
              'Output only. Indicates a user with super admininistrator privileges. The `isAdmin` property can only be edited in the [Make a user an administrator](/admin-sdk/directory/v1/guides/manage-users.html#make_admin) operation ( [makeAdmin](/admin-sdk/directory/v1/reference/users/makeAdmin.html) method). If edited in the user [insert](/admin-sdk/directory/v1/reference/users/insert.html) or [update](/admin-sdk/directory/v1/reference/users/update.html) methods, the edit is ignored by the API service.',
            readOnly: true,
          })
          .exactOptional(),
        isDelegatedAdmin: z
          .boolean()
          .meta({
            description:
              'Output only. Indicates if the user is a delegated administrator. Delegated administrators are supported by the API but cannot create or undelete users, or make users administrators. These requests are ignored by the API service. Roles and privileges for administrators are assigned using the [Admin console](https://support.google.com/a/answer/33325).',
            readOnly: true,
          })
          .exactOptional(),
        isEnforcedIn2Sv: z
          .boolean()
          .meta({
            description: 'Output only. Is 2-step verification enforced (Read-only)',
            readOnly: true,
          })
          .exactOptional(),
        isEnrolledIn2Sv: z
          .boolean()
          .meta({
            description: 'Output only. Is enrolled in 2-step verification (Read-only)',
            readOnly: true,
          })
          .exactOptional(),
        isMailboxSetup: z
          .boolean()
          .meta({
            description:
              "Output only. Indicates if the user's Google mailbox is created. This property is only applicable if the user has been assigned a Gmail license.",
            readOnly: true,
          })
          .exactOptional(),
        keywords: z
          .any()
          .meta({
            description:
              "The list of the user's keywords. The maximum allowed data size for this field is 1KB.",
          })
          .exactOptional(),
        kind: z
          .string()
          .default('admin#directory#user')
          .meta({
            description:
              'Output only. The type of the API resource. For Users resources, the value is `admin#directory#user`.',
            readOnly: true,
          })
          .exactOptional(),
        languages: z
          .any()
          .meta({
            description:
              "The user's languages. The maximum allowed data size for this field is 1KB.",
          })
          .exactOptional(),
        lastLoginTime: z.iso
          .datetime({ offset: true })
          .meta({ description: "User's last login time. (Read-only)", readOnly: true })
          .exactOptional(),
        locations: z
          .any()
          .meta({
            description:
              "The user's locations. The maximum allowed data size for this field is 10KB.",
          })
          .exactOptional(),
        name: UserNameSchema.exactOptional(),
        nonEditableAliases: z
          .array(z.string())
          .meta({
            description:
              "Output only. The list of the user's non-editable alias email addresses. These are typically outside the account's primary domain or sub-domain.",
            readOnly: true,
          })
          .exactOptional(),
        notes: z.any().meta({ description: 'Notes for the user.' }).exactOptional(),
        orgUnitPath: z
          .string()
          .meta({
            description:
              'The full path of the parent organization associated with the user. If the parent organization is the top-level, it is represented as a forward slash (`/`).',
          })
          .exactOptional(),
        organizations: z
          .any()
          .meta({
            description:
              'The list of organizations the user belongs to. The maximum allowed data size for this field is 10KB.',
          })
          .exactOptional(),
        password: z.string().meta({ description: "User's password" }).exactOptional(),
        phones: z
          .any()
          .meta({
            description:
              "The list of the user's phone numbers. The maximum allowed data size for this field is 1KB.",
          })
          .exactOptional(),
        posixAccounts: z
          .any()
          .meta({
            description:
              'The list of [POSIX](https://www.opengroup.org/austin/papers/posix_faq.html) account information for the user.',
          })
          .exactOptional(),
        primaryEmail: z
          .string()
          .meta({
            description:
              "The user's primary email address. This property is required in a request to create a user account. The `primaryEmail` must be unique and cannot be an alias of another user.",
          })
          .exactOptional(),
        recoveryEmail: z
          .string()
          .meta({ description: 'Recovery email of the user.' })
          .exactOptional(),
        recoveryPhone: z
          .string()
          .meta({
            description:
              'Recovery phone of the user. The phone number must be in the E.164 format, starting with the plus sign (+). Example: *+16506661212*.',
          })
          .exactOptional(),
        relations: z
          .any()
          .meta({
            description:
              "The list of the user's relationships to other users. The maximum allowed data size for this field is 2KB.",
          })
          .exactOptional(),
        sshPublicKeys: z.any().meta({ description: 'A list of SSH public keys.' }).exactOptional(),
        suspended: z
          .boolean()
          .meta({ description: 'Indicates if user is suspended.' })
          .exactOptional(),
        suspensionReason: z
          .string()
          .meta({
            description:
              'Output only. Has the reason a user account is suspended either by the administrator or by Google at the time of suspension. The property is returned only if the `suspended` property is `true`.',
            readOnly: true,
          })
          .exactOptional(),
        thumbnailPhotoEtag: z
          .string()
          .meta({
            description: "Output only. ETag of the user's photo (Read-only)",
            readOnly: true,
          })
          .exactOptional(),
        thumbnailPhotoUrl: z
          .string()
          .meta({
            description:
              "Output only. The URL of the user's profile photo. The URL might be temporary or private.",
            readOnly: true,
          })
          .exactOptional(),
        websites: z
          .any()
          .meta({
            description:
              "The user's websites. The maximum allowed data size for this field is 2KB.",
          })
          .exactOptional(),
      }),
    )
    .output(UserSchema),
  deleteAdminDirectoryV1UsersUserKey: oc
    .route({
      method: 'DELETE',
      path: '/admin/directory/v1/users/{userKey}',
      tags: ['users'],
      description: 'Deletes a user.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        userKey: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
  patchAdminDirectoryV1UsersUserKey: oc
    .route({
      method: 'PATCH',
      path: '/admin/directory/v1/users/{userKey}',
      tags: ['users'],
      description:
        "Updates a user using patch semantics. The update method should be used instead, because it also supports patch semantics and has better performance. If you're mapping an external identity to a Google identity, use the [`update`](https://developers.google.com/admin-sdk/directory/v1/reference/users/update) method instead of the `patch` method. This method is unable to clear fields that contain repeated objects (`addresses`, `phones`, etc). Use the update method instead.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        userKey: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        addresses: z
          .any()
          .meta({
            description:
              "The list of the user's addresses. The maximum allowed data size for this field is 10KB.",
          })
          .exactOptional(),
        agreedToTerms: z
          .boolean()
          .meta({
            description:
              'Output only. This property is `true` if the user has completed an initial login and accepted the Terms of Service agreement.',
            readOnly: true,
          })
          .exactOptional(),
        aliases: z
          .array(z.string())
          .meta({
            description: "Output only. The list of the user's alias email addresses.",
            readOnly: true,
          })
          .exactOptional(),
        archived: z
          .boolean()
          .meta({ description: 'Indicates if user is archived.' })
          .exactOptional(),
        changePasswordAtNextLogin: z
          .boolean()
          .meta({
            description:
              "Indicates if the user is forced to change their password at next login. This setting doesn't apply when [the user signs in via a third-party identity provider](https://support.google.com/a/answer/60224).",
          })
          .exactOptional(),
        creationTime: z.iso
          .datetime({ offset: true })
          .meta({
            description: "User's G Suite account creation time. (Read-only)",
            readOnly: true,
          })
          .exactOptional(),
        customSchemas: z
          .record(z.string(), UserCustomPropertiesSchema)
          .meta({
            description:
              "Custom fields of the user. The key is a `schema_name` and its values are `'field_name': 'field_value'`.",
          })
          .exactOptional(),
        customerId: z
          .string()
          .meta({
            description:
              "Output only. The customer ID to [retrieve all account users](/admin-sdk/directory/v1/guides/manage-users.html#get_all_users). You can use the alias `my_customer` to represent your account's `customerId`. As a reseller administrator, you can use the resold customer account's `customerId`. To get a `customerId`, use the account's primary domain in the `domain` parameter of a [users.list](/admin-sdk/directory/v1/reference/users/list) request.",
            readOnly: true,
          })
          .exactOptional(),
        deletionTime: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        emails: z
          .any()
          .meta({
            description:
              "The list of the user's email addresses. The maximum allowed data size for this field is 10KB. This excludes `publicKeyEncryptionCertificates`.",
          })
          .exactOptional(),
        etag: z
          .string()
          .meta({ description: 'Output only. ETag of the resource.', readOnly: true })
          .exactOptional(),
        externalIds: z
          .any()
          .meta({
            description:
              'The list of external IDs for the user, such as an employee or network ID. The maximum allowed data size for this field is 2KB.',
          })
          .exactOptional(),
        gender: z
          .any()
          .meta({
            description: "The user's gender. The maximum allowed data size for this field is 1KB.",
          })
          .exactOptional(),
        hashFunction: z
          .string()
          .meta({
            description:
              'Stores the hash format of the `password` property. The following `hashFunction` values are allowed: * `MD5` - Accepts simple hex-encoded values. * `SHA-1` - Accepts simple hex-encoded values. * `crypt` - Compliant with the [C crypt library](https://en.wikipedia.org/wiki/Crypt_%28C%29). Supports the DES, MD5 (hash prefix `$1$`), SHA-256 (hash prefix `$5$`), and SHA-512 (hash prefix `$6$`) hash algorithms. If rounds are specified as part of the prefix, they must be 10,000 or fewer.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              "The unique ID for the user. A user `id` can be used as a user request URI's `userKey`.",
          })
          .exactOptional(),
        ims: z
          .any()
          .meta({
            description:
              "The list of the user's Instant Messenger (IM) accounts. A user account can have multiple ims properties. But, only one of these ims properties can be the primary IM contact. The maximum allowed data size for this field is 2KB.",
          })
          .exactOptional(),
        includeInGlobalAddressList: z
          .boolean()
          .meta({
            description:
              "Indicates if the user's profile is visible in the Google Workspace global address list when the contact sharing feature is enabled for the domain. For more information about excluding user profiles, see the [administration help center](https://support.google.com/a/answer/1285988).",
          })
          .exactOptional(),
        ipWhitelisted: z
          .boolean()
          .meta({
            description:
              "If `true`, the user's IP address is subject to a deprecated IP address [`allowlist`](https://support.google.com/a/answer/60752) configuration.",
          })
          .exactOptional(),
        isAdmin: z
          .boolean()
          .meta({
            description:
              'Output only. Indicates a user with super admininistrator privileges. The `isAdmin` property can only be edited in the [Make a user an administrator](/admin-sdk/directory/v1/guides/manage-users.html#make_admin) operation ( [makeAdmin](/admin-sdk/directory/v1/reference/users/makeAdmin.html) method). If edited in the user [insert](/admin-sdk/directory/v1/reference/users/insert.html) or [update](/admin-sdk/directory/v1/reference/users/update.html) methods, the edit is ignored by the API service.',
            readOnly: true,
          })
          .exactOptional(),
        isDelegatedAdmin: z
          .boolean()
          .meta({
            description:
              'Output only. Indicates if the user is a delegated administrator. Delegated administrators are supported by the API but cannot create or undelete users, or make users administrators. These requests are ignored by the API service. Roles and privileges for administrators are assigned using the [Admin console](https://support.google.com/a/answer/33325).',
            readOnly: true,
          })
          .exactOptional(),
        isEnforcedIn2Sv: z
          .boolean()
          .meta({
            description: 'Output only. Is 2-step verification enforced (Read-only)',
            readOnly: true,
          })
          .exactOptional(),
        isEnrolledIn2Sv: z
          .boolean()
          .meta({
            description: 'Output only. Is enrolled in 2-step verification (Read-only)',
            readOnly: true,
          })
          .exactOptional(),
        isMailboxSetup: z
          .boolean()
          .meta({
            description:
              "Output only. Indicates if the user's Google mailbox is created. This property is only applicable if the user has been assigned a Gmail license.",
            readOnly: true,
          })
          .exactOptional(),
        keywords: z
          .any()
          .meta({
            description:
              "The list of the user's keywords. The maximum allowed data size for this field is 1KB.",
          })
          .exactOptional(),
        kind: z
          .string()
          .default('admin#directory#user')
          .meta({
            description:
              'Output only. The type of the API resource. For Users resources, the value is `admin#directory#user`.',
            readOnly: true,
          })
          .exactOptional(),
        languages: z
          .any()
          .meta({
            description:
              "The user's languages. The maximum allowed data size for this field is 1KB.",
          })
          .exactOptional(),
        lastLoginTime: z.iso
          .datetime({ offset: true })
          .meta({ description: "User's last login time. (Read-only)", readOnly: true })
          .exactOptional(),
        locations: z
          .any()
          .meta({
            description:
              "The user's locations. The maximum allowed data size for this field is 10KB.",
          })
          .exactOptional(),
        name: UserNameSchema.exactOptional(),
        nonEditableAliases: z
          .array(z.string())
          .meta({
            description:
              "Output only. The list of the user's non-editable alias email addresses. These are typically outside the account's primary domain or sub-domain.",
            readOnly: true,
          })
          .exactOptional(),
        notes: z.any().meta({ description: 'Notes for the user.' }).exactOptional(),
        orgUnitPath: z
          .string()
          .meta({
            description:
              'The full path of the parent organization associated with the user. If the parent organization is the top-level, it is represented as a forward slash (`/`).',
          })
          .exactOptional(),
        organizations: z
          .any()
          .meta({
            description:
              'The list of organizations the user belongs to. The maximum allowed data size for this field is 10KB.',
          })
          .exactOptional(),
        password: z.string().meta({ description: "User's password" }).exactOptional(),
        phones: z
          .any()
          .meta({
            description:
              "The list of the user's phone numbers. The maximum allowed data size for this field is 1KB.",
          })
          .exactOptional(),
        posixAccounts: z
          .any()
          .meta({
            description:
              'The list of [POSIX](https://www.opengroup.org/austin/papers/posix_faq.html) account information for the user.',
          })
          .exactOptional(),
        primaryEmail: z
          .string()
          .meta({
            description:
              "The user's primary email address. This property is required in a request to create a user account. The `primaryEmail` must be unique and cannot be an alias of another user.",
          })
          .exactOptional(),
        recoveryEmail: z
          .string()
          .meta({ description: 'Recovery email of the user.' })
          .exactOptional(),
        recoveryPhone: z
          .string()
          .meta({
            description:
              'Recovery phone of the user. The phone number must be in the E.164 format, starting with the plus sign (+). Example: *+16506661212*.',
          })
          .exactOptional(),
        relations: z
          .any()
          .meta({
            description:
              "The list of the user's relationships to other users. The maximum allowed data size for this field is 2KB.",
          })
          .exactOptional(),
        sshPublicKeys: z.any().meta({ description: 'A list of SSH public keys.' }).exactOptional(),
        suspended: z
          .boolean()
          .meta({ description: 'Indicates if user is suspended.' })
          .exactOptional(),
        suspensionReason: z
          .string()
          .meta({
            description:
              'Output only. Has the reason a user account is suspended either by the administrator or by Google at the time of suspension. The property is returned only if the `suspended` property is `true`.',
            readOnly: true,
          })
          .exactOptional(),
        thumbnailPhotoEtag: z
          .string()
          .meta({
            description: "Output only. ETag of the user's photo (Read-only)",
            readOnly: true,
          })
          .exactOptional(),
        thumbnailPhotoUrl: z
          .string()
          .meta({
            description:
              "Output only. The URL of the user's profile photo. The URL might be temporary or private.",
            readOnly: true,
          })
          .exactOptional(),
        websites: z
          .any()
          .meta({
            description:
              "The user's websites. The maximum allowed data size for this field is 2KB.",
          })
          .exactOptional(),
      }),
    )
    .output(UserSchema),
  getAdminDirectoryV1UsersUserKeyAliases: oc
    .route({
      method: 'GET',
      path: '/admin/directory/v1/users/{userKey}/aliases',
      tags: ['users'],
      description: 'Lists all aliases for a user.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        userKey: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        event: z.enum(['add', 'delete']).exactOptional(),
      }),
    )
    .output(AliasesSchema),
  postAdminDirectoryV1UsersUserKeyAliases: oc
    .route({
      method: 'POST',
      path: '/admin/directory/v1/users/{userKey}/aliases',
      tags: ['users'],
      description: 'Adds an alias.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        userKey: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        alias: z.string().exactOptional(),
        etag: z.string().exactOptional(),
        id: z.string().exactOptional(),
        kind: z.string().default('admin#directory#alias').exactOptional(),
        primaryEmail: z.string().exactOptional(),
      }),
    )
    .output(AliasSchema),
  postAdminDirectoryV1UsersUserKeyAliasesWatch: oc
    .route({
      method: 'POST',
      path: '/admin/directory/v1/users/{userKey}/aliases/watch',
      tags: ['users'],
      description: 'Watches for changes in users list.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        userKey: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        event: z.enum(['add', 'delete']).exactOptional(),
        address: z
          .string()
          .meta({ description: 'The address where notifications are delivered for this channel.' })
          .exactOptional(),
        expiration: z
          .string()
          .meta({
            description:
              'Date and time of notification channel expiration, expressed as a Unix timestamp, in milliseconds. Optional.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'A UUID or similar unique string that identifies this channel.' })
          .exactOptional(),
        kind: z
          .string()
          .default('api#channel')
          .meta({
            description:
              'Identifies this as a notification channel used to watch for changes to a resource, which is `api#channel`.',
          })
          .exactOptional(),
        params: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Additional parameters controlling delivery channel behavior. Optional. For example, `params.ttl` specifies the time-to-live in seconds for the notification channel, where the default is 2 hours and the maximum TTL is 2 days.',
          })
          .exactOptional(),
        payload: z
          .boolean()
          .meta({ description: 'A Boolean value to indicate whether payload is wanted. Optional.' })
          .exactOptional(),
        resourceId: z
          .string()
          .meta({
            description:
              'An opaque ID that identifies the resource being watched on this channel. Stable across different API versions.',
          })
          .exactOptional(),
        resourceUri: z
          .string()
          .meta({ description: 'A version-specific identifier for the watched resource.' })
          .exactOptional(),
        token: z
          .string()
          .meta({
            description:
              'An arbitrary string delivered to the target address with each notification delivered over this channel. Optional.',
          })
          .exactOptional(),
        type: z
          .string()
          .meta({ description: 'The type of delivery mechanism used for this channel.' })
          .exactOptional(),
      }),
    )
    .output(ChannelSchema),
  deleteAdminDirectoryV1UsersUserKeyAliasesAlias: oc
    .route({
      method: 'DELETE',
      path: '/admin/directory/v1/users/{userKey}/aliases/{alias}',
      tags: ['users'],
      description: 'Removes an alias.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        userKey: z.string(),
        alias: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
  getAdminDirectoryV1UsersUserKeyAsps: oc
    .route({
      method: 'GET',
      path: '/admin/directory/v1/users/{userKey}/asps',
      tags: ['asps'],
      description: 'Lists the ASPs issued by a user.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        userKey: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(AspsSchema),
  getAdminDirectoryV1UsersUserKeyAspsCodeId: oc
    .route({
      method: 'GET',
      path: '/admin/directory/v1/users/{userKey}/asps/{codeId}',
      tags: ['asps'],
      description: 'Gets information about an ASP issued by a user.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        userKey: z.string(),
        codeId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(AspSchema),
  deleteAdminDirectoryV1UsersUserKeyAspsCodeId: oc
    .route({
      method: 'DELETE',
      path: '/admin/directory/v1/users/{userKey}/asps/{codeId}',
      tags: ['asps'],
      description: 'Deletes an ASP issued by a user.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        userKey: z.string(),
        codeId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
  postAdminDirectoryV1UsersUserKeyMakeAdmin: oc
    .route({
      method: 'POST',
      path: '/admin/directory/v1/users/{userKey}/makeAdmin',
      tags: ['users'],
      description: 'Makes a user a super administrator.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        userKey: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        status: z
          .boolean()
          .meta({ description: 'Indicates the administrator status of the user.' })
          .exactOptional(),
      }),
    ),
  getAdminDirectoryV1UsersUserKeyPhotosThumbnail: oc
    .route({
      method: 'GET',
      path: '/admin/directory/v1/users/{userKey}/photos/thumbnail',
      tags: ['users'],
      description: "Retrieves the user's photo.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        userKey: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(UserPhotoSchema),
  putAdminDirectoryV1UsersUserKeyPhotosThumbnail: oc
    .route({
      method: 'PUT',
      path: '/admin/directory/v1/users/{userKey}/photos/thumbnail',
      tags: ['users'],
      description: 'Adds a photo for the user.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        userKey: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
        height: z.int32().meta({ description: 'Height of the photo in pixels.' }).exactOptional(),
        id: z
          .string()
          .meta({ description: 'The ID the API uses to uniquely identify the user.' })
          .exactOptional(),
        kind: z
          .string()
          .default('admin#directory#user#photo')
          .meta({
            description:
              'The type of the API resource. For Photo resources, this is `admin#directory#user#photo`.',
          })
          .exactOptional(),
        mimeType: z
          .string()
          .meta({
            description:
              'The MIME type of the photo. Allowed values are `JPEG`, `PNG`, `GIF`, `BMP`, `TIFF`, and web-safe base64 encoding.',
          })
          .exactOptional(),
        photoData: z
          .string()
          .meta({
            description:
              "The user photo's upload data in [web-safe Base64](https://en.wikipedia.org/wiki/Base64#URL_applications) format in bytes. This means: * The slash (/) character is replaced with the underscore (_) character. * The plus sign (+) character is replaced with the hyphen (-) character. * The equals sign (=) character is replaced with the asterisk (*). * For padding, the period (.) character is used instead of the RFC-4648 baseURL definition which uses the equals sign (=) for padding. This is done to simplify URL-parsing. * Whatever the size of the photo being uploaded, the API downsizes it to 96x96 pixels.",
          })
          .exactOptional(),
        primaryEmail: z
          .string()
          .meta({ description: "The user's primary email address." })
          .exactOptional(),
        width: z.int32().meta({ description: 'Width of the photo in pixels.' }).exactOptional(),
      }),
    )
    .output(UserPhotoSchema),
  deleteAdminDirectoryV1UsersUserKeyPhotosThumbnail: oc
    .route({
      method: 'DELETE',
      path: '/admin/directory/v1/users/{userKey}/photos/thumbnail',
      tags: ['users'],
      description: "Removes the user's photo.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        userKey: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
  patchAdminDirectoryV1UsersUserKeyPhotosThumbnail: oc
    .route({
      method: 'PATCH',
      path: '/admin/directory/v1/users/{userKey}/photos/thumbnail',
      tags: ['users'],
      description:
        'Adds a photo for the user. This method supports [patch semantics](/admin-sdk/directory/v1/guides/performance#patch).',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        userKey: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        etag: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
        height: z.int32().meta({ description: 'Height of the photo in pixels.' }).exactOptional(),
        id: z
          .string()
          .meta({ description: 'The ID the API uses to uniquely identify the user.' })
          .exactOptional(),
        kind: z
          .string()
          .default('admin#directory#user#photo')
          .meta({
            description:
              'The type of the API resource. For Photo resources, this is `admin#directory#user#photo`.',
          })
          .exactOptional(),
        mimeType: z
          .string()
          .meta({
            description:
              'The MIME type of the photo. Allowed values are `JPEG`, `PNG`, `GIF`, `BMP`, `TIFF`, and web-safe base64 encoding.',
          })
          .exactOptional(),
        photoData: z
          .string()
          .meta({
            description:
              "The user photo's upload data in [web-safe Base64](https://en.wikipedia.org/wiki/Base64#URL_applications) format in bytes. This means: * The slash (/) character is replaced with the underscore (_) character. * The plus sign (+) character is replaced with the hyphen (-) character. * The equals sign (=) character is replaced with the asterisk (*). * For padding, the period (.) character is used instead of the RFC-4648 baseURL definition which uses the equals sign (=) for padding. This is done to simplify URL-parsing. * Whatever the size of the photo being uploaded, the API downsizes it to 96x96 pixels.",
          })
          .exactOptional(),
        primaryEmail: z
          .string()
          .meta({ description: "The user's primary email address." })
          .exactOptional(),
        width: z.int32().meta({ description: 'Width of the photo in pixels.' }).exactOptional(),
      }),
    )
    .output(UserPhotoSchema),
  postAdminDirectoryV1UsersUserKeySignOut: oc
    .route({
      method: 'POST',
      path: '/admin/directory/v1/users/{userKey}/signOut',
      tags: ['users'],
      description:
        'Signs a user out of all web and device sessions and reset their sign-in cookies. User will have to sign in by authenticating again.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        userKey: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
  getAdminDirectoryV1UsersUserKeyTokens: oc
    .route({
      method: 'GET',
      path: '/admin/directory/v1/users/{userKey}/tokens',
      tags: ['tokens'],
      description: 'Returns the set of tokens specified user has issued to 3rd party applications.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        userKey: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(TokensSchema),
  getAdminDirectoryV1UsersUserKeyTokensClientId: oc
    .route({
      method: 'GET',
      path: '/admin/directory/v1/users/{userKey}/tokens/{clientId}',
      tags: ['tokens'],
      description: 'Gets information about an access token issued by a user.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        userKey: z.string(),
        clientId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(TokenSchema),
  deleteAdminDirectoryV1UsersUserKeyTokensClientId: oc
    .route({
      method: 'DELETE',
      path: '/admin/directory/v1/users/{userKey}/tokens/{clientId}',
      tags: ['tokens'],
      description: 'Deletes all access tokens issued by a user for an application.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        userKey: z.string(),
        clientId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
  postAdminDirectoryV1UsersUserKeyTwoStepVerificationTurnOff: oc
    .route({
      method: 'POST',
      path: '/admin/directory/v1/users/{userKey}/twoStepVerification/turnOff',
      tags: ['twoStepVerification'],
      description: 'Turns off 2-Step Verification for user.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        userKey: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
  postAdminDirectoryV1UsersUserKeyUndelete: oc
    .route({
      method: 'POST',
      path: '/admin/directory/v1/users/{userKey}/undelete',
      tags: ['users'],
      description: 'Undeletes a deleted user.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        userKey: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        orgUnitPath: z.string().meta({ description: 'OrgUnit of User' }).exactOptional(),
      }),
    ),
  getAdminDirectoryV1UsersUserKeyVerificationCodes: oc
    .route({
      method: 'GET',
      path: '/admin/directory/v1/users/{userKey}/verificationCodes',
      tags: ['verificationCodes'],
      description:
        'Returns the current set of valid backup verification codes for the specified user.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        userKey: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(VerificationCodesSchema),
  postAdminDirectoryV1UsersUserKeyVerificationCodesGenerate: oc
    .route({
      method: 'POST',
      path: '/admin/directory/v1/users/{userKey}/verificationCodes/generate',
      tags: ['verificationCodes'],
      description: 'Generates new backup verification codes for the user.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        userKey: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
  postAdminDirectoryV1UsersUserKeyVerificationCodesInvalidate: oc
    .route({
      method: 'POST',
      path: '/admin/directory/v1/users/{userKey}/verificationCodes/invalidate',
      tags: ['verificationCodes'],
      description: 'Invalidates the current backup verification codes for the user.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        userKey: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
  getAdminDirectoryV1Name: oc
    .route({
      method: 'GET',
      path: '/admin/directory/v1/{name}',
      tags: ['customers'],
      description: "Returns a print server's configuration.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(PrintServerSchema),
  deleteAdminDirectoryV1Name: oc
    .route({
      method: 'DELETE',
      path: '/admin/directory/v1/{name}',
      tags: ['customers'],
      description: 'Deletes a print server.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(EmptySchema),
  patchAdminDirectoryV1Name: oc
    .route({
      method: 'PATCH',
      path: '/admin/directory/v1/{name}',
      tags: ['customers'],
      description: "Updates a print server's configuration.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        updateMask: z.string().exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. Time when the print server was created.',
            readOnly: true,
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description:
              'Editable. Description of the print server (as shown in the Admin console).',
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'Editable. Display name of the print server (as shown in the Admin console).',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'Immutable. ID of the print server. Leave empty when creating.' })
          .exactOptional(),
        orgUnitId: z
          .string()
          .meta({
            description:
              "ID of the organization unit (OU) that owns this print server. This value can only be set when the print server is initially created. If it's not populated, the print server is placed under the root OU. The `org_unit_id` can be retrieved using the [Directory API](/admin-sdk/directory/reference/rest/v1/orgunits).",
          })
          .exactOptional(),
        uri: z.string().meta({ description: 'Editable. Print server URI.' }).exactOptional(),
      }),
    )
    .output(PrintServerSchema),
  getAdminDirectoryV1ParentChromePrintServers: oc
    .route({
      method: 'GET',
      path: '/admin/directory/v1/{parent}/chrome/printServers',
      tags: ['customers'],
      description: 'Lists print server configurations.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        orgUnitId: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListPrintServersResponseSchema),
  postAdminDirectoryV1ParentChromePrintServers: oc
    .route({
      method: 'POST',
      path: '/admin/directory/v1/{parent}/chrome/printServers',
      tags: ['customers'],
      description: 'Creates a print server.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. Time when the print server was created.',
            readOnly: true,
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description:
              'Editable. Description of the print server (as shown in the Admin console).',
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'Editable. Display name of the print server (as shown in the Admin console).',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'Immutable. ID of the print server. Leave empty when creating.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Immutable. Resource name of the print server. Leave empty when creating. Format: `customers/{customer.id}/printServers/{print_server.id}`',
          })
          .exactOptional(),
        orgUnitId: z
          .string()
          .meta({
            description:
              "ID of the organization unit (OU) that owns this print server. This value can only be set when the print server is initially created. If it's not populated, the print server is placed under the root OU. The `org_unit_id` can be retrieved using the [Directory API](/admin-sdk/directory/reference/rest/v1/orgunits).",
          })
          .exactOptional(),
        uri: z.string().meta({ description: 'Editable. Print server URI.' }).exactOptional(),
      }),
    )
    .output(PrintServerSchema),
  postAdminDirectoryV1ParentChromePrintServersBatchCreatePrintServers: oc
    .route({
      method: 'POST',
      path: '/admin/directory/v1/{parent}/chrome/printServers:batchCreatePrintServers',
      tags: ['customers'],
      description: 'Creates multiple print servers.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        requests: z
          .array(CreatePrintServerRequestSchema)
          .meta({
            description:
              'Required. A list of `PrintServer` resources to be created (max `50` per batch).',
          })
          .exactOptional(),
      }),
    )
    .output(BatchCreatePrintServersResponseSchema),
  postAdminDirectoryV1ParentChromePrintServersBatchDeletePrintServers: oc
    .route({
      method: 'POST',
      path: '/admin/directory/v1/{parent}/chrome/printServers:batchDeletePrintServers',
      tags: ['customers'],
      description: 'Deletes multiple print servers.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        printServerIds: z
          .array(z.string())
          .meta({
            description: 'A list of print server IDs that should be deleted (max `100` per batch).',
          })
          .exactOptional(),
      }),
    )
    .output(BatchDeletePrintServersResponseSchema),
  getAdminDirectoryV1ParentChromePrinters: oc
    .route({
      method: 'GET',
      path: '/admin/directory/v1/{parent}/chrome/printers',
      tags: ['customers'],
      description: 'List printers configs.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        orgUnitId: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListPrintersResponseSchema),
  postAdminDirectoryV1ParentChromePrinters: oc
    .route({
      method: 'POST',
      path: '/admin/directory/v1/{parent}/chrome/printers',
      tags: ['customers'],
      description: 'Creates a printer under given Organization Unit.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        auxiliaryMessages: z
          .array(AuxiliaryMessageSchema)
          .meta({
            description:
              'Output only. Auxiliary messages about issues with the printer configuration if any.',
            readOnly: true,
          })
          .exactOptional(),
        createTime: z
          .string()
          .meta({ description: 'Output only. Time when printer was created.', readOnly: true })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'Editable. Description of printer.' })
          .exactOptional(),
        displayName: z.string().meta({ description: 'Editable. Name of printer.' }).exactOptional(),
        id: z
          .string()
          .meta({ description: 'Id of the printer. (During printer creation leave empty)' })
          .exactOptional(),
        makeAndModel: z
          .string()
          .meta({
            description:
              'Editable. Make and model of printer. e.g. Lexmark MS610de Value must be in format as seen in ListPrinterModels response.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The resource name of the Printer object, in the format customers/{customer-id}/printers/{printer-id} (During printer creation leave empty)',
          })
          .exactOptional(),
        orgUnitId: z
          .string()
          .meta({
            description:
              'Organization Unit that owns this printer (Only can be set during Printer creation)',
          })
          .exactOptional(),
        uri: z.string().meta({ description: 'Editable. Printer URI.' }).exactOptional(),
        useDriverlessConfig: z
          .boolean()
          .meta({
            description:
              "Editable. flag to use driverless configuration or not. If it's set to be true, make_and_model can be ignored",
          })
          .exactOptional(),
      }),
    )
    .output(PrinterSchema),
  postAdminDirectoryV1ParentChromePrintersBatchCreatePrinters: oc
    .route({
      method: 'POST',
      path: '/admin/directory/v1/{parent}/chrome/printers:batchCreatePrinters',
      tags: ['customers'],
      description: 'Creates printers under given Organization Unit.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        requests: z
          .array(CreatePrinterRequestSchema)
          .meta({ description: 'A list of Printers to be created. Max 50 at a time.' })
          .exactOptional(),
      }),
    )
    .output(BatchCreatePrintersResponseSchema),
  postAdminDirectoryV1ParentChromePrintersBatchDeletePrinters: oc
    .route({
      method: 'POST',
      path: '/admin/directory/v1/{parent}/chrome/printers:batchDeletePrinters',
      tags: ['customers'],
      description: 'Deletes printers in batch.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        printerIds: z
          .array(z.string())
          .meta({ description: 'A list of Printer.id that should be deleted. Max 100 at a time.' })
          .exactOptional(),
      }),
    )
    .output(BatchDeletePrintersResponseSchema),
  getAdminDirectoryV1ParentChromePrintersListPrinterModels: oc
    .route({
      method: 'GET',
      path: '/admin/directory/v1/{parent}/chrome/printers:listPrinterModels',
      tags: ['customers'],
      description: 'Lists the supported printer models.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListPrinterModelsResponseSchema),
  postAdminDirectoryV1ChannelsStop: oc
    .route({
      method: 'POST',
      path: '/admin/directory_v1/channels/stop',
      tags: ['channels'],
      description: 'Stops watching resources through this channel.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        address: z
          .string()
          .meta({ description: 'The address where notifications are delivered for this channel.' })
          .exactOptional(),
        expiration: z
          .string()
          .meta({
            description:
              'Date and time of notification channel expiration, expressed as a Unix timestamp, in milliseconds. Optional.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'A UUID or similar unique string that identifies this channel.' })
          .exactOptional(),
        kind: z
          .string()
          .default('api#channel')
          .meta({
            description:
              'Identifies this as a notification channel used to watch for changes to a resource, which is `api#channel`.',
          })
          .exactOptional(),
        params: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Additional parameters controlling delivery channel behavior. Optional. For example, `params.ttl` specifies the time-to-live in seconds for the notification channel, where the default is 2 hours and the maximum TTL is 2 days.',
          })
          .exactOptional(),
        payload: z
          .boolean()
          .meta({ description: 'A Boolean value to indicate whether payload is wanted. Optional.' })
          .exactOptional(),
        resourceId: z
          .string()
          .meta({
            description:
              'An opaque ID that identifies the resource being watched on this channel. Stable across different API versions.',
          })
          .exactOptional(),
        resourceUri: z
          .string()
          .meta({ description: 'A version-specific identifier for the watched resource.' })
          .exactOptional(),
        token: z
          .string()
          .meta({
            description:
              'An arbitrary string delivered to the target address with each notification delivered over this channel. Optional.',
          })
          .exactOptional(),
        type: z
          .string()
          .meta({ description: 'The type of delivery mechanism used for this channel.' })
          .exactOptional(),
      }),
    ),
}
