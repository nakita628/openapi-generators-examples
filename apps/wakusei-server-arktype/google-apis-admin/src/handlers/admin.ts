import { os } from '@orpc/server'
import { type } from 'arktype'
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
} from '../components'

export const getAdminDirectoryV1CustomerCustomerIdDevicesChromeos = os
  .route({
    method: 'GET',
    path: '/admin/directory/v1/customer/{customerId}/devices/chromeos',
    tags: ['chromeosdevices'],
    description: 'Retrieves a paginated list of Chrome OS devices within an account.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      customerId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'includeChildOrgunits?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'orderBy?': type(
        "'annotatedLocation' | 'annotatedUser' | 'lastSync' | 'notes' | 'serialNumber' | 'status'",
      ),
      'orgUnitPath?': type('string'),
      'pageToken?': type('string'),
      'projection?': type("'BASIC' | 'FULL'"),
      'query?': type('string'),
      'sortOrder?': type("'ASCENDING' | 'DESCENDING'"),
    }),
  )
  .output(ChromeOsDevicesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminDirectoryV1CustomerCustomerIdDevicesChromeosMoveDevicesToOu = os
  .route({
    method: 'POST',
    path: '/admin/directory/v1/customer/{customerId}/devices/chromeos/moveDevicesToOu',
    tags: ['chromeosdevices'],
    description:
      'Moves or inserts multiple Chrome OS devices to an organizational unit. You can move up to 50 devices at once.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      customerId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      orgUnitPath: type('string'),
      'deviceIds?': type('string[]').describe('Chrome OS devices to be moved to OU'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceId = os
  .route({
    method: 'GET',
    path: '/admin/directory/v1/customer/{customerId}/devices/chromeos/{deviceId}',
    tags: ['chromeosdevices'],
    description: "Retrieves a Chrome OS device's properties.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      customerId: type('string'),
      deviceId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'projection?': type("'BASIC' | 'FULL'"),
    }),
  )
  .output(ChromeOsDeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceId = os
  .route({
    method: 'PUT',
    path: '/admin/directory/v1/customer/{customerId}/devices/chromeos/{deviceId}',
    tags: ['chromeosdevices'],
    description:
      "Updates a device's updatable properties, such as `annotatedUser`, `annotatedLocation`, `notes`, `orgUnitPath`, or `annotatedAssetId`.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      customerId: type('string'),
      deviceId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'projection?': type("'BASIC' | 'FULL'"),
      'activeTimeRanges?': type(
        type({
          'activeTime?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('Duration of usage in milliseconds.'),
          'date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('Date of usage'),
        }),
      )
        .array()
        .describe('A list of active time ranges (Read-only).'),
      'annotatedAssetId?': type('string').describe(
        'The asset identifier as noted by an administrator or specified during enrollment.',
      ),
      'annotatedLocation?': type('string').describe(
        'The address or location of the device as noted by the administrator. Maximum length is `200` characters. Empty values are allowed.',
      ),
      'annotatedUser?': type('string').describe(
        'The user of the device as noted by the administrator. Maximum length is 100 characters. Empty values are allowed.',
      ),
      'autoUpdateExpiration?': type('string').describe(
        '(Read-only) The timestamp after which the device will stop receiving Chrome updates or support',
      ),
      'bootMode?': type('string').describe(
        "The boot mode for the device. The possible values are: * `Verified`: The device is running a valid version of the Chrome OS. * `Dev`: The devices's developer hardware switch is enabled. When booted, the device has a command line shell. For an example of a developer switch, see the [Chromebook developer information](https://www.chromium.org/chromium-os/developer-information-for-chrome-os-devices/samsung-series-5-chromebook#TOC-Developer-switch).",
      ),
      'cpuInfo?': type(
        type({
          'architecture?': type('string').describe('The CPU architecture.'),
          'logicalCpus?': type(
            type({
              'cStates?': type(
                type({
                  'displayName?': type('string').describe('Name of the state.'),
                  'sessionDuration?': type('string').describe(
                    'Time spent in the state since the last reboot.',
                  ),
                }).describe(
                  'Status of a single C-state. C-states are various modes the CPU can transition to in order to use more or less power.',
                ),
              )
                .array()
                .describe(
                  'C-States indicate the power consumption state of the CPU. For more information look at documentation published by the CPU maker.',
                ),
              'currentScalingFrequencyKhz?': type(
                'number.integer >= -2147483648 & number.integer <= 2147483647',
              ).describe('Current frequency the CPU is running at.'),
              'idleDuration?': type('string').describe('Idle time since last boot.'),
              'maxScalingFrequencyKhz?': type(
                'number.integer >= -2147483648 & number.integer <= 2147483647',
              ).describe('Maximum frequency the CPU is allowed to run at, by policy.'),
            }).describe('Status of a single logical CPU.'),
          )
            .array()
            .describe('Information for the Logical CPUs'),
          'maxClockSpeedKhz?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('The max CPU clock speed in kHz.'),
          'model?': type('string').describe('The CPU model name.'),
        }).describe('CPU specs for a CPU.'),
      )
        .array()
        .describe('Information regarding CPU specs in the device.'),
      'cpuStatusReports?': type(
        type({
          'cpuTemperatureInfo?': type(
            type({
              'label?': type('string').describe('CPU label'),
              'temperature?': type(
                'number.integer >= -2147483648 & number.integer <= 2147483647',
              ).describe('Temperature in Celsius degrees.'),
            }),
          )
            .array()
            .describe('A list of CPU temperature samples.'),
          'cpuUtilizationPercentageInfo?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).array(),
          'reportTime?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Date and time the report was received.'),
        }),
      )
        .array()
        .describe('Reports of CPU utilization and temperature (Read-only)'),
      'deprovisionReason?': type(
        "'DEPROVISION_REASON_UNSPECIFIED' | 'DEPROVISION_REASON_SAME_MODEL_REPLACEMENT' | 'DEPROVISION_REASON_UPGRADE' | 'DEPROVISION_REASON_DOMAIN_MOVE' | 'DEPROVISION_REASON_SERVICE_EXPIRATION' | 'DEPROVISION_REASON_OTHER' | 'DEPROVISION_REASON_DIFFERENT_MODEL_REPLACEMENT' | 'DEPROVISION_REASON_RETIRING_DEVICE' | 'DEPROVISION_REASON_UPGRADE_TRANSFER' | 'DEPROVISION_REASON_NOT_REQUIRED' | 'DEPROVISION_REASON_REPAIR_CENTER'",
      ).describe('(Read-only) Deprovision reason.'),
      'deviceFiles?': type(
        type({
          'createTime?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Date and time the file was created'),
          'downloadUrl?': type('string').describe('File download URL'),
          'name?': type('string').describe('File name'),
          'type?': type('string').describe('File type'),
        }),
      )
        .array()
        .describe('A list of device files to download (Read-only)'),
      'deviceLicenseType?': type(
        "'deviceLicenseTypeUnspecified' | 'enterprise' | 'enterpriseUpgrade' | 'educationUpgrade' | 'education' | 'kioskUpgrade'",
      ).describe('Output only. Device license type.'),
      'diskVolumeReports?': type(
        type({
          'volumeInfo?': type(
            type({
              'storageFree?': type('string').describe('Free disk space [in bytes]'),
              'storageTotal?': type('string').describe('Total disk space [in bytes]'),
              'volumeId?': type('string').describe('Volume id'),
            }),
          )
            .array()
            .describe('Disk volumes'),
        }),
      )
        .array()
        .describe('Reports of disk space and other info about mounted/connected volumes.'),
      'dockMacAddress?': type('string').describe(
        '(Read-only) Built-in MAC address for the docking station that the device connected to. Factory sets Media access control address (MAC address) assigned for use by a dock. It is reserved specifically for MAC pass through device policy. The format is twelve (12) hexadecimal digits without any delimiter (uppercase letters). This is only relevant for some devices.',
      ),
      'etag?': type('string').describe('ETag of the resource.'),
      'ethernetMacAddress?': type('string').describe(
        "The device's MAC address on the ethernet network interface.",
      ),
      'ethernetMacAddress0?': type('string').describe(
        '(Read-only) MAC address used by the Chromebook’s internal ethernet port, and for onboard network (ethernet) interface. The format is twelve (12) hexadecimal digits without any delimiter (uppercase letters). This is only relevant for some devices.',
      ),
      'firmwareVersion?': type('string').describe("The Chrome device's firmware version."),
      'firstEnrollmentTime?': type('string').describe(
        'Date and time for the first time the device was enrolled.',
      ),
      'kind?': type('string').describe(
        'The type of resource. For the Chromeosdevices resource, the value is `admin#directory#chromeosdevice`.',
      ),
      'lastDeprovisionTimestamp?': type('string').describe(
        '(Read-only) Date and time for the last deprovision of the device.',
      ),
      'lastEnrollmentTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Date and time the device was last enrolled (Read-only)'),
      'lastKnownNetwork?': type(
        type({
          'ipAddress?': type('string').describe('The IP address.'),
          'wanIpAddress?': type('string').describe('The WAN IP address.'),
        }).describe('Information for an ip address.'),
      )
        .array()
        .describe('Contains last known network (Read-only)'),
      'lastSync?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Date and time the device was last synchronized with the policy settings in the G Suite administrator control panel (Read-only)',
      ),
      'macAddress?': type('string').describe(
        "The device's wireless MAC address. If the device does not have this information, it is not included in the response.",
      ),
      'manufactureDate?': type('string').describe(
        '(Read-only) The date the device was manufactured in yyyy-mm-dd format.',
      ),
      'meid?': type('string').describe(
        "The Mobile Equipment Identifier (MEID) or the International Mobile Equipment Identity (IMEI) for the 3G mobile card in a mobile device. A MEID/IMEI is typically used when adding a device to a wireless carrier's post-pay service plan. If the device does not have this information, this property is not included in the response. For more information on how to export a MEID/IMEI list, see the [Developer's Guide](/admin-sdk/directory/v1/guides/manage-chrome-devices.html#export_meid).",
      ),
      'model?': type('string').describe(
        "The device's model information. If the device does not have this information, this property is not included in the response.",
      ),
      'notes?': type('string').describe(
        "Notes about this device added by the administrator. This property can be [searched](https://support.google.com/chrome/a/answer/1698333) with the [list](/admin-sdk/directory/v1/reference/chromeosdevices/list) method's `query` parameter. Maximum length is 500 characters. Empty values are allowed.",
      ),
      'orderNumber?': type('string').describe(
        "The device's order number. Only devices directly purchased from Google have an order number.",
      ),
      'orgUnitId?': type('string').describe(
        'The unique ID of the organizational unit. orgUnitPath is the human readable version of orgUnitId. While orgUnitPath may change by renaming an organizational unit within the path, orgUnitId is unchangeable for one organizational unit. This property can be [updated](/admin-sdk/directory/v1/guides/manage-chrome-devices#move_chrome_devices_to_ou) using the API. For more information about how to create an organizational structure for your device, see the [administration help center](https://support.google.com/a/answer/182433).',
      ),
      'orgUnitPath?': type('string').describe(
        "The full parent path with the organizational unit's name associated with the device. Path names are case insensitive. If the parent organizational unit is the top-level organization, it is represented as a forward slash, `/`. This property can be [updated](/admin-sdk/directory/v1/guides/manage-chrome-devices#move_chrome_devices_to_ou) using the API. For more information about how to create an organizational structure for your device, see the [administration help center](https://support.google.com/a/answer/182433).",
      ),
      'osUpdateStatus?': OsUpdateStatusSchema,
      'osVersion?': type('string').describe("The Chrome device's operating system version."),
      'platformVersion?': type('string').describe("The Chrome device's platform version."),
      'recentUsers?': type(
        type({
          'email?': type('string').describe(
            "The user's email address. This is only present if the user type is `USER_TYPE_MANAGED`.",
          ),
          'type?': type('string').describe('The type of the user.'),
        }).describe('A list of recent device users, in descending order, by last login time.'),
      )
        .array()
        .describe('A list of recent device users, in descending order, by last login time.'),
      'screenshotFiles?': type(
        type({
          'createTime?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Date and time the file was created'),
          'downloadUrl?': type('string').describe('File download URL'),
          'name?': type('string').describe('File name'),
          'type?': type('string').describe('File type'),
        }),
      )
        .array()
        .describe(
          'A list of screenshot files to download. Type is always "SCREENSHOT_FILE". (Read-only)',
        ),
      'serialNumber?': type('string').describe(
        "The Chrome device serial number entered when the device was enabled. This value is the same as the Admin console's *Serial Number* in the *Chrome OS Devices* tab.",
      ),
      'status?': type('string').describe('The status of the device.'),
      'supportEndDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Final date the device will be supported (Read-only)'),
      'systemRamFreeReports?': type(
        type({
          'reportTime?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Date and time the report was received.'),
          'systemRamFreeInfo?': 'string[]',
        }),
      )
        .array()
        .describe('Reports of amounts of available RAM memory (Read-only)'),
      'systemRamTotal?': type('string').describe('Total RAM on the device [in bytes] (Read-only)'),
      'tpmVersionInfo?': type({
        'family?': type('string').describe(
          'TPM family. We use the TPM 2.0 style encoding, e.g.: TPM 1.2: "1.2" -> 312e3200 TPM 2.0: "2.0" -> 322e3000',
        ),
        'firmwareVersion?': type('string').describe('TPM firmware version.'),
        'manufacturer?': type('string').describe('TPM manufacturer code.'),
        'specLevel?': type('string').describe(
          'TPM specification level. See Library Specification for TPM 2.0 and Main Specification for TPM 1.2.',
        ),
        'tpmModel?': type('string').describe('TPM model number.'),
        'vendorSpecific?': type('string').describe(
          'Vendor-specific information such as Vendor ID.',
        ),
      }).describe('Trusted Platform Module (TPM) (Read-only)'),
      'willAutoRenew?': type('boolean').describe(
        'Determines if the device will auto renew its support after the support end date. This is a read-only property.',
      ),
    }),
  )
  .output(ChromeOsDeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceId = os
  .route({
    method: 'PATCH',
    path: '/admin/directory/v1/customer/{customerId}/devices/chromeos/{deviceId}',
    tags: ['chromeosdevices'],
    description:
      "Updates a device's updatable properties, such as `annotatedUser`, `annotatedLocation`, `notes`, `orgUnitPath`, or `annotatedAssetId`. This method supports [patch semantics](/admin-sdk/directory/v1/guides/performance#patch).",
    successDescription: 'Successful response',
  })
  .input(
    type({
      customerId: type('string'),
      deviceId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'projection?': type("'BASIC' | 'FULL'"),
      'activeTimeRanges?': type(
        type({
          'activeTime?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('Duration of usage in milliseconds.'),
          'date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('Date of usage'),
        }),
      )
        .array()
        .describe('A list of active time ranges (Read-only).'),
      'annotatedAssetId?': type('string').describe(
        'The asset identifier as noted by an administrator or specified during enrollment.',
      ),
      'annotatedLocation?': type('string').describe(
        'The address or location of the device as noted by the administrator. Maximum length is `200` characters. Empty values are allowed.',
      ),
      'annotatedUser?': type('string').describe(
        'The user of the device as noted by the administrator. Maximum length is 100 characters. Empty values are allowed.',
      ),
      'autoUpdateExpiration?': type('string').describe(
        '(Read-only) The timestamp after which the device will stop receiving Chrome updates or support',
      ),
      'bootMode?': type('string').describe(
        "The boot mode for the device. The possible values are: * `Verified`: The device is running a valid version of the Chrome OS. * `Dev`: The devices's developer hardware switch is enabled. When booted, the device has a command line shell. For an example of a developer switch, see the [Chromebook developer information](https://www.chromium.org/chromium-os/developer-information-for-chrome-os-devices/samsung-series-5-chromebook#TOC-Developer-switch).",
      ),
      'cpuInfo?': type(
        type({
          'architecture?': type('string').describe('The CPU architecture.'),
          'logicalCpus?': type(
            type({
              'cStates?': type(
                type({
                  'displayName?': type('string').describe('Name of the state.'),
                  'sessionDuration?': type('string').describe(
                    'Time spent in the state since the last reboot.',
                  ),
                }).describe(
                  'Status of a single C-state. C-states are various modes the CPU can transition to in order to use more or less power.',
                ),
              )
                .array()
                .describe(
                  'C-States indicate the power consumption state of the CPU. For more information look at documentation published by the CPU maker.',
                ),
              'currentScalingFrequencyKhz?': type(
                'number.integer >= -2147483648 & number.integer <= 2147483647',
              ).describe('Current frequency the CPU is running at.'),
              'idleDuration?': type('string').describe('Idle time since last boot.'),
              'maxScalingFrequencyKhz?': type(
                'number.integer >= -2147483648 & number.integer <= 2147483647',
              ).describe('Maximum frequency the CPU is allowed to run at, by policy.'),
            }).describe('Status of a single logical CPU.'),
          )
            .array()
            .describe('Information for the Logical CPUs'),
          'maxClockSpeedKhz?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('The max CPU clock speed in kHz.'),
          'model?': type('string').describe('The CPU model name.'),
        }).describe('CPU specs for a CPU.'),
      )
        .array()
        .describe('Information regarding CPU specs in the device.'),
      'cpuStatusReports?': type(
        type({
          'cpuTemperatureInfo?': type(
            type({
              'label?': type('string').describe('CPU label'),
              'temperature?': type(
                'number.integer >= -2147483648 & number.integer <= 2147483647',
              ).describe('Temperature in Celsius degrees.'),
            }),
          )
            .array()
            .describe('A list of CPU temperature samples.'),
          'cpuUtilizationPercentageInfo?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).array(),
          'reportTime?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Date and time the report was received.'),
        }),
      )
        .array()
        .describe('Reports of CPU utilization and temperature (Read-only)'),
      'deprovisionReason?': type(
        "'DEPROVISION_REASON_UNSPECIFIED' | 'DEPROVISION_REASON_SAME_MODEL_REPLACEMENT' | 'DEPROVISION_REASON_UPGRADE' | 'DEPROVISION_REASON_DOMAIN_MOVE' | 'DEPROVISION_REASON_SERVICE_EXPIRATION' | 'DEPROVISION_REASON_OTHER' | 'DEPROVISION_REASON_DIFFERENT_MODEL_REPLACEMENT' | 'DEPROVISION_REASON_RETIRING_DEVICE' | 'DEPROVISION_REASON_UPGRADE_TRANSFER' | 'DEPROVISION_REASON_NOT_REQUIRED' | 'DEPROVISION_REASON_REPAIR_CENTER'",
      ).describe('(Read-only) Deprovision reason.'),
      'deviceFiles?': type(
        type({
          'createTime?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Date and time the file was created'),
          'downloadUrl?': type('string').describe('File download URL'),
          'name?': type('string').describe('File name'),
          'type?': type('string').describe('File type'),
        }),
      )
        .array()
        .describe('A list of device files to download (Read-only)'),
      'deviceLicenseType?': type(
        "'deviceLicenseTypeUnspecified' | 'enterprise' | 'enterpriseUpgrade' | 'educationUpgrade' | 'education' | 'kioskUpgrade'",
      ).describe('Output only. Device license type.'),
      'diskVolumeReports?': type(
        type({
          'volumeInfo?': type(
            type({
              'storageFree?': type('string').describe('Free disk space [in bytes]'),
              'storageTotal?': type('string').describe('Total disk space [in bytes]'),
              'volumeId?': type('string').describe('Volume id'),
            }),
          )
            .array()
            .describe('Disk volumes'),
        }),
      )
        .array()
        .describe('Reports of disk space and other info about mounted/connected volumes.'),
      'dockMacAddress?': type('string').describe(
        '(Read-only) Built-in MAC address for the docking station that the device connected to. Factory sets Media access control address (MAC address) assigned for use by a dock. It is reserved specifically for MAC pass through device policy. The format is twelve (12) hexadecimal digits without any delimiter (uppercase letters). This is only relevant for some devices.',
      ),
      'etag?': type('string').describe('ETag of the resource.'),
      'ethernetMacAddress?': type('string').describe(
        "The device's MAC address on the ethernet network interface.",
      ),
      'ethernetMacAddress0?': type('string').describe(
        '(Read-only) MAC address used by the Chromebook’s internal ethernet port, and for onboard network (ethernet) interface. The format is twelve (12) hexadecimal digits without any delimiter (uppercase letters). This is only relevant for some devices.',
      ),
      'firmwareVersion?': type('string').describe("The Chrome device's firmware version."),
      'firstEnrollmentTime?': type('string').describe(
        'Date and time for the first time the device was enrolled.',
      ),
      'kind?': type('string').describe(
        'The type of resource. For the Chromeosdevices resource, the value is `admin#directory#chromeosdevice`.',
      ),
      'lastDeprovisionTimestamp?': type('string').describe(
        '(Read-only) Date and time for the last deprovision of the device.',
      ),
      'lastEnrollmentTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Date and time the device was last enrolled (Read-only)'),
      'lastKnownNetwork?': type(
        type({
          'ipAddress?': type('string').describe('The IP address.'),
          'wanIpAddress?': type('string').describe('The WAN IP address.'),
        }).describe('Information for an ip address.'),
      )
        .array()
        .describe('Contains last known network (Read-only)'),
      'lastSync?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Date and time the device was last synchronized with the policy settings in the G Suite administrator control panel (Read-only)',
      ),
      'macAddress?': type('string').describe(
        "The device's wireless MAC address. If the device does not have this information, it is not included in the response.",
      ),
      'manufactureDate?': type('string').describe(
        '(Read-only) The date the device was manufactured in yyyy-mm-dd format.',
      ),
      'meid?': type('string').describe(
        "The Mobile Equipment Identifier (MEID) or the International Mobile Equipment Identity (IMEI) for the 3G mobile card in a mobile device. A MEID/IMEI is typically used when adding a device to a wireless carrier's post-pay service plan. If the device does not have this information, this property is not included in the response. For more information on how to export a MEID/IMEI list, see the [Developer's Guide](/admin-sdk/directory/v1/guides/manage-chrome-devices.html#export_meid).",
      ),
      'model?': type('string').describe(
        "The device's model information. If the device does not have this information, this property is not included in the response.",
      ),
      'notes?': type('string').describe(
        "Notes about this device added by the administrator. This property can be [searched](https://support.google.com/chrome/a/answer/1698333) with the [list](/admin-sdk/directory/v1/reference/chromeosdevices/list) method's `query` parameter. Maximum length is 500 characters. Empty values are allowed.",
      ),
      'orderNumber?': type('string').describe(
        "The device's order number. Only devices directly purchased from Google have an order number.",
      ),
      'orgUnitId?': type('string').describe(
        'The unique ID of the organizational unit. orgUnitPath is the human readable version of orgUnitId. While orgUnitPath may change by renaming an organizational unit within the path, orgUnitId is unchangeable for one organizational unit. This property can be [updated](/admin-sdk/directory/v1/guides/manage-chrome-devices#move_chrome_devices_to_ou) using the API. For more information about how to create an organizational structure for your device, see the [administration help center](https://support.google.com/a/answer/182433).',
      ),
      'orgUnitPath?': type('string').describe(
        "The full parent path with the organizational unit's name associated with the device. Path names are case insensitive. If the parent organizational unit is the top-level organization, it is represented as a forward slash, `/`. This property can be [updated](/admin-sdk/directory/v1/guides/manage-chrome-devices#move_chrome_devices_to_ou) using the API. For more information about how to create an organizational structure for your device, see the [administration help center](https://support.google.com/a/answer/182433).",
      ),
      'osUpdateStatus?': OsUpdateStatusSchema,
      'osVersion?': type('string').describe("The Chrome device's operating system version."),
      'platformVersion?': type('string').describe("The Chrome device's platform version."),
      'recentUsers?': type(
        type({
          'email?': type('string').describe(
            "The user's email address. This is only present if the user type is `USER_TYPE_MANAGED`.",
          ),
          'type?': type('string').describe('The type of the user.'),
        }).describe('A list of recent device users, in descending order, by last login time.'),
      )
        .array()
        .describe('A list of recent device users, in descending order, by last login time.'),
      'screenshotFiles?': type(
        type({
          'createTime?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Date and time the file was created'),
          'downloadUrl?': type('string').describe('File download URL'),
          'name?': type('string').describe('File name'),
          'type?': type('string').describe('File type'),
        }),
      )
        .array()
        .describe(
          'A list of screenshot files to download. Type is always "SCREENSHOT_FILE". (Read-only)',
        ),
      'serialNumber?': type('string').describe(
        "The Chrome device serial number entered when the device was enabled. This value is the same as the Admin console's *Serial Number* in the *Chrome OS Devices* tab.",
      ),
      'status?': type('string').describe('The status of the device.'),
      'supportEndDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Final date the device will be supported (Read-only)'),
      'systemRamFreeReports?': type(
        type({
          'reportTime?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Date and time the report was received.'),
          'systemRamFreeInfo?': 'string[]',
        }),
      )
        .array()
        .describe('Reports of amounts of available RAM memory (Read-only)'),
      'systemRamTotal?': type('string').describe('Total RAM on the device [in bytes] (Read-only)'),
      'tpmVersionInfo?': type({
        'family?': type('string').describe(
          'TPM family. We use the TPM 2.0 style encoding, e.g.: TPM 1.2: "1.2" -> 312e3200 TPM 2.0: "2.0" -> 322e3000',
        ),
        'firmwareVersion?': type('string').describe('TPM firmware version.'),
        'manufacturer?': type('string').describe('TPM manufacturer code.'),
        'specLevel?': type('string').describe(
          'TPM specification level. See Library Specification for TPM 2.0 and Main Specification for TPM 1.2.',
        ),
        'tpmModel?': type('string').describe('TPM model number.'),
        'vendorSpecific?': type('string').describe(
          'Vendor-specific information such as Vendor ID.',
        ),
      }).describe('Trusted Platform Module (TPM) (Read-only)'),
      'willAutoRenew?': type('boolean').describe(
        'Determines if the device will auto renew its support after the support end date. This is a read-only property.',
      ),
    }),
  )
  .output(ChromeOsDeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdCommandsCommandId = os
  .route({
    method: 'GET',
    path: '/admin/directory/v1/customer/{customerId}/devices/chromeos/{deviceId}/commands/{commandId}',
    tags: ['customer'],
    description: 'Gets command data a specific command issued to the device.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      customerId: type('string'),
      deviceId: type('string'),
      commandId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(DirectoryChromeosdevicesCommandSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdIssueCommand = os
  .route({
    method: 'POST',
    path: '/admin/directory/v1/customer/{customerId}/devices/chromeos/{deviceId}:issueCommand',
    tags: ['customer'],
    description: 'Issues a command for the device to execute.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      customerId: type('string'),
      deviceId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'commandType?': type(
        "'COMMAND_TYPE_UNSPECIFIED' | 'REBOOT' | 'TAKE_A_SCREENSHOT' | 'SET_VOLUME' | 'WIPE_USERS' | 'REMOTE_POWERWASH' | 'DEVICE_START_CRD_SESSION' | 'CAPTURE_LOGS' | 'FETCH_SUPPORT_PACKET'",
      ).describe('The type of command.'),
      'payload?': type('string').describe(
        'The payload for the command, provide it only if command supports it. The following commands support adding payload: * `SET_VOLUME`: Payload is a stringified JSON object in the form: { "volume": 50 }. The volume has to be an integer in the range [0,100]. * `DEVICE_START_CRD_SESSION`: Payload is optionally a stringified JSON object in the form: { "ackedUserPresence": true }. `ackedUserPresence` is a boolean. By default, `ackedUserPresence` is set to `false`. To start a Chrome Remote Desktop session for an active device, set `ackedUserPresence` to `true`. * `REBOOT`: Payload is a stringified JSON object in the form: { "user_session_delay_seconds": 300 }. The delay has to be in the range [0, 300]. * `FETCH_SUPPORT_PACKET`: Payload is optionally a stringified JSON object in the form: {"supportPacketDetails":{ "issueCaseId": optional_support_case_id_string, "issueDescription": optional_issue_description_string, "requestedDataCollectors": []}} The list of available `data_collector_enums` are as following: Chrome System Information (1), Crash IDs (2), Memory Details (3), UI Hierarchy (4), Additional ChromeOS Platform Logs (5), Device Event (6), Intel WiFi NICs Debug Dump (7), Touch Events (8), Lacros (9), Lacros System Information (10), ChromeOS Flex Logs (11), DBus Details (12), ChromeOS Network Routes (13), ChromeOS Shill (Connection Manager) Logs (14), Policies (15), ChromeOS System State and Logs (16), ChromeOS System Logs (17), ChromeOS Chrome User Logs (18), ChromeOS Bluetooth (19), ChromeOS Connected Input Devices (20), ChromeOS Traffic Counters (21), ChromeOS Virtual Keyboard (22), ChromeOS Network Health (23). See more details in [help article](https://support.google.com/chrome/a?p=remote-log).',
      ),
    }),
  )
  .output(DirectoryChromeosdevicesIssueCommandResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminDirectoryV1CustomerCustomerIdDevicesChromeosResourceIdAction = os
  .route({
    method: 'POST',
    path: '/admin/directory/v1/customer/{customerId}/devices/chromeos/{resourceId}/action',
    tags: ['chromeosdevices'],
    description:
      'Use [BatchChangeChromeOsDeviceStatus](/admin-sdk/directory/reference/rest/v1/customer.devices.chromeos/batchChangeStatus) instead. Takes an action that affects a Chrome OS Device. This includes deprovisioning, disabling, and re-enabling devices. *Warning:* * Deprovisioning a device will stop device policy syncing and remove device-level printers. After a device is deprovisioned, it must be wiped before it can be re-enrolled. * Lost or stolen devices should use the disable action. * Re-enabling a disabled device will consume a device license. If you do not have sufficient licenses available when completing the re-enable action, you will receive an error. For more information about deprovisioning and disabling devices, visit the [help center](https://support.google.com/chrome/a/answer/3523633).',
    successDescription: 'Successful response',
  })
  .input(
    type({
      customerId: type('string'),
      resourceId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'action?': type('string').describe('Action to be taken on the Chrome OS device.'),
      'deprovisionReason?': type('string').describe(
        'Only used when the action is `deprovision`. With the `deprovision` action, this field is required. *Note*: The deprovision reason is audited because it might have implications on licenses for perpetual subscription customers.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminDirectoryV1CustomerCustomerIdDevicesChromeosBatchChangeStatus = os
  .route({
    method: 'POST',
    path: '/admin/directory/v1/customer/{customerId}/devices/chromeos:batchChangeStatus',
    tags: ['customer'],
    description:
      'Changes the status of a batch of ChromeOS devices. For more information about changing a ChromeOS device state [Repair, repurpose, or retire ChromeOS devices](https://support.google.com/chrome/a/answer/3523633).',
    successDescription: 'Successful response',
  })
  .input(
    type({
      customerId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'changeChromeOsDeviceStatusAction?': type(
        "'CHANGE_CHROME_OS_DEVICE_STATUS_ACTION_UNSPECIFIED' | 'CHANGE_CHROME_OS_DEVICE_STATUS_ACTION_DEPROVISION' | 'CHANGE_CHROME_OS_DEVICE_STATUS_ACTION_DISABLE' | 'CHANGE_CHROME_OS_DEVICE_STATUS_ACTION_REENABLE'",
      ).describe(
        'Required. The action to take on the ChromeOS device in order to change its status.',
      ),
      'deprovisionReason?': type(
        "'DEPROVISION_REASON_UNSPECIFIED' | 'DEPROVISION_REASON_SAME_MODEL_REPLACEMENT' | 'DEPROVISION_REASON_UPGRADE' | 'DEPROVISION_REASON_DOMAIN_MOVE' | 'DEPROVISION_REASON_SERVICE_EXPIRATION' | 'DEPROVISION_REASON_OTHER' | 'DEPROVISION_REASON_DIFFERENT_MODEL_REPLACEMENT' | 'DEPROVISION_REASON_RETIRING_DEVICE' | 'DEPROVISION_REASON_UPGRADE_TRANSFER' | 'DEPROVISION_REASON_NOT_REQUIRED' | 'DEPROVISION_REASON_REPAIR_CENTER'",
      ).describe(
        "Optional. The reason behind a device deprovision. Must be provided if 'changeChromeOsDeviceStatusAction' is set to 'CHANGE_CHROME_OS_DEVICE_STATUS_ACTION_DEPROVISION'. Otherwise, omit this field.",
      ),
      'deviceIds?': type('string[]').describe(
        'Required. List of the IDs of the ChromeOS devices to change. Maximum 50.',
      ),
    }),
  )
  .output(BatchChangeChromeOsDeviceStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminDirectoryV1CustomerCustomerIdDevicesMobile = os
  .route({
    method: 'GET',
    path: '/admin/directory/v1/customer/{customerId}/devices/mobile',
    tags: ['mobiledevices'],
    description:
      'Retrieves a paginated list of all user-owned mobile devices for an account. To retrieve a list that includes company-owned devices, use the Cloud Identity [Devices API](https://cloud.google.com/identity/docs/concepts/overview-devices) instead. This method times out after 60 minutes. For more information, see [Troubleshoot error codes](https://developers.google.com/admin-sdk/directory/v1/guides/troubleshoot-error-codes).',
    successDescription: 'Successful response',
  })
  .input(
    type({
      customerId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'orderBy?': type(
        "'deviceId' | 'email' | 'lastSync' | 'model' | 'name' | 'os' | 'status' | 'type'",
      ),
      'pageToken?': type('string'),
      'projection?': type("'BASIC' | 'FULL'"),
      'query?': type('string'),
      'sortOrder?': type("'ASCENDING' | 'DESCENDING'"),
    }),
  )
  .output(MobileDevicesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminDirectoryV1CustomerCustomerIdDevicesMobileResourceId = os
  .route({
    method: 'GET',
    path: '/admin/directory/v1/customer/{customerId}/devices/mobile/{resourceId}',
    tags: ['mobiledevices'],
    description: "Retrieves a mobile device's properties.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      customerId: type('string'),
      resourceId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'projection?': type("'BASIC' | 'FULL'"),
    }),
  )
  .output(MobileDeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminDirectoryV1CustomerCustomerIdDevicesMobileResourceId = os
  .route({
    method: 'DELETE',
    path: '/admin/directory/v1/customer/{customerId}/devices/mobile/{resourceId}',
    tags: ['mobiledevices'],
    description: 'Removes a mobile device.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      customerId: type('string'),
      resourceId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminDirectoryV1CustomerCustomerIdDevicesMobileResourceIdAction = os
  .route({
    method: 'POST',
    path: '/admin/directory/v1/customer/{customerId}/devices/mobile/{resourceId}/action',
    tags: ['mobiledevices'],
    description:
      'Takes an action that affects a mobile device. For example, remotely wiping a device.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      customerId: type('string'),
      resourceId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'action?': type('string').describe('The action to be performed on the device.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminDirectoryV1CustomerCustomerIdOrgunits = os
  .route({
    method: 'GET',
    path: '/admin/directory/v1/customer/{customerId}/orgunits',
    tags: ['orgunits'],
    description: 'Retrieves a list of all organizational units for an account.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      customerId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'orgUnitPath?': type('string'),
      'type?': type("'all' | 'children' | 'allIncludingParent'"),
    }),
  )
  .output(OrgUnitsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminDirectoryV1CustomerCustomerIdOrgunits = os
  .route({
    method: 'POST',
    path: '/admin/directory/v1/customer/{customerId}/orgunits',
    tags: ['orgunits'],
    description: 'Adds an organizational unit.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      customerId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'blockInheritance?': type('boolean').describe(
        'Determines if a sub-organizational unit can inherit the settings of the parent organization. The default value is `false`, meaning a sub-organizational unit inherits the settings of the nearest parent organizational unit. This field is deprecated. Setting it to `true` is no longer supported and can have _unintended consequences_. For more information about inheritance and users in an organization structure, see the [administration help center](https://support.google.com/a/answer/4352075).',
      ),
      'description?': type('string').describe('Description of the organizational unit.'),
      'etag?': type('string').describe('ETag of the resource.'),
      'kind?': type('string').describe(
        'The type of the API resource. For Orgunits resources, the value is `admin#directory#orgUnit`.',
      ),
      'name?': type('string').describe(
        "The organizational unit's path name. For example, an organizational unit's name within the /corp/support/sales_support parent path is sales_support. Required.",
      ),
      'orgUnitId?': type('string').describe('The unique ID of the organizational unit.'),
      'orgUnitPath?': type('string').describe(
        "The full path to the organizational unit. The `orgUnitPath` is a derived property. When listed, it is derived from `parentOrgunitPath` and organizational unit's `name`. For example, for an organizational unit named 'apps' under parent organization '/engineering', the orgUnitPath is '/engineering/apps'. In order to edit an `orgUnitPath`, either update the name of the organization or the `parentOrgunitPath`. A user's organizational unit determines which Google Workspace services the user has access to. If the user is moved to a new organization, the user's access changes. For more information about organization structures, see the [administration help center](https://support.google.com/a/answer/4352075). For more information about moving a user to a different organization, see [Update a user](/admin-sdk/directory/v1/guides/manage-users.html#update_user).",
      ),
      'parentOrgUnitId?': type('string').describe(
        'The unique ID of the parent organizational unit. Required, unless `parentOrgUnitPath` is set.',
      ),
      'parentOrgUnitPath?': type('string').describe(
        "The organizational unit's parent path. For example, /corp/sales is the parent path for /corp/sales/sales_support organizational unit. Required, unless `parentOrgUnitId` is set.",
      ),
    }),
  )
  .output(OrgUnitSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPath = os
  .route({
    method: 'GET',
    path: '/admin/directory/v1/customer/{customerId}/orgunits/{orgUnitPath}',
    tags: ['orgunits'],
    description: 'Retrieves an organizational unit.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      customerId: type('string'),
      orgUnitPath: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(OrgUnitSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPath = os
  .route({
    method: 'PUT',
    path: '/admin/directory/v1/customer/{customerId}/orgunits/{orgUnitPath}',
    tags: ['orgunits'],
    description: 'Updates an organizational unit.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      customerId: type('string'),
      orgUnitPath: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'blockInheritance?': type('boolean').describe(
        'Determines if a sub-organizational unit can inherit the settings of the parent organization. The default value is `false`, meaning a sub-organizational unit inherits the settings of the nearest parent organizational unit. This field is deprecated. Setting it to `true` is no longer supported and can have _unintended consequences_. For more information about inheritance and users in an organization structure, see the [administration help center](https://support.google.com/a/answer/4352075).',
      ),
      'description?': type('string').describe('Description of the organizational unit.'),
      'etag?': type('string').describe('ETag of the resource.'),
      'kind?': type('string').describe(
        'The type of the API resource. For Orgunits resources, the value is `admin#directory#orgUnit`.',
      ),
      'name?': type('string').describe(
        "The organizational unit's path name. For example, an organizational unit's name within the /corp/support/sales_support parent path is sales_support. Required.",
      ),
      'orgUnitId?': type('string').describe('The unique ID of the organizational unit.'),
      'parentOrgUnitId?': type('string').describe(
        'The unique ID of the parent organizational unit. Required, unless `parentOrgUnitPath` is set.',
      ),
      'parentOrgUnitPath?': type('string').describe(
        "The organizational unit's parent path. For example, /corp/sales is the parent path for /corp/sales/sales_support organizational unit. Required, unless `parentOrgUnitId` is set.",
      ),
    }),
  )
  .output(OrgUnitSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPath = os
  .route({
    method: 'DELETE',
    path: '/admin/directory/v1/customer/{customerId}/orgunits/{orgUnitPath}',
    tags: ['orgunits'],
    description: 'Removes an organizational unit.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      customerId: type('string'),
      orgUnitPath: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPath = os
  .route({
    method: 'PATCH',
    path: '/admin/directory/v1/customer/{customerId}/orgunits/{orgUnitPath}',
    tags: ['orgunits'],
    description:
      'Updates an organizational unit. This method supports [patch semantics](/admin-sdk/directory/v1/guides/performance#patch)',
    successDescription: 'Successful response',
  })
  .input(
    type({
      customerId: type('string'),
      orgUnitPath: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'blockInheritance?': type('boolean').describe(
        'Determines if a sub-organizational unit can inherit the settings of the parent organization. The default value is `false`, meaning a sub-organizational unit inherits the settings of the nearest parent organizational unit. This field is deprecated. Setting it to `true` is no longer supported and can have _unintended consequences_. For more information about inheritance and users in an organization structure, see the [administration help center](https://support.google.com/a/answer/4352075).',
      ),
      'description?': type('string').describe('Description of the organizational unit.'),
      'etag?': type('string').describe('ETag of the resource.'),
      'kind?': type('string').describe(
        'The type of the API resource. For Orgunits resources, the value is `admin#directory#orgUnit`.',
      ),
      'name?': type('string').describe(
        "The organizational unit's path name. For example, an organizational unit's name within the /corp/support/sales_support parent path is sales_support. Required.",
      ),
      'orgUnitId?': type('string').describe('The unique ID of the organizational unit.'),
      'parentOrgUnitId?': type('string').describe(
        'The unique ID of the parent organizational unit. Required, unless `parentOrgUnitPath` is set.',
      ),
      'parentOrgUnitPath?': type('string').describe(
        "The organizational unit's parent path. For example, /corp/sales is the parent path for /corp/sales/sales_support organizational unit. Required, unless `parentOrgUnitId` is set.",
      ),
    }),
  )
  .output(OrgUnitSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminDirectoryV1CustomerCustomerIdSchemas = os
  .route({
    method: 'GET',
    path: '/admin/directory/v1/customer/{customerId}/schemas',
    tags: ['schemas'],
    description: 'Retrieves all schemas for a customer.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      customerId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(SchemasSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminDirectoryV1CustomerCustomerIdSchemas = os
  .route({
    method: 'POST',
    path: '/admin/directory/v1/customer/{customerId}/schemas',
    tags: ['schemas'],
    description: 'Creates a schema.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      customerId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'displayName?': type('string').describe('Display name for the schema.'),
      'etag?': type('string').describe('The ETag of the resource.'),
      'kind?': type('string').describe('Kind of resource this is.'),
      'schemaId?': type('string').describe('The unique identifier of the schema (Read-only)'),
      'schemaName?': type('string').describe(
        "The schema's name. Each `schema_name` must be unique within a customer. Reusing a name results in a `409: Entity already exists` error.",
      ),
    }),
  )
  .output(SchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminDirectoryV1CustomerCustomerIdSchemasSchemaKey = os
  .route({
    method: 'GET',
    path: '/admin/directory/v1/customer/{customerId}/schemas/{schemaKey}',
    tags: ['schemas'],
    description: 'Retrieves a schema.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      customerId: type('string'),
      schemaKey: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(SchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminDirectoryV1CustomerCustomerIdSchemasSchemaKey = os
  .route({
    method: 'PUT',
    path: '/admin/directory/v1/customer/{customerId}/schemas/{schemaKey}',
    tags: ['schemas'],
    description: 'Updates a schema.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      customerId: type('string'),
      schemaKey: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'displayName?': type('string').describe('Display name for the schema.'),
      'etag?': type('string').describe('The ETag of the resource.'),
      'kind?': type('string').describe('Kind of resource this is.'),
      'schemaId?': type('string').describe('The unique identifier of the schema (Read-only)'),
      'schemaName?': type('string').describe(
        "The schema's name. Each `schema_name` must be unique within a customer. Reusing a name results in a `409: Entity already exists` error.",
      ),
    }),
  )
  .output(SchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminDirectoryV1CustomerCustomerIdSchemasSchemaKey = os
  .route({
    method: 'DELETE',
    path: '/admin/directory/v1/customer/{customerId}/schemas/{schemaKey}',
    tags: ['schemas'],
    description: 'Deletes a schema.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      customerId: type('string'),
      schemaKey: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAdminDirectoryV1CustomerCustomerIdSchemasSchemaKey = os
  .route({
    method: 'PATCH',
    path: '/admin/directory/v1/customer/{customerId}/schemas/{schemaKey}',
    tags: ['schemas'],
    description: 'Patches a schema.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      customerId: type('string'),
      schemaKey: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'displayName?': type('string').describe('Display name for the schema.'),
      'etag?': type('string').describe('The ETag of the resource.'),
      'kind?': type('string').describe('Kind of resource this is.'),
      'schemaId?': type('string').describe('The unique identifier of the schema (Read-only)'),
      'schemaName?': type('string').describe(
        "The schema's name. Each `schema_name` must be unique within a customer. Reusing a name results in a `409: Entity already exists` error.",
      ),
    }),
  )
  .output(SchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminDirectoryV1CustomerCustomerDomainaliases = os
  .route({
    method: 'GET',
    path: '/admin/directory/v1/customer/{customer}/domainaliases',
    tags: ['domainAliases'],
    description: 'Lists the domain aliases of the customer.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      customer: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'parentDomainName?': type('string'),
    }),
  )
  .output(DomainAliasesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminDirectoryV1CustomerCustomerDomainaliases = os
  .route({
    method: 'POST',
    path: '/admin/directory/v1/customer/{customer}/domainaliases',
    tags: ['domainAliases'],
    description: 'Inserts a domain alias of the customer.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      customer: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'creationTime?': type('string').describe(
        'The creation time of the domain alias. (Read-only).',
      ),
      'domainAliasName?': type('string').describe('The domain alias name.'),
      'etag?': type('string').describe('ETag of the resource.'),
      'kind?': type('string').describe('Kind of resource this is.'),
      'parentDomainName?': type('string').describe(
        'The parent domain name that the domain alias is associated with. This can either be a primary or secondary domain name within a customer.',
      ),
      'verified?': type('boolean').describe(
        'Indicates the verification state of a domain alias. (Read-only)',
      ),
    }),
  )
  .output(DomainAliasSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminDirectoryV1CustomerCustomerDomainaliasesDomainAliasName = os
  .route({
    method: 'GET',
    path: '/admin/directory/v1/customer/{customer}/domainaliases/{domainAliasName}',
    tags: ['domainAliases'],
    description: 'Retrieves a domain alias of the customer.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      customer: type('string'),
      domainAliasName: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(DomainAliasSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminDirectoryV1CustomerCustomerDomainaliasesDomainAliasName = os
  .route({
    method: 'DELETE',
    path: '/admin/directory/v1/customer/{customer}/domainaliases/{domainAliasName}',
    tags: ['domainAliases'],
    description: 'Deletes a domain Alias of the customer.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      customer: type('string'),
      domainAliasName: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminDirectoryV1CustomerCustomerDomains = os
  .route({
    method: 'GET',
    path: '/admin/directory/v1/customer/{customer}/domains',
    tags: ['domains'],
    description: 'Lists the domains of the customer.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      customer: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(Domains2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminDirectoryV1CustomerCustomerDomains = os
  .route({
    method: 'POST',
    path: '/admin/directory/v1/customer/{customer}/domains',
    tags: ['domains'],
    description: 'Inserts a domain of the customer.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      customer: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'creationTime?': type('string').describe(
        'Creation time of the domain. Expressed in [Unix time](https://en.wikipedia.org/wiki/Epoch_time) format. (Read-only).',
      ),
      'domainAliases?': type(DomainAliasSchema)
        .array()
        .describe('A list of domain alias objects. (Read-only)'),
      'domainName?': type('string').describe('The domain name of the customer.'),
      'etag?': type('string').describe('ETag of the resource.'),
      'isPrimary?': type('boolean').describe(
        'Indicates if the domain is a primary domain (Read-only).',
      ),
      'kind?': type('string').describe('Kind of resource this is.'),
      'verified?': type('boolean').describe(
        'Indicates the verification state of a domain. (Read-only).',
      ),
    }),
  )
  .output(DomainsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminDirectoryV1CustomerCustomerDomainsDomainName = os
  .route({
    method: 'GET',
    path: '/admin/directory/v1/customer/{customer}/domains/{domainName}',
    tags: ['domains'],
    description: 'Retrieves a domain of the customer.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      customer: type('string'),
      domainName: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(DomainsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminDirectoryV1CustomerCustomerDomainsDomainName = os
  .route({
    method: 'DELETE',
    path: '/admin/directory/v1/customer/{customer}/domains/{domainName}',
    tags: ['domains'],
    description: 'Deletes a domain of the customer.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      customer: type('string'),
      domainName: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminDirectoryV1CustomerCustomerResourcesBuildings = os
  .route({
    method: 'GET',
    path: '/admin/directory/v1/customer/{customer}/resources/buildings',
    tags: ['resources'],
    description: 'Retrieves a list of buildings for an account.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      customer: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'pageToken?': type('string'),
    }),
  )
  .output(BuildingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminDirectoryV1CustomerCustomerResourcesBuildings = os
  .route({
    method: 'POST',
    path: '/admin/directory/v1/customer/{customer}/resources/buildings',
    tags: ['resources'],
    description: 'Inserts a building.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      customer: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'coordinatesSource?': type(
        "'CLIENT_SPECIFIED' | 'RESOLVED_FROM_ADDRESS' | 'SOURCE_UNSPECIFIED'",
      ),
      'address?': BuildingAddressSchema,
      'buildingId?': type('string').describe(
        'Unique identifier for the building. The maximum length is 100 characters.',
      ),
      'buildingName?': type('string').describe(
        'The building name as seen by users in Calendar. Must be unique for the customer. For example, "NYC-CHEL". The maximum length is 100 characters.',
      ),
      'coordinates?': BuildingCoordinatesSchema,
      'description?': type('string').describe(
        'A brief description of the building. For example, "Chelsea Market".',
      ),
      'etags?': type('string').describe('ETag of the resource.'),
      'floorNames?': type('string[]').describe(
        'The display names for all floors in this building. The floors are expected to be sorted in ascending order, from lowest floor to highest floor. For example, ["B2", "B1", "L", "1", "2", "2M", "3", "PH"] Must contain at least one entry.',
      ),
      'kind?': type('string').describe('Kind of resource this is.'),
    }),
  )
  .output(BuildingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingId = os
  .route({
    method: 'GET',
    path: '/admin/directory/v1/customer/{customer}/resources/buildings/{buildingId}',
    tags: ['resources'],
    description: 'Retrieves a building.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      customer: type('string'),
      buildingId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(BuildingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingId = os
  .route({
    method: 'PUT',
    path: '/admin/directory/v1/customer/{customer}/resources/buildings/{buildingId}',
    tags: ['resources'],
    description: 'Updates a building.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      customer: type('string'),
      buildingId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'coordinatesSource?': type(
        "'CLIENT_SPECIFIED' | 'RESOLVED_FROM_ADDRESS' | 'SOURCE_UNSPECIFIED'",
      ),
      'address?': BuildingAddressSchema,
      'buildingName?': type('string').describe(
        'The building name as seen by users in Calendar. Must be unique for the customer. For example, "NYC-CHEL". The maximum length is 100 characters.',
      ),
      'coordinates?': BuildingCoordinatesSchema,
      'description?': type('string').describe(
        'A brief description of the building. For example, "Chelsea Market".',
      ),
      'etags?': type('string').describe('ETag of the resource.'),
      'floorNames?': type('string[]').describe(
        'The display names for all floors in this building. The floors are expected to be sorted in ascending order, from lowest floor to highest floor. For example, ["B2", "B1", "L", "1", "2", "2M", "3", "PH"] Must contain at least one entry.',
      ),
      'kind?': type('string').describe('Kind of resource this is.'),
    }),
  )
  .output(BuildingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingId = os
  .route({
    method: 'DELETE',
    path: '/admin/directory/v1/customer/{customer}/resources/buildings/{buildingId}',
    tags: ['resources'],
    description: 'Deletes a building.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      customer: type('string'),
      buildingId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingId = os
  .route({
    method: 'PATCH',
    path: '/admin/directory/v1/customer/{customer}/resources/buildings/{buildingId}',
    tags: ['resources'],
    description: 'Patches a building.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      customer: type('string'),
      buildingId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'coordinatesSource?': type(
        "'CLIENT_SPECIFIED' | 'RESOLVED_FROM_ADDRESS' | 'SOURCE_UNSPECIFIED'",
      ),
      'address?': BuildingAddressSchema,
      'buildingName?': type('string').describe(
        'The building name as seen by users in Calendar. Must be unique for the customer. For example, "NYC-CHEL". The maximum length is 100 characters.',
      ),
      'coordinates?': BuildingCoordinatesSchema,
      'description?': type('string').describe(
        'A brief description of the building. For example, "Chelsea Market".',
      ),
      'etags?': type('string').describe('ETag of the resource.'),
      'floorNames?': type('string[]').describe(
        'The display names for all floors in this building. The floors are expected to be sorted in ascending order, from lowest floor to highest floor. For example, ["B2", "B1", "L", "1", "2", "2M", "3", "PH"] Must contain at least one entry.',
      ),
      'kind?': type('string').describe('Kind of resource this is.'),
    }),
  )
  .output(BuildingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminDirectoryV1CustomerCustomerResourcesCalendars = os
  .route({
    method: 'GET',
    path: '/admin/directory/v1/customer/{customer}/resources/calendars',
    tags: ['resources'],
    description: 'Retrieves a list of calendar resources for an account.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      customer: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'orderBy?': type('string'),
      'pageToken?': type('string'),
      'query?': type('string'),
    }),
  )
  .output(CalendarResourcesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminDirectoryV1CustomerCustomerResourcesCalendars = os
  .route({
    method: 'POST',
    path: '/admin/directory/v1/customer/{customer}/resources/calendars',
    tags: ['resources'],
    description: 'Inserts a calendar resource.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      customer: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'buildingId?': type('string').describe(
        'Unique ID for the building a resource is located in.',
      ),
      'capacity?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Capacity of a resource, number of seats in a room.',
      ),
      'etags?': type('string').describe('ETag of the resource.'),
      'featureInstances?': type('unknown').describe(
        'Instances of features for the calendar resource.',
      ),
      'floorName?': type('string').describe('Name of the floor a resource is located on.'),
      'floorSection?': type('string').describe(
        'Name of the section within a floor a resource is located in.',
      ),
      'generatedResourceName?': type('string').describe(
        'The read-only auto-generated name of the calendar resource which includes metadata about the resource such as building name, floor, capacity, etc. For example, "NYC-2-Training Room 1A (16)".',
      ),
      'kind?': type('string').describe(
        'The type of the resource. For calendar resources, the value is `admin#directory#resources#calendars#CalendarResource`.',
      ),
      'resourceCategory?': type('string').describe(
        'The category of the calendar resource. Either CONFERENCE_ROOM or OTHER. Legacy data is set to CATEGORY_UNKNOWN.',
      ),
      'resourceDescription?': type('string').describe(
        'Description of the resource, visible only to admins.',
      ),
      'resourceEmail?': type('string').describe(
        'The read-only email for the calendar resource. Generated as part of creating a new calendar resource.',
      ),
      'resourceId?': type('string').describe('The unique ID for the calendar resource.'),
      'resourceName?': type('string').describe(
        'The name of the calendar resource. For example, "Training Room 1A".',
      ),
      'resourceType?': type('string').describe(
        'The type of the calendar resource, intended for non-room resources.',
      ),
      'userVisibleDescription?': type('string').describe(
        'Description of the resource, visible to users and admins.',
      ),
    }),
  )
  .output(CalendarResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceId = os
  .route({
    method: 'GET',
    path: '/admin/directory/v1/customer/{customer}/resources/calendars/{calendarResourceId}',
    tags: ['resources'],
    description: 'Retrieves a calendar resource.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      customer: type('string'),
      calendarResourceId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(CalendarResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceId = os
  .route({
    method: 'PUT',
    path: '/admin/directory/v1/customer/{customer}/resources/calendars/{calendarResourceId}',
    tags: ['resources'],
    description:
      'Updates a calendar resource. This method supports patch semantics, meaning you only need to include the fields you wish to update. Fields that are not present in the request will be preserved.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      customer: type('string'),
      calendarResourceId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'buildingId?': type('string').describe(
        'Unique ID for the building a resource is located in.',
      ),
      'capacity?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Capacity of a resource, number of seats in a room.',
      ),
      'etags?': type('string').describe('ETag of the resource.'),
      'featureInstances?': type('unknown').describe(
        'Instances of features for the calendar resource.',
      ),
      'floorName?': type('string').describe('Name of the floor a resource is located on.'),
      'floorSection?': type('string').describe(
        'Name of the section within a floor a resource is located in.',
      ),
      'generatedResourceName?': type('string').describe(
        'The read-only auto-generated name of the calendar resource which includes metadata about the resource such as building name, floor, capacity, etc. For example, "NYC-2-Training Room 1A (16)".',
      ),
      'kind?': type('string').describe(
        'The type of the resource. For calendar resources, the value is `admin#directory#resources#calendars#CalendarResource`.',
      ),
      'resourceCategory?': type('string').describe(
        'The category of the calendar resource. Either CONFERENCE_ROOM or OTHER. Legacy data is set to CATEGORY_UNKNOWN.',
      ),
      'resourceDescription?': type('string').describe(
        'Description of the resource, visible only to admins.',
      ),
      'resourceEmail?': type('string').describe(
        'The read-only email for the calendar resource. Generated as part of creating a new calendar resource.',
      ),
      'resourceId?': type('string').describe('The unique ID for the calendar resource.'),
      'resourceName?': type('string').describe(
        'The name of the calendar resource. For example, "Training Room 1A".',
      ),
      'resourceType?': type('string').describe(
        'The type of the calendar resource, intended for non-room resources.',
      ),
      'userVisibleDescription?': type('string').describe(
        'Description of the resource, visible to users and admins.',
      ),
    }),
  )
  .output(CalendarResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceId = os
  .route({
    method: 'DELETE',
    path: '/admin/directory/v1/customer/{customer}/resources/calendars/{calendarResourceId}',
    tags: ['resources'],
    description: 'Deletes a calendar resource.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      customer: type('string'),
      calendarResourceId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceId = os
  .route({
    method: 'PATCH',
    path: '/admin/directory/v1/customer/{customer}/resources/calendars/{calendarResourceId}',
    tags: ['resources'],
    description: 'Patches a calendar resource.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      customer: type('string'),
      calendarResourceId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'buildingId?': type('string').describe(
        'Unique ID for the building a resource is located in.',
      ),
      'capacity?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Capacity of a resource, number of seats in a room.',
      ),
      'etags?': type('string').describe('ETag of the resource.'),
      'featureInstances?': type('unknown').describe(
        'Instances of features for the calendar resource.',
      ),
      'floorName?': type('string').describe('Name of the floor a resource is located on.'),
      'floorSection?': type('string').describe(
        'Name of the section within a floor a resource is located in.',
      ),
      'generatedResourceName?': type('string').describe(
        'The read-only auto-generated name of the calendar resource which includes metadata about the resource such as building name, floor, capacity, etc. For example, "NYC-2-Training Room 1A (16)".',
      ),
      'kind?': type('string').describe(
        'The type of the resource. For calendar resources, the value is `admin#directory#resources#calendars#CalendarResource`.',
      ),
      'resourceCategory?': type('string').describe(
        'The category of the calendar resource. Either CONFERENCE_ROOM or OTHER. Legacy data is set to CATEGORY_UNKNOWN.',
      ),
      'resourceDescription?': type('string').describe(
        'Description of the resource, visible only to admins.',
      ),
      'resourceEmail?': type('string').describe(
        'The read-only email for the calendar resource. Generated as part of creating a new calendar resource.',
      ),
      'resourceId?': type('string').describe('The unique ID for the calendar resource.'),
      'resourceName?': type('string').describe(
        'The name of the calendar resource. For example, "Training Room 1A".',
      ),
      'resourceType?': type('string').describe(
        'The type of the calendar resource, intended for non-room resources.',
      ),
      'userVisibleDescription?': type('string').describe(
        'Description of the resource, visible to users and admins.',
      ),
    }),
  )
  .output(CalendarResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminDirectoryV1CustomerCustomerResourcesFeatures = os
  .route({
    method: 'GET',
    path: '/admin/directory/v1/customer/{customer}/resources/features',
    tags: ['resources'],
    description: 'Retrieves a list of features for an account.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      customer: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'pageToken?': type('string'),
    }),
  )
  .output(FeaturesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminDirectoryV1CustomerCustomerResourcesFeatures = os
  .route({
    method: 'POST',
    path: '/admin/directory/v1/customer/{customer}/resources/features',
    tags: ['resources'],
    description: 'Inserts a feature.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      customer: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'etags?': type('string').describe('ETag of the resource.'),
      'kind?': type('string').describe('Kind of resource this is.'),
      'name?': type('string').describe('The name of the feature.'),
    }),
  )
  .output(FeatureSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKey = os
  .route({
    method: 'GET',
    path: '/admin/directory/v1/customer/{customer}/resources/features/{featureKey}',
    tags: ['resources'],
    description: 'Retrieves a feature.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      customer: type('string'),
      featureKey: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(FeatureSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKey = os
  .route({
    method: 'PUT',
    path: '/admin/directory/v1/customer/{customer}/resources/features/{featureKey}',
    tags: ['resources'],
    description: 'Updates a feature.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      customer: type('string'),
      featureKey: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'etags?': type('string').describe('ETag of the resource.'),
      'kind?': type('string').describe('Kind of resource this is.'),
      'name?': type('string').describe('The name of the feature.'),
    }),
  )
  .output(FeatureSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKey = os
  .route({
    method: 'DELETE',
    path: '/admin/directory/v1/customer/{customer}/resources/features/{featureKey}',
    tags: ['resources'],
    description: 'Deletes a feature.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      customer: type('string'),
      featureKey: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKey = os
  .route({
    method: 'PATCH',
    path: '/admin/directory/v1/customer/{customer}/resources/features/{featureKey}',
    tags: ['resources'],
    description: 'Patches a feature.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      customer: type('string'),
      featureKey: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'etags?': type('string').describe('ETag of the resource.'),
      'kind?': type('string').describe('Kind of resource this is.'),
      'name?': type('string').describe('The name of the feature.'),
    }),
  )
  .output(FeatureSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminDirectoryV1CustomerCustomerResourcesFeaturesOldNameRename = os
  .route({
    method: 'POST',
    path: '/admin/directory/v1/customer/{customer}/resources/features/{oldName}/rename',
    tags: ['resources'],
    description: 'Renames a feature.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      customer: type('string'),
      oldName: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'newName?': type('string').describe('New name of the feature.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminDirectoryV1CustomerCustomerRoleassignments = os
  .route({
    method: 'GET',
    path: '/admin/directory/v1/customer/{customer}/roleassignments',
    tags: ['roleAssignments'],
    description: 'Retrieves a paginated list of all roleAssignments.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      customer: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'includeIndirectRoleAssignments?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'pageToken?': type('string'),
      'roleId?': type('string'),
      'userKey?': type('string'),
    }),
  )
  .output(RoleAssignmentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminDirectoryV1CustomerCustomerRoleassignments = os
  .route({
    method: 'POST',
    path: '/admin/directory/v1/customer/{customer}/roleassignments',
    tags: ['roleAssignments'],
    description: 'Creates a role assignment.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      customer: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'assignedTo?': type('string').describe(
        'The unique ID of the entity this role is assigned to—either the `user_id` of a user, the `group_id` of a group, or the `uniqueId` of a service account as defined in [Identity and Access Management (IAM)](https://cloud.google.com/iam/docs/reference/rest/v1/projects.serviceAccounts).',
      ),
      'assigneeType?': type("'user' | 'group'").describe(
        'Output only. The type of the assignee (`USER` or `GROUP`).',
      ),
      'etag?': type('string').describe('ETag of the resource.'),
      'kind?': type('string').describe(
        'The type of the API resource. This is always `admin#directory#roleAssignment`.',
      ),
      'orgUnitId?': type('string').describe(
        'If the role is restricted to an organization unit, this contains the ID for the organization unit the exercise of this role is restricted to.',
      ),
      'roleAssignmentId?': type('string').describe('ID of this roleAssignment.'),
      'roleId?': type('string').describe('The ID of the role that is assigned.'),
      'scopeType?': type('string').describe('The scope in which this role is assigned.'),
    }),
  )
  .output(RoleAssignmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminDirectoryV1CustomerCustomerRoleassignmentsRoleAssignmentId = os
  .route({
    method: 'GET',
    path: '/admin/directory/v1/customer/{customer}/roleassignments/{roleAssignmentId}',
    tags: ['roleAssignments'],
    description: 'Retrieves a role assignment.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      customer: type('string'),
      roleAssignmentId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(RoleAssignmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminDirectoryV1CustomerCustomerRoleassignmentsRoleAssignmentId = os
  .route({
    method: 'DELETE',
    path: '/admin/directory/v1/customer/{customer}/roleassignments/{roleAssignmentId}',
    tags: ['roleAssignments'],
    description: 'Deletes a role assignment.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      customer: type('string'),
      roleAssignmentId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminDirectoryV1CustomerCustomerRoles = os
  .route({
    method: 'GET',
    path: '/admin/directory/v1/customer/{customer}/roles',
    tags: ['roles'],
    description: 'Retrieves a paginated list of all the roles in a domain.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      customer: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'pageToken?': type('string'),
    }),
  )
  .output(RolesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminDirectoryV1CustomerCustomerRoles = os
  .route({
    method: 'POST',
    path: '/admin/directory/v1/customer/{customer}/roles',
    tags: ['roles'],
    description: 'Creates a role.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      customer: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'etag?': type('string').describe('ETag of the resource.'),
      'isSuperAdminRole?': type('boolean').describe(
        'Returns `true` if the role is a super admin role.',
      ),
      'isSystemRole?': type('boolean').describe(
        'Returns `true` if this is a pre-defined system role.',
      ),
      'kind?': type('string').describe(
        'The type of the API resource. This is always `admin#directory#role`.',
      ),
      'roleDescription?': type('string').describe('A short description of the role.'),
      'roleId?': type('string').describe('ID of the role.'),
      'roleName?': type('string').describe('Name of the role.'),
      'rolePrivileges?': type(
        type({
          'privilegeName?': type('string').describe('The name of the privilege.'),
          'serviceId?': type('string').describe(
            'The obfuscated ID of the service this privilege is for. This value is returned with [`Privileges.list()`](/admin-sdk/directory/v1/reference/privileges/list).',
          ),
        }),
      )
        .array()
        .describe('The set of privileges that are granted to this role.'),
    }),
  )
  .output(RoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminDirectoryV1CustomerCustomerRolesALLPrivileges = os
  .route({
    method: 'GET',
    path: '/admin/directory/v1/customer/{customer}/roles/ALL/privileges',
    tags: ['privileges'],
    description: 'Retrieves a paginated list of all privileges for a customer.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      customer: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(PrivilegesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminDirectoryV1CustomerCustomerRolesRoleId = os
  .route({
    method: 'GET',
    path: '/admin/directory/v1/customer/{customer}/roles/{roleId}',
    tags: ['roles'],
    description: 'Retrieves a role.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      customer: type('string'),
      roleId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(RoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminDirectoryV1CustomerCustomerRolesRoleId = os
  .route({
    method: 'PUT',
    path: '/admin/directory/v1/customer/{customer}/roles/{roleId}',
    tags: ['roles'],
    description: 'Updates a role.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      customer: type('string'),
      roleId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'etag?': type('string').describe('ETag of the resource.'),
      'isSuperAdminRole?': type('boolean').describe(
        'Returns `true` if the role is a super admin role.',
      ),
      'isSystemRole?': type('boolean').describe(
        'Returns `true` if this is a pre-defined system role.',
      ),
      'kind?': type('string').describe(
        'The type of the API resource. This is always `admin#directory#role`.',
      ),
      'roleDescription?': type('string').describe('A short description of the role.'),
      'roleName?': type('string').describe('Name of the role.'),
      'rolePrivileges?': type(
        type({
          'privilegeName?': type('string').describe('The name of the privilege.'),
          'serviceId?': type('string').describe(
            'The obfuscated ID of the service this privilege is for. This value is returned with [`Privileges.list()`](/admin-sdk/directory/v1/reference/privileges/list).',
          ),
        }),
      )
        .array()
        .describe('The set of privileges that are granted to this role.'),
    }),
  )
  .output(RoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminDirectoryV1CustomerCustomerRolesRoleId = os
  .route({
    method: 'DELETE',
    path: '/admin/directory/v1/customer/{customer}/roles/{roleId}',
    tags: ['roles'],
    description: 'Deletes a role.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      customer: type('string'),
      roleId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAdminDirectoryV1CustomerCustomerRolesRoleId = os
  .route({
    method: 'PATCH',
    path: '/admin/directory/v1/customer/{customer}/roles/{roleId}',
    tags: ['roles'],
    description: 'Patches a role.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      customer: type('string'),
      roleId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'etag?': type('string').describe('ETag of the resource.'),
      'isSuperAdminRole?': type('boolean').describe(
        'Returns `true` if the role is a super admin role.',
      ),
      'isSystemRole?': type('boolean').describe(
        'Returns `true` if this is a pre-defined system role.',
      ),
      'kind?': type('string').describe(
        'The type of the API resource. This is always `admin#directory#role`.',
      ),
      'roleDescription?': type('string').describe('A short description of the role.'),
      'roleName?': type('string').describe('Name of the role.'),
      'rolePrivileges?': type(
        type({
          'privilegeName?': type('string').describe('The name of the privilege.'),
          'serviceId?': type('string').describe(
            'The obfuscated ID of the service this privilege is for. This value is returned with [`Privileges.list()`](/admin-sdk/directory/v1/reference/privileges/list).',
          ),
        }),
      )
        .array()
        .describe('The set of privileges that are granted to this role.'),
    }),
  )
  .output(RoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminDirectoryV1CustomersCustomerKey = os
  .route({
    method: 'GET',
    path: '/admin/directory/v1/customers/{customerKey}',
    tags: ['customers'],
    description: 'Retrieves a customer.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      customerKey: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(CustomerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminDirectoryV1CustomersCustomerKey = os
  .route({
    method: 'PUT',
    path: '/admin/directory/v1/customers/{customerKey}',
    tags: ['customers'],
    description: 'Updates a customer.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      customerKey: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'alternateEmail?': type('string').describe(
        "The customer's secondary contact email address. This email address cannot be on the same domain as the `customerDomain`",
      ),
      'customerCreationTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe("The customer's creation time (Readonly)"),
      'customerDomain?': type('string').describe(
        "The customer's primary domain name string. Do not include the `www` prefix when creating a new customer.",
      ),
      'etag?': type('string').describe('ETag of the resource.'),
      'id?': type('string').describe(
        "The unique ID for the customer's Google Workspace account. (Readonly)",
      ),
      'kind?': type('string').describe(
        'Identifies the resource as a customer. Value: `admin#directory#customer`',
      ),
      'language?': type('string').describe(
        "The customer's ISO 639-2 language code. See the [Language Codes](/admin-sdk/directory/v1/languages) page for the list of supported codes. Valid language codes outside the supported set will be accepted by the API but may lead to unexpected behavior. The default value is `en`.",
      ),
      'phoneNumber?': type('string').describe(
        "The customer's contact phone number in [E.164](https://en.wikipedia.org/wiki/E.164) format.",
      ),
      'postalAddress?': CustomerPostalAddressSchema,
    }),
  )
  .output(CustomerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAdminDirectoryV1CustomersCustomerKey = os
  .route({
    method: 'PATCH',
    path: '/admin/directory/v1/customers/{customerKey}',
    tags: ['customers'],
    description: 'Patches a customer.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      customerKey: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'alternateEmail?': type('string').describe(
        "The customer's secondary contact email address. This email address cannot be on the same domain as the `customerDomain`",
      ),
      'customerCreationTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe("The customer's creation time (Readonly)"),
      'customerDomain?': type('string').describe(
        "The customer's primary domain name string. Do not include the `www` prefix when creating a new customer.",
      ),
      'etag?': type('string').describe('ETag of the resource.'),
      'id?': type('string').describe(
        "The unique ID for the customer's Google Workspace account. (Readonly)",
      ),
      'kind?': type('string').describe(
        'Identifies the resource as a customer. Value: `admin#directory#customer`',
      ),
      'language?': type('string').describe(
        "The customer's ISO 639-2 language code. See the [Language Codes](/admin-sdk/directory/v1/languages) page for the list of supported codes. Valid language codes outside the supported set will be accepted by the API but may lead to unexpected behavior. The default value is `en`.",
      ),
      'phoneNumber?': type('string').describe(
        "The customer's contact phone number in [E.164](https://en.wikipedia.org/wiki/E.164) format.",
      ),
      'postalAddress?': CustomerPostalAddressSchema,
    }),
  )
  .output(CustomerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminDirectoryV1Groups = os
  .route({
    method: 'GET',
    path: '/admin/directory/v1/groups',
    tags: ['groups'],
    description: 'Retrieves all groups of a domain or of a user given a userKey (paginated).',
    successDescription: 'Successful response',
  })
  .input(
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'customer?': type('string'),
      'domain?': type('string'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'orderBy?': type("'email'"),
      'pageToken?': type('string'),
      'query?': type('string'),
      'sortOrder?': type("'ASCENDING' | 'DESCENDING'"),
      'userKey?': type('string'),
    }),
  )
  .output(GroupsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminDirectoryV1Groups = os
  .route({
    method: 'POST',
    path: '/admin/directory/v1/groups',
    tags: ['groups'],
    description: 'Creates a group.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'adminCreated?': type('boolean').describe(
        'Read-only. Value is `true` if this group was created by an administrator rather than a user.',
      ),
      'aliases?': type('string[]').describe(
        "Read-only. The list of a group's alias email addresses. To add, update, or remove a group's aliases, use the `groups.aliases` methods. If edited in a group's POST or PUT request, the edit is ignored.",
      ),
      'description?': type('string').describe(
        'An extended description to help users determine the purpose of a group. For example, you can include information about who should join the group, the types of messages to send to the group, links to FAQs about the group, or related groups. Maximum length is `4,096` characters.',
      ),
      'directMembersCount?': type('string').describe(
        'The number of users that are direct members of the group. If a group is a member (child) of this group (the parent), members of the child group are not counted in the `directMembersCount` property of the parent group.',
      ),
      'email?': type('string').describe(
        "The group's email address. If your account has multiple domains, select the appropriate domain for the email address. The `email` must be unique. This property is required when creating a group. Group email addresses are subject to the same character usage rules as usernames, see the [help center](https://support.google.com/a/answer/9193374) for details.",
      ),
      'etag?': type('string').describe('ETag of the resource.'),
      'id?': type('string').describe(
        "Read-only. The unique ID of a group. A group `id` can be used as a group request URI's `groupKey`.",
      ),
      'kind?': type('string').describe(
        'The type of the API resource. For Groups resources, the value is `admin#directory#group`.',
      ),
      'name?': type('string').describe("The group's display name."),
      'nonEditableAliases?': type('string[]').describe(
        "Read-only. The list of the group's non-editable alias email addresses that are outside of the account's primary domain or subdomains. These are functioning email addresses used by the group. This is a read-only property returned in the API's response for a group. If edited in a group's POST or PUT request, the edit is ignored.",
      ),
    }),
  )
  .output(GroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminDirectoryV1GroupsGroupKey = os
  .route({
    method: 'GET',
    path: '/admin/directory/v1/groups/{groupKey}',
    tags: ['groups'],
    description: "Retrieves a group's properties.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      groupKey: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(GroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminDirectoryV1GroupsGroupKey = os
  .route({
    method: 'PUT',
    path: '/admin/directory/v1/groups/{groupKey}',
    tags: ['groups'],
    description: "Updates a group's properties.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      groupKey: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'adminCreated?': type('boolean').describe(
        'Read-only. Value is `true` if this group was created by an administrator rather than a user.',
      ),
      'aliases?': type('string[]').describe(
        "Read-only. The list of a group's alias email addresses. To add, update, or remove a group's aliases, use the `groups.aliases` methods. If edited in a group's POST or PUT request, the edit is ignored.",
      ),
      'description?': type('string').describe(
        'An extended description to help users determine the purpose of a group. For example, you can include information about who should join the group, the types of messages to send to the group, links to FAQs about the group, or related groups. Maximum length is `4,096` characters.',
      ),
      'directMembersCount?': type('string').describe(
        'The number of users that are direct members of the group. If a group is a member (child) of this group (the parent), members of the child group are not counted in the `directMembersCount` property of the parent group.',
      ),
      'email?': type('string').describe(
        "The group's email address. If your account has multiple domains, select the appropriate domain for the email address. The `email` must be unique. This property is required when creating a group. Group email addresses are subject to the same character usage rules as usernames, see the [help center](https://support.google.com/a/answer/9193374) for details.",
      ),
      'etag?': type('string').describe('ETag of the resource.'),
      'id?': type('string').describe(
        "Read-only. The unique ID of a group. A group `id` can be used as a group request URI's `groupKey`.",
      ),
      'kind?': type('string').describe(
        'The type of the API resource. For Groups resources, the value is `admin#directory#group`.',
      ),
      'name?': type('string').describe("The group's display name."),
      'nonEditableAliases?': type('string[]').describe(
        "Read-only. The list of the group's non-editable alias email addresses that are outside of the account's primary domain or subdomains. These are functioning email addresses used by the group. This is a read-only property returned in the API's response for a group. If edited in a group's POST or PUT request, the edit is ignored.",
      ),
    }),
  )
  .output(GroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminDirectoryV1GroupsGroupKey = os
  .route({
    method: 'DELETE',
    path: '/admin/directory/v1/groups/{groupKey}',
    tags: ['groups'],
    description: 'Deletes a group.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      groupKey: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAdminDirectoryV1GroupsGroupKey = os
  .route({
    method: 'PATCH',
    path: '/admin/directory/v1/groups/{groupKey}',
    tags: ['groups'],
    description:
      "Updates a group's properties. This method supports [patch semantics](/admin-sdk/directory/v1/guides/performance#patch).",
    successDescription: 'Successful response',
  })
  .input(
    type({
      groupKey: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'adminCreated?': type('boolean').describe(
        'Read-only. Value is `true` if this group was created by an administrator rather than a user.',
      ),
      'aliases?': type('string[]').describe(
        "Read-only. The list of a group's alias email addresses. To add, update, or remove a group's aliases, use the `groups.aliases` methods. If edited in a group's POST or PUT request, the edit is ignored.",
      ),
      'description?': type('string').describe(
        'An extended description to help users determine the purpose of a group. For example, you can include information about who should join the group, the types of messages to send to the group, links to FAQs about the group, or related groups. Maximum length is `4,096` characters.',
      ),
      'directMembersCount?': type('string').describe(
        'The number of users that are direct members of the group. If a group is a member (child) of this group (the parent), members of the child group are not counted in the `directMembersCount` property of the parent group.',
      ),
      'email?': type('string').describe(
        "The group's email address. If your account has multiple domains, select the appropriate domain for the email address. The `email` must be unique. This property is required when creating a group. Group email addresses are subject to the same character usage rules as usernames, see the [help center](https://support.google.com/a/answer/9193374) for details.",
      ),
      'etag?': type('string').describe('ETag of the resource.'),
      'id?': type('string').describe(
        "Read-only. The unique ID of a group. A group `id` can be used as a group request URI's `groupKey`.",
      ),
      'kind?': type('string').describe(
        'The type of the API resource. For Groups resources, the value is `admin#directory#group`.',
      ),
      'name?': type('string').describe("The group's display name."),
      'nonEditableAliases?': type('string[]').describe(
        "Read-only. The list of the group's non-editable alias email addresses that are outside of the account's primary domain or subdomains. These are functioning email addresses used by the group. This is a read-only property returned in the API's response for a group. If edited in a group's POST or PUT request, the edit is ignored.",
      ),
    }),
  )
  .output(GroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminDirectoryV1GroupsGroupKeyAliases = os
  .route({
    method: 'GET',
    path: '/admin/directory/v1/groups/{groupKey}/aliases',
    tags: ['groups'],
    description: 'Lists all aliases for a group.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      groupKey: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(AliasesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminDirectoryV1GroupsGroupKeyAliases = os
  .route({
    method: 'POST',
    path: '/admin/directory/v1/groups/{groupKey}/aliases',
    tags: ['groups'],
    description: 'Adds an alias for the group.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      groupKey: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'alias?': type('string'),
      'etag?': type('string'),
      'id?': type('string'),
      'kind?': type('string'),
      'primaryEmail?': type('string'),
    }),
  )
  .output(AliasSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminDirectoryV1GroupsGroupKeyAliasesAlias = os
  .route({
    method: 'DELETE',
    path: '/admin/directory/v1/groups/{groupKey}/aliases/{alias}',
    tags: ['groups'],
    description: 'Removes an alias.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      groupKey: type('string'),
      alias: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminDirectoryV1GroupsGroupKeyHasMemberMemberKey = os
  .route({
    method: 'GET',
    path: '/admin/directory/v1/groups/{groupKey}/hasMember/{memberKey}',
    tags: ['members'],
    description:
      "Checks whether the given user is a member of the group. Membership can be direct or nested, but if nested, the `memberKey` and `groupKey` must be entities in the same domain or an `Invalid input` error is returned. To check for nested memberships that include entities outside of the group's domain, use the [`checkTransitiveMembership()`](https://cloud.google.com/identity/docs/reference/rest/v1/groups.memberships/checkTransitiveMembership) method in the Cloud Identity Groups API.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      groupKey: type('string'),
      memberKey: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(MembersHasMemberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminDirectoryV1GroupsGroupKeyMembers = os
  .route({
    method: 'GET',
    path: '/admin/directory/v1/groups/{groupKey}/members',
    tags: ['members'],
    description:
      'Retrieves a paginated list of all members in a group. This method times out after 60 minutes. For more information, see [Troubleshoot error codes](https://developers.google.com/admin-sdk/directory/v1/guides/troubleshoot-error-codes).',
    successDescription: 'Successful response',
  })
  .input(
    type({
      groupKey: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'includeDerivedMembership?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'pageToken?': type('string'),
      'roles?': type('string'),
    }),
  )
  .output(MembersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminDirectoryV1GroupsGroupKeyMembers = os
  .route({
    method: 'POST',
    path: '/admin/directory/v1/groups/{groupKey}/members',
    tags: ['members'],
    description: 'Adds a user to the specified group.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      groupKey: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'delivery_settings?': type('string').describe(
        'Defines mail delivery preferences of member. This field is only supported by `insert`, `update`, and `get` methods.',
      ),
      'email?': type('string').describe(
        "The member's email address. A member can be a user or another group. This property is required when adding a member to a group. The `email` must be unique and cannot be an alias of another group. If the email address is changed, the API automatically reflects the email address changes.",
      ),
      'etag?': type('string').describe('ETag of the resource.'),
      'id?': type('string').describe(
        "The unique ID of the group member. A member `id` can be used as a member request URI's `memberKey`.",
      ),
      'kind?': type('string').describe(
        'The type of the API resource. For Members resources, the value is `admin#directory#member`.',
      ),
      'role?': type('string').describe(
        "The member's role in a group. The API returns an error for cycles in group memberships. For example, if `group1` is a member of `group2`, `group2` cannot be a member of `group1`. For more information about a member's role, see the [administration help center](https://support.google.com/a/answer/167094).",
      ),
      'status?': type('string').describe('Status of member (Immutable)'),
      'type?': type('string').describe('The type of group member.'),
    }),
  )
  .output(MemberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminDirectoryV1GroupsGroupKeyMembersMemberKey = os
  .route({
    method: 'GET',
    path: '/admin/directory/v1/groups/{groupKey}/members/{memberKey}',
    tags: ['members'],
    description: "Retrieves a group member's properties.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      groupKey: type('string'),
      memberKey: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(MemberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminDirectoryV1GroupsGroupKeyMembersMemberKey = os
  .route({
    method: 'PUT',
    path: '/admin/directory/v1/groups/{groupKey}/members/{memberKey}',
    tags: ['members'],
    description: 'Updates the membership of a user in the specified group.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      groupKey: type('string'),
      memberKey: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'delivery_settings?': type('string').describe(
        'Defines mail delivery preferences of member. This field is only supported by `insert`, `update`, and `get` methods.',
      ),
      'email?': type('string').describe(
        "The member's email address. A member can be a user or another group. This property is required when adding a member to a group. The `email` must be unique and cannot be an alias of another group. If the email address is changed, the API automatically reflects the email address changes.",
      ),
      'etag?': type('string').describe('ETag of the resource.'),
      'id?': type('string').describe(
        "The unique ID of the group member. A member `id` can be used as a member request URI's `memberKey`.",
      ),
      'kind?': type('string').describe(
        'The type of the API resource. For Members resources, the value is `admin#directory#member`.',
      ),
      'role?': type('string').describe(
        "The member's role in a group. The API returns an error for cycles in group memberships. For example, if `group1` is a member of `group2`, `group2` cannot be a member of `group1`. For more information about a member's role, see the [administration help center](https://support.google.com/a/answer/167094).",
      ),
      'status?': type('string').describe('Status of member (Immutable)'),
      'type?': type('string').describe('The type of group member.'),
    }),
  )
  .output(MemberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminDirectoryV1GroupsGroupKeyMembersMemberKey = os
  .route({
    method: 'DELETE',
    path: '/admin/directory/v1/groups/{groupKey}/members/{memberKey}',
    tags: ['members'],
    description: 'Removes a member from a group.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      groupKey: type('string'),
      memberKey: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAdminDirectoryV1GroupsGroupKeyMembersMemberKey = os
  .route({
    method: 'PATCH',
    path: '/admin/directory/v1/groups/{groupKey}/members/{memberKey}',
    tags: ['members'],
    description:
      'Updates the membership properties of a user in the specified group. This method supports [patch semantics](/admin-sdk/directory/v1/guides/performance#patch).',
    successDescription: 'Successful response',
  })
  .input(
    type({
      groupKey: type('string'),
      memberKey: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'delivery_settings?': type('string').describe(
        'Defines mail delivery preferences of member. This field is only supported by `insert`, `update`, and `get` methods.',
      ),
      'email?': type('string').describe(
        "The member's email address. A member can be a user or another group. This property is required when adding a member to a group. The `email` must be unique and cannot be an alias of another group. If the email address is changed, the API automatically reflects the email address changes.",
      ),
      'etag?': type('string').describe('ETag of the resource.'),
      'id?': type('string').describe(
        "The unique ID of the group member. A member `id` can be used as a member request URI's `memberKey`.",
      ),
      'kind?': type('string').describe(
        'The type of the API resource. For Members resources, the value is `admin#directory#member`.',
      ),
      'role?': type('string').describe(
        "The member's role in a group. The API returns an error for cycles in group memberships. For example, if `group1` is a member of `group2`, `group2` cannot be a member of `group1`. For more information about a member's role, see the [administration help center](https://support.google.com/a/answer/167094).",
      ),
      'status?': type('string').describe('Status of member (Immutable)'),
      'type?': type('string').describe('The type of group member.'),
    }),
  )
  .output(MemberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminDirectoryV1Users = os
  .route({
    method: 'GET',
    path: '/admin/directory/v1/users',
    tags: ['users'],
    description: 'Retrieves a paginated list of either deleted users or all users in a domain.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'customFieldMask?': type('string'),
      'customer?': type('string'),
      'domain?': type('string'),
      'event?': type("'add' | 'delete' | 'makeAdmin' | 'undelete' | 'update'"),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'orderBy?': type("'email' | 'familyName' | 'givenName'"),
      'pageToken?': type('string'),
      'projection?': type("'basic' | 'custom' | 'full'"),
      'query?': type('string'),
      'showDeleted?': type('string'),
      'sortOrder?': type("'ASCENDING' | 'DESCENDING'"),
      'viewType?': type("'admin_view' | 'domain_public'"),
    }),
  )
  .output(UsersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminDirectoryV1Users = os
  .route({
    method: 'POST',
    path: '/admin/directory/v1/users',
    tags: ['users'],
    description:
      'Creates a user. Mutate calls immediately following user creation might sometimes fail as the user isn\'t fully created due to propagation delay in our backends. Check the error details for the "User creation is not complete" message to see if this is the case. Retrying the calls after some time can help in this case.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'resolveConflictAccount?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'addresses?': type('unknown').describe(
        "The list of the user's addresses. The maximum allowed data size for this field is 10KB.",
      ),
      'agreedToTerms?': type('boolean').describe(
        'Output only. This property is `true` if the user has completed an initial login and accepted the Terms of Service agreement.',
      ),
      'aliases?': type('string[]').describe(
        "Output only. The list of the user's alias email addresses.",
      ),
      'archived?': type('boolean').describe('Indicates if user is archived.'),
      'changePasswordAtNextLogin?': type('boolean').describe(
        "Indicates if the user is forced to change their password at next login. This setting doesn't apply when [the user signs in via a third-party identity provider](https://support.google.com/a/answer/60224).",
      ),
      'creationTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe("User's G Suite account creation time. (Read-only)"),
      'customSchemas?': type({ '[string]': UserCustomPropertiesSchema }).describe(
        "Custom fields of the user. The key is a `schema_name` and its values are `'field_name': 'field_value'`.",
      ),
      'customerId?': type('string').describe(
        "Output only. The customer ID to [retrieve all account users](/admin-sdk/directory/v1/guides/manage-users.html#get_all_users). You can use the alias `my_customer` to represent your account's `customerId`. As a reseller administrator, you can use the resold customer account's `customerId`. To get a `customerId`, use the account's primary domain in the `domain` parameter of a [users.list](/admin-sdk/directory/v1/reference/users/list) request.",
      ),
      'deletionTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'emails?': type('unknown').describe(
        "The list of the user's email addresses. The maximum allowed data size for this field is 10KB. This excludes `publicKeyEncryptionCertificates`.",
      ),
      'etag?': type('string').describe('Output only. ETag of the resource.'),
      'externalIds?': type('unknown').describe(
        'The list of external IDs for the user, such as an employee or network ID. The maximum allowed data size for this field is 2KB.',
      ),
      'gender?': type('unknown').describe(
        "The user's gender. The maximum allowed data size for this field is 1KB.",
      ),
      'hashFunction?': type('string').describe(
        'Stores the hash format of the `password` property. The following `hashFunction` values are allowed: * `MD5` - Accepts simple hex-encoded values. * `SHA-1` - Accepts simple hex-encoded values. * `crypt` - Compliant with the [C crypt library](https://en.wikipedia.org/wiki/Crypt_%28C%29). Supports the DES, MD5 (hash prefix `$1$`), SHA-256 (hash prefix `$5$`), and SHA-512 (hash prefix `$6$`) hash algorithms. If rounds are specified as part of the prefix, they must be 10,000 or fewer.',
      ),
      'id?': type('string').describe(
        "The unique ID for the user. A user `id` can be used as a user request URI's `userKey`.",
      ),
      'ims?': type('unknown').describe(
        "The list of the user's Instant Messenger (IM) accounts. A user account can have multiple ims properties. But, only one of these ims properties can be the primary IM contact. The maximum allowed data size for this field is 2KB.",
      ),
      'includeInGlobalAddressList?': type('boolean').describe(
        "Indicates if the user's profile is visible in the Google Workspace global address list when the contact sharing feature is enabled for the domain. For more information about excluding user profiles, see the [administration help center](https://support.google.com/a/answer/1285988).",
      ),
      'ipWhitelisted?': type('boolean').describe(
        "If `true`, the user's IP address is subject to a deprecated IP address [`allowlist`](https://support.google.com/a/answer/60752) configuration.",
      ),
      'isAdmin?': type('boolean').describe(
        'Output only. Indicates a user with super admininistrator privileges. The `isAdmin` property can only be edited in the [Make a user an administrator](/admin-sdk/directory/v1/guides/manage-users.html#make_admin) operation ( [makeAdmin](/admin-sdk/directory/v1/reference/users/makeAdmin.html) method). If edited in the user [insert](/admin-sdk/directory/v1/reference/users/insert.html) or [update](/admin-sdk/directory/v1/reference/users/update.html) methods, the edit is ignored by the API service.',
      ),
      'isDelegatedAdmin?': type('boolean').describe(
        'Output only. Indicates if the user is a delegated administrator. Delegated administrators are supported by the API but cannot create or undelete users, or make users administrators. These requests are ignored by the API service. Roles and privileges for administrators are assigned using the [Admin console](https://support.google.com/a/answer/33325).',
      ),
      'isEnforcedIn2Sv?': type('boolean').describe(
        'Output only. Is 2-step verification enforced (Read-only)',
      ),
      'isEnrolledIn2Sv?': type('boolean').describe(
        'Output only. Is enrolled in 2-step verification (Read-only)',
      ),
      'isMailboxSetup?': type('boolean').describe(
        "Output only. Indicates if the user's Google mailbox is created. This property is only applicable if the user has been assigned a Gmail license.",
      ),
      'keywords?': type('unknown').describe(
        "The list of the user's keywords. The maximum allowed data size for this field is 1KB.",
      ),
      'kind?': type('string').describe(
        'Output only. The type of the API resource. For Users resources, the value is `admin#directory#user`.',
      ),
      'languages?': type('unknown').describe(
        "The user's languages. The maximum allowed data size for this field is 1KB.",
      ),
      'lastLoginTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe("User's last login time. (Read-only)"),
      'locations?': type('unknown').describe(
        "The user's locations. The maximum allowed data size for this field is 10KB.",
      ),
      'name?': UserNameSchema,
      'nonEditableAliases?': type('string[]').describe(
        "Output only. The list of the user's non-editable alias email addresses. These are typically outside the account's primary domain or sub-domain.",
      ),
      'notes?': type('unknown').describe('Notes for the user.'),
      'orgUnitPath?': type('string').describe(
        'The full path of the parent organization associated with the user. If the parent organization is the top-level, it is represented as a forward slash (`/`).',
      ),
      'organizations?': type('unknown').describe(
        'The list of organizations the user belongs to. The maximum allowed data size for this field is 10KB.',
      ),
      'password?': type('string').describe("User's password"),
      'phones?': type('unknown').describe(
        "The list of the user's phone numbers. The maximum allowed data size for this field is 1KB.",
      ),
      'posixAccounts?': type('unknown').describe(
        'The list of [POSIX](https://www.opengroup.org/austin/papers/posix_faq.html) account information for the user.',
      ),
      'primaryEmail?': type('string').describe(
        "The user's primary email address. This property is required in a request to create a user account. The `primaryEmail` must be unique and cannot be an alias of another user.",
      ),
      'recoveryEmail?': type('string').describe('Recovery email of the user.'),
      'recoveryPhone?': type('string').describe(
        'Recovery phone of the user. The phone number must be in the E.164 format, starting with the plus sign (+). Example: *+16506661212*.',
      ),
      'relations?': type('unknown').describe(
        "The list of the user's relationships to other users. The maximum allowed data size for this field is 2KB.",
      ),
      'sshPublicKeys?': type('unknown').describe('A list of SSH public keys.'),
      'suspended?': type('boolean').describe('Indicates if user is suspended.'),
      'suspensionReason?': type('string').describe(
        'Output only. Has the reason a user account is suspended either by the administrator or by Google at the time of suspension. The property is returned only if the `suspended` property is `true`.',
      ),
      'thumbnailPhotoEtag?': type('string').describe(
        "Output only. ETag of the user's photo (Read-only)",
      ),
      'thumbnailPhotoUrl?': type('string').describe(
        "Output only. The URL of the user's profile photo. The URL might be temporary or private.",
      ),
      'websites?': type('unknown').describe(
        "The user's websites. The maximum allowed data size for this field is 2KB.",
      ),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminDirectoryV1UsersWatch = os
  .route({
    method: 'POST',
    path: '/admin/directory/v1/users/watch',
    tags: ['users'],
    description: 'Watches for changes in users list.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'customFieldMask?': type('string'),
      'customer?': type('string'),
      'domain?': type('string'),
      'event?': type("'add' | 'delete' | 'makeAdmin' | 'undelete' | 'update'"),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'orderBy?': type("'email' | 'familyName' | 'givenName'"),
      'pageToken?': type('string'),
      'projection?': type("'basic' | 'custom' | 'full'"),
      'query?': type('string'),
      'showDeleted?': type('string'),
      'sortOrder?': type("'ASCENDING' | 'DESCENDING'"),
      'viewType?': type("'admin_view' | 'domain_public'"),
      'address?': type('string').describe(
        'The address where notifications are delivered for this channel.',
      ),
      'expiration?': type('string').describe(
        'Date and time of notification channel expiration, expressed as a Unix timestamp, in milliseconds. Optional.',
      ),
      'id?': type('string').describe(
        'A UUID or similar unique string that identifies this channel.',
      ),
      'kind?': type('string').describe(
        'Identifies this as a notification channel used to watch for changes to a resource, which is `api#channel`.',
      ),
      'params?': type({ '[string]': 'string' }).describe(
        'Additional parameters controlling delivery channel behavior. Optional. For example, `params.ttl` specifies the time-to-live in seconds for the notification channel, where the default is 2 hours and the maximum TTL is 2 days.',
      ),
      'payload?': type('boolean').describe(
        'A Boolean value to indicate whether payload is wanted. Optional.',
      ),
      'resourceId?': type('string').describe(
        'An opaque ID that identifies the resource being watched on this channel. Stable across different API versions.',
      ),
      'resourceUri?': type('string').describe(
        'A version-specific identifier for the watched resource.',
      ),
      'token?': type('string').describe(
        'An arbitrary string delivered to the target address with each notification delivered over this channel. Optional.',
      ),
      'type?': type('string').describe('The type of delivery mechanism used for this channel.'),
    }),
  )
  .output(ChannelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminDirectoryV1UsersUserKey = os
  .route({
    method: 'GET',
    path: '/admin/directory/v1/users/{userKey}',
    tags: ['users'],
    description: 'Retrieves a user.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userKey: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'customFieldMask?': type('string'),
      'projection?': type("'basic' | 'custom' | 'full'"),
      'viewType?': type("'admin_view' | 'domain_public'"),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminDirectoryV1UsersUserKey = os
  .route({
    method: 'PUT',
    path: '/admin/directory/v1/users/{userKey}',
    tags: ['users'],
    description:
      "Updates a user. This method supports patch semantics, meaning that you only need to include the fields you wish to update. Fields that are not present in the request will be preserved, and fields set to `null` will be cleared. For repeating fields that contain arrays, individual items in the array can't be patched piecemeal; they must be supplied in the request body with the desired values for all items. See the [user accounts guide](https://developers.google.com/admin-sdk/directory/v1/guides/manage-users#update_user) for more information.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      userKey: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'addresses?': type('unknown').describe(
        "The list of the user's addresses. The maximum allowed data size for this field is 10KB.",
      ),
      'agreedToTerms?': type('boolean').describe(
        'Output only. This property is `true` if the user has completed an initial login and accepted the Terms of Service agreement.',
      ),
      'aliases?': type('string[]').describe(
        "Output only. The list of the user's alias email addresses.",
      ),
      'archived?': type('boolean').describe('Indicates if user is archived.'),
      'changePasswordAtNextLogin?': type('boolean').describe(
        "Indicates if the user is forced to change their password at next login. This setting doesn't apply when [the user signs in via a third-party identity provider](https://support.google.com/a/answer/60224).",
      ),
      'creationTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe("User's G Suite account creation time. (Read-only)"),
      'customSchemas?': type({ '[string]': UserCustomPropertiesSchema }).describe(
        "Custom fields of the user. The key is a `schema_name` and its values are `'field_name': 'field_value'`.",
      ),
      'customerId?': type('string').describe(
        "Output only. The customer ID to [retrieve all account users](/admin-sdk/directory/v1/guides/manage-users.html#get_all_users). You can use the alias `my_customer` to represent your account's `customerId`. As a reseller administrator, you can use the resold customer account's `customerId`. To get a `customerId`, use the account's primary domain in the `domain` parameter of a [users.list](/admin-sdk/directory/v1/reference/users/list) request.",
      ),
      'deletionTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'emails?': type('unknown').describe(
        "The list of the user's email addresses. The maximum allowed data size for this field is 10KB. This excludes `publicKeyEncryptionCertificates`.",
      ),
      'etag?': type('string').describe('Output only. ETag of the resource.'),
      'externalIds?': type('unknown').describe(
        'The list of external IDs for the user, such as an employee or network ID. The maximum allowed data size for this field is 2KB.',
      ),
      'gender?': type('unknown').describe(
        "The user's gender. The maximum allowed data size for this field is 1KB.",
      ),
      'hashFunction?': type('string').describe(
        'Stores the hash format of the `password` property. The following `hashFunction` values are allowed: * `MD5` - Accepts simple hex-encoded values. * `SHA-1` - Accepts simple hex-encoded values. * `crypt` - Compliant with the [C crypt library](https://en.wikipedia.org/wiki/Crypt_%28C%29). Supports the DES, MD5 (hash prefix `$1$`), SHA-256 (hash prefix `$5$`), and SHA-512 (hash prefix `$6$`) hash algorithms. If rounds are specified as part of the prefix, they must be 10,000 or fewer.',
      ),
      'id?': type('string').describe(
        "The unique ID for the user. A user `id` can be used as a user request URI's `userKey`.",
      ),
      'ims?': type('unknown').describe(
        "The list of the user's Instant Messenger (IM) accounts. A user account can have multiple ims properties. But, only one of these ims properties can be the primary IM contact. The maximum allowed data size for this field is 2KB.",
      ),
      'includeInGlobalAddressList?': type('boolean').describe(
        "Indicates if the user's profile is visible in the Google Workspace global address list when the contact sharing feature is enabled for the domain. For more information about excluding user profiles, see the [administration help center](https://support.google.com/a/answer/1285988).",
      ),
      'ipWhitelisted?': type('boolean').describe(
        "If `true`, the user's IP address is subject to a deprecated IP address [`allowlist`](https://support.google.com/a/answer/60752) configuration.",
      ),
      'isAdmin?': type('boolean').describe(
        'Output only. Indicates a user with super admininistrator privileges. The `isAdmin` property can only be edited in the [Make a user an administrator](/admin-sdk/directory/v1/guides/manage-users.html#make_admin) operation ( [makeAdmin](/admin-sdk/directory/v1/reference/users/makeAdmin.html) method). If edited in the user [insert](/admin-sdk/directory/v1/reference/users/insert.html) or [update](/admin-sdk/directory/v1/reference/users/update.html) methods, the edit is ignored by the API service.',
      ),
      'isDelegatedAdmin?': type('boolean').describe(
        'Output only. Indicates if the user is a delegated administrator. Delegated administrators are supported by the API but cannot create or undelete users, or make users administrators. These requests are ignored by the API service. Roles and privileges for administrators are assigned using the [Admin console](https://support.google.com/a/answer/33325).',
      ),
      'isEnforcedIn2Sv?': type('boolean').describe(
        'Output only. Is 2-step verification enforced (Read-only)',
      ),
      'isEnrolledIn2Sv?': type('boolean').describe(
        'Output only. Is enrolled in 2-step verification (Read-only)',
      ),
      'isMailboxSetup?': type('boolean').describe(
        "Output only. Indicates if the user's Google mailbox is created. This property is only applicable if the user has been assigned a Gmail license.",
      ),
      'keywords?': type('unknown').describe(
        "The list of the user's keywords. The maximum allowed data size for this field is 1KB.",
      ),
      'kind?': type('string').describe(
        'Output only. The type of the API resource. For Users resources, the value is `admin#directory#user`.',
      ),
      'languages?': type('unknown').describe(
        "The user's languages. The maximum allowed data size for this field is 1KB.",
      ),
      'lastLoginTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe("User's last login time. (Read-only)"),
      'locations?': type('unknown').describe(
        "The user's locations. The maximum allowed data size for this field is 10KB.",
      ),
      'name?': UserNameSchema,
      'nonEditableAliases?': type('string[]').describe(
        "Output only. The list of the user's non-editable alias email addresses. These are typically outside the account's primary domain or sub-domain.",
      ),
      'notes?': type('unknown').describe('Notes for the user.'),
      'orgUnitPath?': type('string').describe(
        'The full path of the parent organization associated with the user. If the parent organization is the top-level, it is represented as a forward slash (`/`).',
      ),
      'organizations?': type('unknown').describe(
        'The list of organizations the user belongs to. The maximum allowed data size for this field is 10KB.',
      ),
      'password?': type('string').describe("User's password"),
      'phones?': type('unknown').describe(
        "The list of the user's phone numbers. The maximum allowed data size for this field is 1KB.",
      ),
      'posixAccounts?': type('unknown').describe(
        'The list of [POSIX](https://www.opengroup.org/austin/papers/posix_faq.html) account information for the user.',
      ),
      'primaryEmail?': type('string').describe(
        "The user's primary email address. This property is required in a request to create a user account. The `primaryEmail` must be unique and cannot be an alias of another user.",
      ),
      'recoveryEmail?': type('string').describe('Recovery email of the user.'),
      'recoveryPhone?': type('string').describe(
        'Recovery phone of the user. The phone number must be in the E.164 format, starting with the plus sign (+). Example: *+16506661212*.',
      ),
      'relations?': type('unknown').describe(
        "The list of the user's relationships to other users. The maximum allowed data size for this field is 2KB.",
      ),
      'sshPublicKeys?': type('unknown').describe('A list of SSH public keys.'),
      'suspended?': type('boolean').describe('Indicates if user is suspended.'),
      'suspensionReason?': type('string').describe(
        'Output only. Has the reason a user account is suspended either by the administrator or by Google at the time of suspension. The property is returned only if the `suspended` property is `true`.',
      ),
      'thumbnailPhotoEtag?': type('string').describe(
        "Output only. ETag of the user's photo (Read-only)",
      ),
      'thumbnailPhotoUrl?': type('string').describe(
        "Output only. The URL of the user's profile photo. The URL might be temporary or private.",
      ),
      'websites?': type('unknown').describe(
        "The user's websites. The maximum allowed data size for this field is 2KB.",
      ),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminDirectoryV1UsersUserKey = os
  .route({
    method: 'DELETE',
    path: '/admin/directory/v1/users/{userKey}',
    tags: ['users'],
    description: 'Deletes a user.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userKey: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAdminDirectoryV1UsersUserKey = os
  .route({
    method: 'PATCH',
    path: '/admin/directory/v1/users/{userKey}',
    tags: ['users'],
    description:
      "Updates a user using patch semantics. The update method should be used instead, because it also supports patch semantics and has better performance. If you're mapping an external identity to a Google identity, use the [`update`](https://developers.google.com/admin-sdk/directory/v1/reference/users/update) method instead of the `patch` method. This method is unable to clear fields that contain repeated objects (`addresses`, `phones`, etc). Use the update method instead.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      userKey: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'addresses?': type('unknown').describe(
        "The list of the user's addresses. The maximum allowed data size for this field is 10KB.",
      ),
      'agreedToTerms?': type('boolean').describe(
        'Output only. This property is `true` if the user has completed an initial login and accepted the Terms of Service agreement.',
      ),
      'aliases?': type('string[]').describe(
        "Output only. The list of the user's alias email addresses.",
      ),
      'archived?': type('boolean').describe('Indicates if user is archived.'),
      'changePasswordAtNextLogin?': type('boolean').describe(
        "Indicates if the user is forced to change their password at next login. This setting doesn't apply when [the user signs in via a third-party identity provider](https://support.google.com/a/answer/60224).",
      ),
      'creationTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe("User's G Suite account creation time. (Read-only)"),
      'customSchemas?': type({ '[string]': UserCustomPropertiesSchema }).describe(
        "Custom fields of the user. The key is a `schema_name` and its values are `'field_name': 'field_value'`.",
      ),
      'customerId?': type('string').describe(
        "Output only. The customer ID to [retrieve all account users](/admin-sdk/directory/v1/guides/manage-users.html#get_all_users). You can use the alias `my_customer` to represent your account's `customerId`. As a reseller administrator, you can use the resold customer account's `customerId`. To get a `customerId`, use the account's primary domain in the `domain` parameter of a [users.list](/admin-sdk/directory/v1/reference/users/list) request.",
      ),
      'deletionTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'emails?': type('unknown').describe(
        "The list of the user's email addresses. The maximum allowed data size for this field is 10KB. This excludes `publicKeyEncryptionCertificates`.",
      ),
      'etag?': type('string').describe('Output only. ETag of the resource.'),
      'externalIds?': type('unknown').describe(
        'The list of external IDs for the user, such as an employee or network ID. The maximum allowed data size for this field is 2KB.',
      ),
      'gender?': type('unknown').describe(
        "The user's gender. The maximum allowed data size for this field is 1KB.",
      ),
      'hashFunction?': type('string').describe(
        'Stores the hash format of the `password` property. The following `hashFunction` values are allowed: * `MD5` - Accepts simple hex-encoded values. * `SHA-1` - Accepts simple hex-encoded values. * `crypt` - Compliant with the [C crypt library](https://en.wikipedia.org/wiki/Crypt_%28C%29). Supports the DES, MD5 (hash prefix `$1$`), SHA-256 (hash prefix `$5$`), and SHA-512 (hash prefix `$6$`) hash algorithms. If rounds are specified as part of the prefix, they must be 10,000 or fewer.',
      ),
      'id?': type('string').describe(
        "The unique ID for the user. A user `id` can be used as a user request URI's `userKey`.",
      ),
      'ims?': type('unknown').describe(
        "The list of the user's Instant Messenger (IM) accounts. A user account can have multiple ims properties. But, only one of these ims properties can be the primary IM contact. The maximum allowed data size for this field is 2KB.",
      ),
      'includeInGlobalAddressList?': type('boolean').describe(
        "Indicates if the user's profile is visible in the Google Workspace global address list when the contact sharing feature is enabled for the domain. For more information about excluding user profiles, see the [administration help center](https://support.google.com/a/answer/1285988).",
      ),
      'ipWhitelisted?': type('boolean').describe(
        "If `true`, the user's IP address is subject to a deprecated IP address [`allowlist`](https://support.google.com/a/answer/60752) configuration.",
      ),
      'isAdmin?': type('boolean').describe(
        'Output only. Indicates a user with super admininistrator privileges. The `isAdmin` property can only be edited in the [Make a user an administrator](/admin-sdk/directory/v1/guides/manage-users.html#make_admin) operation ( [makeAdmin](/admin-sdk/directory/v1/reference/users/makeAdmin.html) method). If edited in the user [insert](/admin-sdk/directory/v1/reference/users/insert.html) or [update](/admin-sdk/directory/v1/reference/users/update.html) methods, the edit is ignored by the API service.',
      ),
      'isDelegatedAdmin?': type('boolean').describe(
        'Output only. Indicates if the user is a delegated administrator. Delegated administrators are supported by the API but cannot create or undelete users, or make users administrators. These requests are ignored by the API service. Roles and privileges for administrators are assigned using the [Admin console](https://support.google.com/a/answer/33325).',
      ),
      'isEnforcedIn2Sv?': type('boolean').describe(
        'Output only. Is 2-step verification enforced (Read-only)',
      ),
      'isEnrolledIn2Sv?': type('boolean').describe(
        'Output only. Is enrolled in 2-step verification (Read-only)',
      ),
      'isMailboxSetup?': type('boolean').describe(
        "Output only. Indicates if the user's Google mailbox is created. This property is only applicable if the user has been assigned a Gmail license.",
      ),
      'keywords?': type('unknown').describe(
        "The list of the user's keywords. The maximum allowed data size for this field is 1KB.",
      ),
      'kind?': type('string').describe(
        'Output only. The type of the API resource. For Users resources, the value is `admin#directory#user`.',
      ),
      'languages?': type('unknown').describe(
        "The user's languages. The maximum allowed data size for this field is 1KB.",
      ),
      'lastLoginTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe("User's last login time. (Read-only)"),
      'locations?': type('unknown').describe(
        "The user's locations. The maximum allowed data size for this field is 10KB.",
      ),
      'name?': UserNameSchema,
      'nonEditableAliases?': type('string[]').describe(
        "Output only. The list of the user's non-editable alias email addresses. These are typically outside the account's primary domain or sub-domain.",
      ),
      'notes?': type('unknown').describe('Notes for the user.'),
      'orgUnitPath?': type('string').describe(
        'The full path of the parent organization associated with the user. If the parent organization is the top-level, it is represented as a forward slash (`/`).',
      ),
      'organizations?': type('unknown').describe(
        'The list of organizations the user belongs to. The maximum allowed data size for this field is 10KB.',
      ),
      'password?': type('string').describe("User's password"),
      'phones?': type('unknown').describe(
        "The list of the user's phone numbers. The maximum allowed data size for this field is 1KB.",
      ),
      'posixAccounts?': type('unknown').describe(
        'The list of [POSIX](https://www.opengroup.org/austin/papers/posix_faq.html) account information for the user.',
      ),
      'primaryEmail?': type('string').describe(
        "The user's primary email address. This property is required in a request to create a user account. The `primaryEmail` must be unique and cannot be an alias of another user.",
      ),
      'recoveryEmail?': type('string').describe('Recovery email of the user.'),
      'recoveryPhone?': type('string').describe(
        'Recovery phone of the user. The phone number must be in the E.164 format, starting with the plus sign (+). Example: *+16506661212*.',
      ),
      'relations?': type('unknown').describe(
        "The list of the user's relationships to other users. The maximum allowed data size for this field is 2KB.",
      ),
      'sshPublicKeys?': type('unknown').describe('A list of SSH public keys.'),
      'suspended?': type('boolean').describe('Indicates if user is suspended.'),
      'suspensionReason?': type('string').describe(
        'Output only. Has the reason a user account is suspended either by the administrator or by Google at the time of suspension. The property is returned only if the `suspended` property is `true`.',
      ),
      'thumbnailPhotoEtag?': type('string').describe(
        "Output only. ETag of the user's photo (Read-only)",
      ),
      'thumbnailPhotoUrl?': type('string').describe(
        "Output only. The URL of the user's profile photo. The URL might be temporary or private.",
      ),
      'websites?': type('unknown').describe(
        "The user's websites. The maximum allowed data size for this field is 2KB.",
      ),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminDirectoryV1UsersUserKeyAliases = os
  .route({
    method: 'GET',
    path: '/admin/directory/v1/users/{userKey}/aliases',
    tags: ['users'],
    description: 'Lists all aliases for a user.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userKey: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'event?': type("'add' | 'delete'"),
    }),
  )
  .output(AliasesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminDirectoryV1UsersUserKeyAliases = os
  .route({
    method: 'POST',
    path: '/admin/directory/v1/users/{userKey}/aliases',
    tags: ['users'],
    description: 'Adds an alias.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userKey: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'alias?': type('string'),
      'etag?': type('string'),
      'id?': type('string'),
      'kind?': type('string'),
      'primaryEmail?': type('string'),
    }),
  )
  .output(AliasSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminDirectoryV1UsersUserKeyAliasesWatch = os
  .route({
    method: 'POST',
    path: '/admin/directory/v1/users/{userKey}/aliases/watch',
    tags: ['users'],
    description: 'Watches for changes in users list.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userKey: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'event?': type("'add' | 'delete'"),
      'address?': type('string').describe(
        'The address where notifications are delivered for this channel.',
      ),
      'expiration?': type('string').describe(
        'Date and time of notification channel expiration, expressed as a Unix timestamp, in milliseconds. Optional.',
      ),
      'id?': type('string').describe(
        'A UUID or similar unique string that identifies this channel.',
      ),
      'kind?': type('string').describe(
        'Identifies this as a notification channel used to watch for changes to a resource, which is `api#channel`.',
      ),
      'params?': type({ '[string]': 'string' }).describe(
        'Additional parameters controlling delivery channel behavior. Optional. For example, `params.ttl` specifies the time-to-live in seconds for the notification channel, where the default is 2 hours and the maximum TTL is 2 days.',
      ),
      'payload?': type('boolean').describe(
        'A Boolean value to indicate whether payload is wanted. Optional.',
      ),
      'resourceId?': type('string').describe(
        'An opaque ID that identifies the resource being watched on this channel. Stable across different API versions.',
      ),
      'resourceUri?': type('string').describe(
        'A version-specific identifier for the watched resource.',
      ),
      'token?': type('string').describe(
        'An arbitrary string delivered to the target address with each notification delivered over this channel. Optional.',
      ),
      'type?': type('string').describe('The type of delivery mechanism used for this channel.'),
    }),
  )
  .output(ChannelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminDirectoryV1UsersUserKeyAliasesAlias = os
  .route({
    method: 'DELETE',
    path: '/admin/directory/v1/users/{userKey}/aliases/{alias}',
    tags: ['users'],
    description: 'Removes an alias.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userKey: type('string'),
      alias: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminDirectoryV1UsersUserKeyAsps = os
  .route({
    method: 'GET',
    path: '/admin/directory/v1/users/{userKey}/asps',
    tags: ['asps'],
    description: 'Lists the ASPs issued by a user.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userKey: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(AspsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminDirectoryV1UsersUserKeyAspsCodeId = os
  .route({
    method: 'GET',
    path: '/admin/directory/v1/users/{userKey}/asps/{codeId}',
    tags: ['asps'],
    description: 'Gets information about an ASP issued by a user.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userKey: type('string'),
      codeId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(AspSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminDirectoryV1UsersUserKeyAspsCodeId = os
  .route({
    method: 'DELETE',
    path: '/admin/directory/v1/users/{userKey}/asps/{codeId}',
    tags: ['asps'],
    description: 'Deletes an ASP issued by a user.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userKey: type('string'),
      codeId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminDirectoryV1UsersUserKeyMakeAdmin = os
  .route({
    method: 'POST',
    path: '/admin/directory/v1/users/{userKey}/makeAdmin',
    tags: ['users'],
    description: 'Makes a user a super administrator.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userKey: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'status?': type('boolean').describe('Indicates the administrator status of the user.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminDirectoryV1UsersUserKeyPhotosThumbnail = os
  .route({
    method: 'GET',
    path: '/admin/directory/v1/users/{userKey}/photos/thumbnail',
    tags: ['users'],
    description: "Retrieves the user's photo.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      userKey: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(UserPhotoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminDirectoryV1UsersUserKeyPhotosThumbnail = os
  .route({
    method: 'PUT',
    path: '/admin/directory/v1/users/{userKey}/photos/thumbnail',
    tags: ['users'],
    description: 'Adds a photo for the user.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userKey: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'etag?': type('string').describe('ETag of the resource.'),
      'height?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Height of the photo in pixels.',
      ),
      'id?': type('string').describe('The ID the API uses to uniquely identify the user.'),
      'kind?': type('string').describe(
        'The type of the API resource. For Photo resources, this is `admin#directory#user#photo`.',
      ),
      'mimeType?': type('string').describe(
        'The MIME type of the photo. Allowed values are `JPEG`, `PNG`, `GIF`, `BMP`, `TIFF`, and web-safe base64 encoding.',
      ),
      'photoData?': type('string').describe(
        "The user photo's upload data in [web-safe Base64](https://en.wikipedia.org/wiki/Base64#URL_applications) format in bytes. This means: * The slash (/) character is replaced with the underscore (_) character. * The plus sign (+) character is replaced with the hyphen (-) character. * The equals sign (=) character is replaced with the asterisk (*). * For padding, the period (.) character is used instead of the RFC-4648 baseURL definition which uses the equals sign (=) for padding. This is done to simplify URL-parsing. * Whatever the size of the photo being uploaded, the API downsizes it to 96x96 pixels.",
      ),
      'primaryEmail?': type('string').describe("The user's primary email address."),
      'width?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Width of the photo in pixels.',
      ),
    }),
  )
  .output(UserPhotoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminDirectoryV1UsersUserKeyPhotosThumbnail = os
  .route({
    method: 'DELETE',
    path: '/admin/directory/v1/users/{userKey}/photos/thumbnail',
    tags: ['users'],
    description: "Removes the user's photo.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      userKey: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAdminDirectoryV1UsersUserKeyPhotosThumbnail = os
  .route({
    method: 'PATCH',
    path: '/admin/directory/v1/users/{userKey}/photos/thumbnail',
    tags: ['users'],
    description:
      'Adds a photo for the user. This method supports [patch semantics](/admin-sdk/directory/v1/guides/performance#patch).',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userKey: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'etag?': type('string').describe('ETag of the resource.'),
      'height?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Height of the photo in pixels.',
      ),
      'id?': type('string').describe('The ID the API uses to uniquely identify the user.'),
      'kind?': type('string').describe(
        'The type of the API resource. For Photo resources, this is `admin#directory#user#photo`.',
      ),
      'mimeType?': type('string').describe(
        'The MIME type of the photo. Allowed values are `JPEG`, `PNG`, `GIF`, `BMP`, `TIFF`, and web-safe base64 encoding.',
      ),
      'photoData?': type('string').describe(
        "The user photo's upload data in [web-safe Base64](https://en.wikipedia.org/wiki/Base64#URL_applications) format in bytes. This means: * The slash (/) character is replaced with the underscore (_) character. * The plus sign (+) character is replaced with the hyphen (-) character. * The equals sign (=) character is replaced with the asterisk (*). * For padding, the period (.) character is used instead of the RFC-4648 baseURL definition which uses the equals sign (=) for padding. This is done to simplify URL-parsing. * Whatever the size of the photo being uploaded, the API downsizes it to 96x96 pixels.",
      ),
      'primaryEmail?': type('string').describe("The user's primary email address."),
      'width?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Width of the photo in pixels.',
      ),
    }),
  )
  .output(UserPhotoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminDirectoryV1UsersUserKeySignOut = os
  .route({
    method: 'POST',
    path: '/admin/directory/v1/users/{userKey}/signOut',
    tags: ['users'],
    description:
      'Signs a user out of all web and device sessions and reset their sign-in cookies. User will have to sign in by authenticating again.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userKey: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminDirectoryV1UsersUserKeyTokens = os
  .route({
    method: 'GET',
    path: '/admin/directory/v1/users/{userKey}/tokens',
    tags: ['tokens'],
    description: 'Returns the set of tokens specified user has issued to 3rd party applications.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userKey: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(TokensSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminDirectoryV1UsersUserKeyTokensClientId = os
  .route({
    method: 'GET',
    path: '/admin/directory/v1/users/{userKey}/tokens/{clientId}',
    tags: ['tokens'],
    description: 'Gets information about an access token issued by a user.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userKey: type('string'),
      clientId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(TokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminDirectoryV1UsersUserKeyTokensClientId = os
  .route({
    method: 'DELETE',
    path: '/admin/directory/v1/users/{userKey}/tokens/{clientId}',
    tags: ['tokens'],
    description: 'Deletes all access tokens issued by a user for an application.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userKey: type('string'),
      clientId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminDirectoryV1UsersUserKeyTwoStepVerificationTurnOff = os
  .route({
    method: 'POST',
    path: '/admin/directory/v1/users/{userKey}/twoStepVerification/turnOff',
    tags: ['twoStepVerification'],
    description: 'Turns off 2-Step Verification for user.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userKey: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminDirectoryV1UsersUserKeyUndelete = os
  .route({
    method: 'POST',
    path: '/admin/directory/v1/users/{userKey}/undelete',
    tags: ['users'],
    description: 'Undeletes a deleted user.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userKey: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'orgUnitPath?': type('string').describe('OrgUnit of User'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminDirectoryV1UsersUserKeyVerificationCodes = os
  .route({
    method: 'GET',
    path: '/admin/directory/v1/users/{userKey}/verificationCodes',
    tags: ['verificationCodes'],
    description:
      'Returns the current set of valid backup verification codes for the specified user.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userKey: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(VerificationCodesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminDirectoryV1UsersUserKeyVerificationCodesGenerate = os
  .route({
    method: 'POST',
    path: '/admin/directory/v1/users/{userKey}/verificationCodes/generate',
    tags: ['verificationCodes'],
    description: 'Generates new backup verification codes for the user.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userKey: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminDirectoryV1UsersUserKeyVerificationCodesInvalidate = os
  .route({
    method: 'POST',
    path: '/admin/directory/v1/users/{userKey}/verificationCodes/invalidate',
    tags: ['verificationCodes'],
    description: 'Invalidates the current backup verification codes for the user.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userKey: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminDirectoryV1Name = os
  .route({
    method: 'GET',
    path: '/admin/directory/v1/{name}',
    tags: ['customers'],
    description: "Returns a print server's configuration.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(PrintServerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminDirectoryV1Name = os
  .route({
    method: 'DELETE',
    path: '/admin/directory/v1/{name}',
    tags: ['customers'],
    description: 'Deletes a print server.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAdminDirectoryV1Name = os
  .route({
    method: 'PATCH',
    path: '/admin/directory/v1/{name}',
    tags: ['customers'],
    description: "Updates a print server's configuration.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'updateMask?': type('string'),
      'createTime?': type('string').describe(
        'Output only. Time when the print server was created.',
      ),
      'description?': type('string').describe(
        'Editable. Description of the print server (as shown in the Admin console).',
      ),
      'displayName?': type('string').describe(
        'Editable. Display name of the print server (as shown in the Admin console).',
      ),
      'id?': type('string').describe(
        'Immutable. ID of the print server. Leave empty when creating.',
      ),
      'orgUnitId?': type('string').describe(
        "ID of the organization unit (OU) that owns this print server. This value can only be set when the print server is initially created. If it's not populated, the print server is placed under the root OU. The `org_unit_id` can be retrieved using the [Directory API](/admin-sdk/directory/reference/rest/v1/orgunits).",
      ),
      'uri?': type('string').describe('Editable. Print server URI.'),
    }),
  )
  .output(PrintServerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminDirectoryV1ParentChromePrintServers = os
  .route({
    method: 'GET',
    path: '/admin/directory/v1/{parent}/chrome/printServers',
    tags: ['customers'],
    description: 'Lists print server configurations.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'filter?': type('string'),
      'orderBy?': type('string'),
      'orgUnitId?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListPrintServersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminDirectoryV1ParentChromePrintServers = os
  .route({
    method: 'POST',
    path: '/admin/directory/v1/{parent}/chrome/printServers',
    tags: ['customers'],
    description: 'Creates a print server.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'createTime?': type('string').describe(
        'Output only. Time when the print server was created.',
      ),
      'description?': type('string').describe(
        'Editable. Description of the print server (as shown in the Admin console).',
      ),
      'displayName?': type('string').describe(
        'Editable. Display name of the print server (as shown in the Admin console).',
      ),
      'id?': type('string').describe(
        'Immutable. ID of the print server. Leave empty when creating.',
      ),
      'name?': type('string').describe(
        'Immutable. Resource name of the print server. Leave empty when creating. Format: `customers/{customer.id}/printServers/{print_server.id}`',
      ),
      'orgUnitId?': type('string').describe(
        "ID of the organization unit (OU) that owns this print server. This value can only be set when the print server is initially created. If it's not populated, the print server is placed under the root OU. The `org_unit_id` can be retrieved using the [Directory API](/admin-sdk/directory/reference/rest/v1/orgunits).",
      ),
      'uri?': type('string').describe('Editable. Print server URI.'),
    }),
  )
  .output(PrintServerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminDirectoryV1ParentChromePrintServersBatchCreatePrintServers = os
  .route({
    method: 'POST',
    path: '/admin/directory/v1/{parent}/chrome/printServers:batchCreatePrintServers',
    tags: ['customers'],
    description: 'Creates multiple print servers.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'requests?': type(CreatePrintServerRequestSchema)
        .array()
        .describe(
          'Required. A list of `PrintServer` resources to be created (max `50` per batch).',
        ),
    }),
  )
  .output(BatchCreatePrintServersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminDirectoryV1ParentChromePrintServersBatchDeletePrintServers = os
  .route({
    method: 'POST',
    path: '/admin/directory/v1/{parent}/chrome/printServers:batchDeletePrintServers',
    tags: ['customers'],
    description: 'Deletes multiple print servers.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'printServerIds?': type('string[]').describe(
        'A list of print server IDs that should be deleted (max `100` per batch).',
      ),
    }),
  )
  .output(BatchDeletePrintServersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminDirectoryV1ParentChromePrinters = os
  .route({
    method: 'GET',
    path: '/admin/directory/v1/{parent}/chrome/printers',
    tags: ['customers'],
    description: 'List printers configs.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'filter?': type('string'),
      'orderBy?': type('string'),
      'orgUnitId?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListPrintersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminDirectoryV1ParentChromePrinters = os
  .route({
    method: 'POST',
    path: '/admin/directory/v1/{parent}/chrome/printers',
    tags: ['customers'],
    description: 'Creates a printer under given Organization Unit.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'auxiliaryMessages?': type(AuxiliaryMessageSchema)
        .array()
        .describe(
          'Output only. Auxiliary messages about issues with the printer configuration if any.',
        ),
      'createTime?': type('string').describe('Output only. Time when printer was created.'),
      'description?': type('string').describe('Editable. Description of printer.'),
      'displayName?': type('string').describe('Editable. Name of printer.'),
      'id?': type('string').describe('Id of the printer. (During printer creation leave empty)'),
      'makeAndModel?': type('string').describe(
        'Editable. Make and model of printer. e.g. Lexmark MS610de Value must be in format as seen in ListPrinterModels response.',
      ),
      'name?': type('string').describe(
        'The resource name of the Printer object, in the format customers/{customer-id}/printers/{printer-id} (During printer creation leave empty)',
      ),
      'orgUnitId?': type('string').describe(
        'Organization Unit that owns this printer (Only can be set during Printer creation)',
      ),
      'uri?': type('string').describe('Editable. Printer URI.'),
      'useDriverlessConfig?': type('boolean').describe(
        "Editable. flag to use driverless configuration or not. If it's set to be true, make_and_model can be ignored",
      ),
    }),
  )
  .output(PrinterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminDirectoryV1ParentChromePrintersBatchCreatePrinters = os
  .route({
    method: 'POST',
    path: '/admin/directory/v1/{parent}/chrome/printers:batchCreatePrinters',
    tags: ['customers'],
    description: 'Creates printers under given Organization Unit.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'requests?': type(CreatePrinterRequestSchema)
        .array()
        .describe('A list of Printers to be created. Max 50 at a time.'),
    }),
  )
  .output(BatchCreatePrintersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminDirectoryV1ParentChromePrintersBatchDeletePrinters = os
  .route({
    method: 'POST',
    path: '/admin/directory/v1/{parent}/chrome/printers:batchDeletePrinters',
    tags: ['customers'],
    description: 'Deletes printers in batch.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'printerIds?': type('string[]').describe(
        'A list of Printer.id that should be deleted. Max 100 at a time.',
      ),
    }),
  )
  .output(BatchDeletePrintersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminDirectoryV1ParentChromePrintersListPrinterModels = os
  .route({
    method: 'GET',
    path: '/admin/directory/v1/{parent}/chrome/printers:listPrinterModels',
    tags: ['customers'],
    description: 'Lists the supported printer models.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'filter?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListPrinterModelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminDirectoryV1ChannelsStop = os
  .route({
    method: 'POST',
    path: '/admin/directory_v1/channels/stop',
    tags: ['channels'],
    description: 'Stops watching resources through this channel.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'address?': type('string').describe(
        'The address where notifications are delivered for this channel.',
      ),
      'expiration?': type('string').describe(
        'Date and time of notification channel expiration, expressed as a Unix timestamp, in milliseconds. Optional.',
      ),
      'id?': type('string').describe(
        'A UUID or similar unique string that identifies this channel.',
      ),
      'kind?': type('string').describe(
        'Identifies this as a notification channel used to watch for changes to a resource, which is `api#channel`.',
      ),
      'params?': type({ '[string]': 'string' }).describe(
        'Additional parameters controlling delivery channel behavior. Optional. For example, `params.ttl` specifies the time-to-live in seconds for the notification channel, where the default is 2 hours and the maximum TTL is 2 days.',
      ),
      'payload?': type('boolean').describe(
        'A Boolean value to indicate whether payload is wanted. Optional.',
      ),
      'resourceId?': type('string').describe(
        'An opaque ID that identifies the resource being watched on this channel. Stable across different API versions.',
      ),
      'resourceUri?': type('string').describe(
        'A version-specific identifier for the watched resource.',
      ),
      'token?': type('string').describe(
        'An arbitrary string delivered to the target address with each notification delivered over this channel. Optional.',
      ),
      'type?': type('string').describe('The type of delivery mechanism used for this channel.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
