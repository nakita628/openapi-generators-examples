import { initTRPC, TRPCError } from '@trpc/server'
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
} from '../components'

const t = initTRPC.create()

export const adminRouter = t.router({
  getAdminDirectoryV1CustomerCustomerIdDevicesChromeos: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customerId: z.string(),
        includeChildOrgunits: z.boolean().exactOptional(),
        maxResults: z.int().min(1).exactOptional(),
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
    .output(ChromeOsDevicesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1CustomerCustomerIdDevicesChromeosMoveDevicesToOu: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customerId: z.string(),
        orgUnitPath: z.string(),
        deviceIds: z
          .array(z.string())
          .meta({ description: 'Chrome OS devices to be moved to OU' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customerId: z.string(),
        deviceId: z.string(),
        projection: z.enum(['BASIC', 'FULL']).exactOptional(),
      }),
    )
    .output(ChromeOsDeviceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customerId: z.string(),
        deviceId: z.string(),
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
        osUpdateStatus: OsUpdateStatusSchema.meta({
          description: 'The status of the OS updates for the device.',
        }).exactOptional(),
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
    .output(ChromeOsDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customerId: z.string(),
        deviceId: z.string(),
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
        osUpdateStatus: OsUpdateStatusSchema.meta({
          description: 'The status of the OS updates for the device.',
        }).exactOptional(),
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
    .output(ChromeOsDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdCommandsCommandId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customerId: z.string(),
        deviceId: z.string(),
        commandId: z.string(),
      }),
    )
    .output(DirectoryChromeosdevicesCommandSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdIssueCommand: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customerId: z.string(),
        deviceId: z.string(),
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
    .output(DirectoryChromeosdevicesIssueCommandResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1CustomerCustomerIdDevicesChromeosResourceIdAction: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customerId: z.string(),
        resourceId: z.string(),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1CustomerCustomerIdDevicesChromeosBatchChangeStatus: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customerId: z.string(),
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
    .output(BatchChangeChromeOsDeviceStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerIdDevicesMobile: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customerId: z.string(),
        maxResults: z.int().min(1).max(100).exactOptional(),
        orderBy: z
          .enum(['deviceId', 'email', 'lastSync', 'model', 'name', 'os', 'status', 'type'])
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        projection: z.enum(['BASIC', 'FULL']).exactOptional(),
        query: z.string().exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
      }),
    )
    .output(MobileDevicesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerIdDevicesMobileResourceId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customerId: z.string(),
        resourceId: z.string(),
        projection: z.enum(['BASIC', 'FULL']).exactOptional(),
      }),
    )
    .output(MobileDeviceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1CustomerCustomerIdDevicesMobileResourceId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customerId: z.string(),
        resourceId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1CustomerCustomerIdDevicesMobileResourceIdAction: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customerId: z.string(),
        resourceId: z.string(),
        action: z
          .string()
          .meta({ description: 'The action to be performed on the device.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerIdOrgunits: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customerId: z.string(),
        orgUnitPath: z.string().exactOptional(),
        type: z.enum(['all', 'children', 'allIncludingParent']).exactOptional(),
      }),
    )
    .output(OrgUnitsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1CustomerCustomerIdOrgunits: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customerId: z.string(),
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
    .output(OrgUnitSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPath: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customerId: z.string(),
        orgUnitPath: z.string(),
      }),
    )
    .output(OrgUnitSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPath: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customerId: z.string(),
        orgUnitPath: z.string(),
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
    .output(OrgUnitSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPath: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customerId: z.string(),
        orgUnitPath: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPath: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customerId: z.string(),
        orgUnitPath: z.string(),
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
    .output(OrgUnitSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerIdSchemas: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customerId: z.string(),
      }),
    )
    .output(SchemasSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1CustomerCustomerIdSchemas: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customerId: z.string(),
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
    .output(SchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerIdSchemasSchemaKey: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customerId: z.string(),
        schemaKey: z.string(),
      }),
    )
    .output(SchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminDirectoryV1CustomerCustomerIdSchemasSchemaKey: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customerId: z.string(),
        schemaKey: z.string(),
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
    .output(SchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1CustomerCustomerIdSchemasSchemaKey: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customerId: z.string(),
        schemaKey: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminDirectoryV1CustomerCustomerIdSchemasSchemaKey: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customerId: z.string(),
        schemaKey: z.string(),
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
    .output(SchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerDomainaliases: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customer: z.string(),
        parentDomainName: z.string().exactOptional(),
      }),
    )
    .output(DomainAliasesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1CustomerCustomerDomainaliases: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customer: z.string(),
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
    .output(DomainAliasSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerDomainaliasesDomainAliasName: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customer: z.string(),
        domainAliasName: z.string(),
      }),
    )
    .output(DomainAliasSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1CustomerCustomerDomainaliasesDomainAliasName: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customer: z.string(),
        domainAliasName: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerDomains: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customer: z.string(),
      }),
    )
    .output(Domains2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1CustomerCustomerDomains: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customer: z.string(),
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
    .output(DomainsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerDomainsDomainName: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customer: z.string(),
        domainName: z.string(),
      }),
    )
    .output(DomainsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1CustomerCustomerDomainsDomainName: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customer: z.string(),
        domainName: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerResourcesBuildings: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customer: z.string(),
        maxResults: z.int().min(1).max(500).exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(BuildingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1CustomerCustomerResourcesBuildings: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customer: z.string(),
        coordinatesSource: z
          .enum(['CLIENT_SPECIFIED', 'RESOLVED_FROM_ADDRESS', 'SOURCE_UNSPECIFIED'])
          .exactOptional(),
        address: BuildingAddressSchema.meta({
          description:
            'The postal address of the building. See [`PostalAddress`](/my-business/reference/rest/v4/PostalAddress) for details. Note that only a single address line and region code are required.',
        }).exactOptional(),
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
        coordinates: BuildingCoordinatesSchema.meta({
          description:
            'The geographic coordinates of the center of the building, expressed as latitude and longitude in decimal degrees.',
        }).exactOptional(),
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
    .output(BuildingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customer: z.string(),
        buildingId: z.string(),
      }),
    )
    .output(BuildingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customer: z.string(),
        buildingId: z.string(),
        coordinatesSource: z
          .enum(['CLIENT_SPECIFIED', 'RESOLVED_FROM_ADDRESS', 'SOURCE_UNSPECIFIED'])
          .exactOptional(),
        address: BuildingAddressSchema.meta({
          description:
            'The postal address of the building. See [`PostalAddress`](/my-business/reference/rest/v4/PostalAddress) for details. Note that only a single address line and region code are required.',
        }).exactOptional(),
        buildingName: z
          .string()
          .meta({
            description:
              'The building name as seen by users in Calendar. Must be unique for the customer. For example, "NYC-CHEL". The maximum length is 100 characters.',
          })
          .exactOptional(),
        coordinates: BuildingCoordinatesSchema.meta({
          description:
            'The geographic coordinates of the center of the building, expressed as latitude and longitude in decimal degrees.',
        }).exactOptional(),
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
    .output(BuildingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customer: z.string(),
        buildingId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customer: z.string(),
        buildingId: z.string(),
        coordinatesSource: z
          .enum(['CLIENT_SPECIFIED', 'RESOLVED_FROM_ADDRESS', 'SOURCE_UNSPECIFIED'])
          .exactOptional(),
        address: BuildingAddressSchema.meta({
          description:
            'The postal address of the building. See [`PostalAddress`](/my-business/reference/rest/v4/PostalAddress) for details. Note that only a single address line and region code are required.',
        }).exactOptional(),
        buildingName: z
          .string()
          .meta({
            description:
              'The building name as seen by users in Calendar. Must be unique for the customer. For example, "NYC-CHEL". The maximum length is 100 characters.',
          })
          .exactOptional(),
        coordinates: BuildingCoordinatesSchema.meta({
          description:
            'The geographic coordinates of the center of the building, expressed as latitude and longitude in decimal degrees.',
        }).exactOptional(),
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
    .output(BuildingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerResourcesCalendars: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customer: z.string(),
        maxResults: z.int().min(1).max(500).exactOptional(),
        orderBy: z.string().exactOptional(),
        pageToken: z.string().exactOptional(),
        query: z.string().exactOptional(),
      }),
    )
    .output(CalendarResourcesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1CustomerCustomerResourcesCalendars: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customer: z.string(),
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
    .output(CalendarResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customer: z.string(),
        calendarResourceId: z.string(),
      }),
    )
    .output(CalendarResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customer: z.string(),
        calendarResourceId: z.string(),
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
    .output(CalendarResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customer: z.string(),
        calendarResourceId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customer: z.string(),
        calendarResourceId: z.string(),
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
    .output(CalendarResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerResourcesFeatures: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customer: z.string(),
        maxResults: z.int().min(1).max(500).exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(FeaturesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1CustomerCustomerResourcesFeatures: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customer: z.string(),
        etags: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
        kind: z
          .string()
          .default('admin#directory#resources#features#Feature')
          .meta({ description: 'Kind of resource this is.' })
          .exactOptional(),
        name: z.string().meta({ description: 'The name of the feature.' }).exactOptional(),
      }),
    )
    .output(FeatureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKey: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customer: z.string(),
        featureKey: z.string(),
      }),
    )
    .output(FeatureSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKey: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customer: z.string(),
        featureKey: z.string(),
        etags: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
        kind: z
          .string()
          .default('admin#directory#resources#features#Feature')
          .meta({ description: 'Kind of resource this is.' })
          .exactOptional(),
        name: z.string().meta({ description: 'The name of the feature.' }).exactOptional(),
      }),
    )
    .output(FeatureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKey: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customer: z.string(),
        featureKey: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKey: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customer: z.string(),
        featureKey: z.string(),
        etags: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
        kind: z
          .string()
          .default('admin#directory#resources#features#Feature')
          .meta({ description: 'Kind of resource this is.' })
          .exactOptional(),
        name: z.string().meta({ description: 'The name of the feature.' }).exactOptional(),
      }),
    )
    .output(FeatureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1CustomerCustomerResourcesFeaturesOldNameRename: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customer: z.string(),
        oldName: z.string(),
        newName: z.string().meta({ description: 'New name of the feature.' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerRoleassignments: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customer: z.string(),
        includeIndirectRoleAssignments: z.boolean().exactOptional(),
        maxResults: z.int().min(1).max(200).exactOptional(),
        pageToken: z.string().exactOptional(),
        roleId: z.string().exactOptional(),
        userKey: z.string().exactOptional(),
      }),
    )
    .output(RoleAssignmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1CustomerCustomerRoleassignments: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customer: z.string(),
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
    .output(RoleAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerRoleassignmentsRoleAssignmentId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customer: z.string(),
        roleAssignmentId: z.string(),
      }),
    )
    .output(RoleAssignmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1CustomerCustomerRoleassignmentsRoleAssignmentId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customer: z.string(),
        roleAssignmentId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerRoles: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customer: z.string(),
        maxResults: z.int().min(1).max(100).exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(RolesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1CustomerCustomerRoles: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customer: z.string(),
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
    .output(RoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerRolesALLPrivileges: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customer: z.string(),
      }),
    )
    .output(PrivilegesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerRolesRoleId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customer: z.string(),
        roleId: z.string(),
      }),
    )
    .output(RoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminDirectoryV1CustomerCustomerRolesRoleId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customer: z.string(),
        roleId: z.string(),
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
    .output(RoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1CustomerCustomerRolesRoleId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customer: z.string(),
        roleId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminDirectoryV1CustomerCustomerRolesRoleId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customer: z.string(),
        roleId: z.string(),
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
    .output(RoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomersCustomerKey: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customerKey: z.string(),
      }),
    )
    .output(CustomerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminDirectoryV1CustomersCustomerKey: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customerKey: z.string(),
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
        postalAddress: CustomerPostalAddressSchema.meta({
          description: "The customer's postal address information.",
        }).exactOptional(),
      }),
    )
    .output(CustomerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminDirectoryV1CustomersCustomerKey: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customerKey: z.string(),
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
        postalAddress: CustomerPostalAddressSchema.meta({
          description: "The customer's postal address information.",
        }).exactOptional(),
      }),
    )
    .output(CustomerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1Groups: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customer: z.string().exactOptional(),
        domain: z.string().exactOptional(),
        maxResults: z.int().min(1).exactOptional(),
        orderBy: z.literal('email').exactOptional(),
        pageToken: z.string().exactOptional(),
        query: z.string().exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
        userKey: z.string().exactOptional(),
      }),
    )
    .output(GroupsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1Groups: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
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
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1GroupsGroupKey: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        groupKey: z.string(),
      }),
    )
    .output(GroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminDirectoryV1GroupsGroupKey: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        groupKey: z.string(),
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
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1GroupsGroupKey: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        groupKey: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminDirectoryV1GroupsGroupKey: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        groupKey: z.string(),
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
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1GroupsGroupKeyAliases: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        groupKey: z.string(),
      }),
    )
    .output(AliasesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1GroupsGroupKeyAliases: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        groupKey: z.string(),
        alias: z.string().exactOptional(),
        etag: z.string().exactOptional(),
        id: z.string().exactOptional(),
        kind: z.string().default('admin#directory#alias').exactOptional(),
        primaryEmail: z.string().exactOptional(),
      }),
    )
    .output(AliasSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1GroupsGroupKeyAliasesAlias: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        groupKey: z.string(),
        alias: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1GroupsGroupKeyHasMemberMemberKey: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        groupKey: z.string(),
        memberKey: z.string(),
      }),
    )
    .output(MembersHasMemberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1GroupsGroupKeyMembers: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        groupKey: z.string(),
        includeDerivedMembership: z.boolean().exactOptional(),
        maxResults: z.int().min(1).exactOptional(),
        pageToken: z.string().exactOptional(),
        roles: z.string().exactOptional(),
      }),
    )
    .output(MembersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1GroupsGroupKeyMembers: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        groupKey: z.string(),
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
    .output(MemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1GroupsGroupKeyMembersMemberKey: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        groupKey: z.string(),
        memberKey: z.string(),
      }),
    )
    .output(MemberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminDirectoryV1GroupsGroupKeyMembersMemberKey: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        groupKey: z.string(),
        memberKey: z.string(),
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
    .output(MemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1GroupsGroupKeyMembersMemberKey: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        groupKey: z.string(),
        memberKey: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminDirectoryV1GroupsGroupKeyMembersMemberKey: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        groupKey: z.string(),
        memberKey: z.string(),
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
    .output(MemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1Users: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customFieldMask: z.string().exactOptional(),
        customer: z.string().exactOptional(),
        domain: z.string().exactOptional(),
        event: z.enum(['add', 'delete', 'makeAdmin', 'undelete', 'update']).exactOptional(),
        maxResults: z.int().min(1).max(500).exactOptional(),
        orderBy: z.enum(['email', 'familyName', 'givenName']).exactOptional(),
        pageToken: z.string().exactOptional(),
        projection: z.enum(['basic', 'custom', 'full']).exactOptional(),
        query: z.string().exactOptional(),
        showDeleted: z.string().exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
        viewType: z.enum(['admin_view', 'domain_public']).exactOptional(),
      }),
    )
    .output(UsersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1Users: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resolveConflictAccount: z.boolean().exactOptional(),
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
        name: UserNameSchema.meta({
          description:
            'Holds the given and family names of the user, and the read-only `fullName` value. The maximum number of characters in the `givenName` and in the `familyName` values is 60. In addition, name values support unicode/UTF-8 characters, and can contain spaces, letters (a-z), numbers (0-9), dashes (-), forward slashes (/), and periods (.). For more information about character usage rules, see the [administration help center](https://support.google.com/a/answer/9193374). Maximum allowed data size for this field is 1KB.',
        }).exactOptional(),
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
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1UsersWatch: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customFieldMask: z.string().exactOptional(),
        customer: z.string().exactOptional(),
        domain: z.string().exactOptional(),
        event: z.enum(['add', 'delete', 'makeAdmin', 'undelete', 'update']).exactOptional(),
        maxResults: z.int().min(1).max(500).exactOptional(),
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
    .output(ChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1UsersUserKey: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userKey: z.string(),
        customFieldMask: z.string().exactOptional(),
        projection: z.enum(['basic', 'custom', 'full']).exactOptional(),
        viewType: z.enum(['admin_view', 'domain_public']).exactOptional(),
      }),
    )
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminDirectoryV1UsersUserKey: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userKey: z.string(),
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
        name: UserNameSchema.meta({
          description:
            'Holds the given and family names of the user, and the read-only `fullName` value. The maximum number of characters in the `givenName` and in the `familyName` values is 60. In addition, name values support unicode/UTF-8 characters, and can contain spaces, letters (a-z), numbers (0-9), dashes (-), forward slashes (/), and periods (.). For more information about character usage rules, see the [administration help center](https://support.google.com/a/answer/9193374). Maximum allowed data size for this field is 1KB.',
        }).exactOptional(),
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
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1UsersUserKey: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userKey: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminDirectoryV1UsersUserKey: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userKey: z.string(),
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
        name: UserNameSchema.meta({
          description:
            'Holds the given and family names of the user, and the read-only `fullName` value. The maximum number of characters in the `givenName` and in the `familyName` values is 60. In addition, name values support unicode/UTF-8 characters, and can contain spaces, letters (a-z), numbers (0-9), dashes (-), forward slashes (/), and periods (.). For more information about character usage rules, see the [administration help center](https://support.google.com/a/answer/9193374). Maximum allowed data size for this field is 1KB.',
        }).exactOptional(),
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
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1UsersUserKeyAliases: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userKey: z.string(),
        event: z.enum(['add', 'delete']).exactOptional(),
      }),
    )
    .output(AliasesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1UsersUserKeyAliases: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userKey: z.string(),
        alias: z.string().exactOptional(),
        etag: z.string().exactOptional(),
        id: z.string().exactOptional(),
        kind: z.string().default('admin#directory#alias').exactOptional(),
        primaryEmail: z.string().exactOptional(),
      }),
    )
    .output(AliasSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1UsersUserKeyAliasesWatch: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userKey: z.string(),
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
    .output(ChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1UsersUserKeyAliasesAlias: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userKey: z.string(),
        alias: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1UsersUserKeyAsps: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userKey: z.string(),
      }),
    )
    .output(AspsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1UsersUserKeyAspsCodeId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userKey: z.string(),
        codeId: z.int(),
      }),
    )
    .output(AspSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1UsersUserKeyAspsCodeId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userKey: z.string(),
        codeId: z.int(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1UsersUserKeyMakeAdmin: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userKey: z.string(),
        status: z
          .boolean()
          .meta({ description: 'Indicates the administrator status of the user.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1UsersUserKeyPhotosThumbnail: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userKey: z.string(),
      }),
    )
    .output(UserPhotoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminDirectoryV1UsersUserKeyPhotosThumbnail: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userKey: z.string(),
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
    .output(UserPhotoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1UsersUserKeyPhotosThumbnail: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userKey: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminDirectoryV1UsersUserKeyPhotosThumbnail: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userKey: z.string(),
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
    .output(UserPhotoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1UsersUserKeySignOut: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userKey: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1UsersUserKeyTokens: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userKey: z.string(),
      }),
    )
    .output(TokensSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1UsersUserKeyTokensClientId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userKey: z.string(),
        clientId: z.string(),
      }),
    )
    .output(TokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1UsersUserKeyTokensClientId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userKey: z.string(),
        clientId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1UsersUserKeyTwoStepVerificationTurnOff: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userKey: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1UsersUserKeyUndelete: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userKey: z.string(),
        orgUnitPath: z.string().meta({ description: 'OrgUnit of User' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1UsersUserKeyVerificationCodes: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userKey: z.string(),
      }),
    )
    .output(VerificationCodesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1UsersUserKeyVerificationCodesGenerate: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userKey: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1UsersUserKeyVerificationCodesInvalidate: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userKey: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(PrintServerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminDirectoryV1Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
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
    .output(PrintServerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1ParentChromePrintServers: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        orgUnitId: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListPrintServersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1ParentChromePrintServers: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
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
    .output(PrintServerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1ParentChromePrintServersBatchCreatePrintServers: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        requests: z
          .array(CreatePrintServerRequestSchema)
          .meta({
            description:
              'Required. A list of `PrintServer` resources to be created (max `50` per batch).',
          })
          .exactOptional(),
      }),
    )
    .output(BatchCreatePrintServersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1ParentChromePrintServersBatchDeletePrintServers: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        printServerIds: z
          .array(z.string())
          .meta({
            description: 'A list of print server IDs that should be deleted (max `100` per batch).',
          })
          .exactOptional(),
      }),
    )
    .output(BatchDeletePrintServersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1ParentChromePrinters: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        orgUnitId: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListPrintersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1ParentChromePrinters: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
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
    .output(PrinterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1ParentChromePrintersBatchCreatePrinters: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        requests: z
          .array(CreatePrinterRequestSchema)
          .meta({ description: 'A list of Printers to be created. Max 50 at a time.' })
          .exactOptional(),
      }),
    )
    .output(BatchCreatePrintersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1ParentChromePrintersBatchDeletePrinters: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        printerIds: z
          .array(z.string())
          .meta({ description: 'A list of Printer.id that should be deleted. Max 100 at a time.' })
          .exactOptional(),
      }),
    )
    .output(BatchDeletePrintersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1ParentChromePrintersListPrinterModels: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        filter: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListPrinterModelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1ChannelsStop: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
