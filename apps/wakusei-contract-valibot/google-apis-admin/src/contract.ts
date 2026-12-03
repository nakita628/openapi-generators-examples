import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        customerId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        includeChildOrgunits: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
        orderBy: v.optional(
          v.picklist([
            'annotatedLocation',
            'annotatedUser',
            'lastSync',
            'notes',
            'serialNumber',
            'status',
          ]),
        ),
        orgUnitPath: v.optional(v.string()),
        pageToken: v.optional(v.string()),
        projection: v.optional(v.picklist(['BASIC', 'FULL'])),
        query: v.optional(v.string()),
        sortOrder: v.optional(v.picklist(['ASCENDING', 'DESCENDING'])),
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
      v.object({
        customerId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        orgUnitPath: v.string(),
        deviceIds: v.optional(
          v.pipe(v.array(v.string()), v.description('Chrome OS devices to be moved to OU')),
        ),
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
      v.object({
        customerId: v.string(),
        deviceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projection: v.optional(v.picklist(['BASIC', 'FULL'])),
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
      v.object({
        customerId: v.string(),
        deviceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projection: v.optional(v.picklist(['BASIC', 'FULL'])),
        activeTimeRanges: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  activeTime: v.pipe(
                    v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    v.description('Duration of usage in milliseconds.'),
                  ),
                  date: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ),
                    ),
                    v.description('Date of usage'),
                  ),
                }),
              ),
            ),
            v.description('A list of active time ranges (Read-only).'),
          ),
        ),
        annotatedAssetId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The asset identifier as noted by an administrator or specified during enrollment.',
            ),
          ),
        ),
        annotatedLocation: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The address or location of the device as noted by the administrator. Maximum length is `200` characters. Empty values are allowed.',
            ),
          ),
        ),
        annotatedUser: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The user of the device as noted by the administrator. Maximum length is 100 characters. Empty values are allowed.',
            ),
          ),
        ),
        autoUpdateExpiration: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '(Read-only) The timestamp after which the device will stop receiving Chrome updates or support',
            ),
          ),
        ),
        bootMode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The boot mode for the device. The possible values are: * `Verified`: The device is running a valid version of the Chrome OS. * `Dev`: The devices's developer hardware switch is enabled. When booted, the device has a command line shell. For an example of a developer switch, see the [Chromebook developer information](https://www.chromium.org/chromium-os/developer-information-for-chrome-os-devices/samsung-series-5-chromebook#TOC-Developer-switch).",
            ),
          ),
        ),
        cpuInfo: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.partial(
                  v.object({
                    architecture: v.pipe(v.string(), v.description('The CPU architecture.')),
                    logicalCpus: v.pipe(
                      v.array(
                        v.pipe(
                          v.partial(
                            v.object({
                              cStates: v.pipe(
                                v.array(
                                  v.pipe(
                                    v.partial(
                                      v.object({
                                        displayName: v.pipe(
                                          v.string(),
                                          v.description('Name of the state.'),
                                        ),
                                        sessionDuration: v.pipe(
                                          v.string(),
                                          v.description(
                                            'Time spent in the state since the last reboot.',
                                          ),
                                        ),
                                      }),
                                    ),
                                    v.description(
                                      'Status of a single C-state. C-states are various modes the CPU can transition to in order to use more or less power.',
                                    ),
                                  ),
                                ),
                                v.description(
                                  'C-States indicate the power consumption state of the CPU. For more information look at documentation published by the CPU maker.',
                                ),
                              ),
                              currentScalingFrequencyKhz: v.pipe(
                                v.pipe(
                                  v.number(),
                                  v.integer(),
                                  v.minValue(-2147483648),
                                  v.maxValue(2147483647),
                                ),
                                v.description('Current frequency the CPU is running at.'),
                              ),
                              idleDuration: v.pipe(
                                v.string(),
                                v.description('Idle time since last boot.'),
                              ),
                              maxScalingFrequencyKhz: v.pipe(
                                v.pipe(
                                  v.number(),
                                  v.integer(),
                                  v.minValue(-2147483648),
                                  v.maxValue(2147483647),
                                ),
                                v.description(
                                  'Maximum frequency the CPU is allowed to run at, by policy.',
                                ),
                              ),
                            }),
                          ),
                          v.description('Status of a single logical CPU.'),
                        ),
                      ),
                      v.description('Information for the Logical CPUs'),
                    ),
                    maxClockSpeedKhz: v.pipe(
                      v.pipe(
                        v.number(),
                        v.integer(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      v.description('The max CPU clock speed in kHz.'),
                    ),
                    model: v.pipe(v.string(), v.description('The CPU model name.')),
                  }),
                ),
                v.description('CPU specs for a CPU.'),
              ),
            ),
            v.description('Information regarding CPU specs in the device.'),
          ),
        ),
        cpuStatusReports: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  cpuTemperatureInfo: v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          label: v.pipe(v.string(), v.description('CPU label')),
                          temperature: v.pipe(
                            v.pipe(
                              v.number(),
                              v.integer(),
                              v.minValue(-2147483648),
                              v.maxValue(2147483647),
                            ),
                            v.description('Temperature in Celsius degrees.'),
                          ),
                        }),
                      ),
                    ),
                    v.description('A list of CPU temperature samples.'),
                  ),
                  cpuUtilizationPercentageInfo: v.array(
                    v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                  ),
                  reportTime: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('Date and time the report was received.'),
                  ),
                }),
              ),
            ),
            v.description('Reports of CPU utilization and temperature (Read-only)'),
          ),
        ),
        deprovisionReason: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description('(Read-only) Deprovision reason.'),
          ),
        ),
        deviceFiles: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  createTime: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('Date and time the file was created'),
                  ),
                  downloadUrl: v.pipe(v.string(), v.description('File download URL')),
                  name: v.pipe(v.string(), v.description('File name')),
                  type: v.pipe(v.string(), v.description('File type')),
                }),
              ),
            ),
            v.description('A list of device files to download (Read-only)'),
          ),
        ),
        deviceLicenseType: v.optional(
          v.pipe(
            v.picklist([
              'deviceLicenseTypeUnspecified',
              'enterprise',
              'enterpriseUpgrade',
              'educationUpgrade',
              'education',
              'kioskUpgrade',
            ]),
            v.description('Output only. Device license type.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        diskVolumeReports: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  volumeInfo: v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          storageFree: v.pipe(
                            v.string(),
                            v.description('Free disk space [in bytes]'),
                          ),
                          storageTotal: v.pipe(
                            v.string(),
                            v.description('Total disk space [in bytes]'),
                          ),
                          volumeId: v.pipe(v.string(), v.description('Volume id')),
                        }),
                      ),
                    ),
                    v.description('Disk volumes'),
                  ),
                }),
              ),
            ),
            v.description('Reports of disk space and other info about mounted/connected volumes.'),
          ),
        ),
        dockMacAddress: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '(Read-only) Built-in MAC address for the docking station that the device connected to. Factory sets Media access control address (MAC address) assigned for use by a dock. It is reserved specifically for MAC pass through device policy. The format is twelve (12) hexadecimal digits without any delimiter (uppercase letters). This is only relevant for some devices.',
            ),
          ),
        ),
        etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
        ethernetMacAddress: v.optional(
          v.pipe(
            v.string(),
            v.description("The device's MAC address on the ethernet network interface."),
          ),
        ),
        ethernetMacAddress0: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '(Read-only) MAC address used by the Chromebook’s internal ethernet port, and for onboard network (ethernet) interface. The format is twelve (12) hexadecimal digits without any delimiter (uppercase letters). This is only relevant for some devices.',
            ),
          ),
        ),
        firmwareVersion: v.optional(
          v.pipe(v.string(), v.description("The Chrome device's firmware version.")),
        ),
        firstEnrollmentTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Date and time for the first time the device was enrolled.'),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'admin#directory#chromeosdevice'),
            v.description(
              'The type of resource. For the Chromeosdevices resource, the value is `admin#directory#chromeosdevice`.',
            ),
          ),
        ),
        lastDeprovisionTimestamp: v.optional(
          v.pipe(
            v.string(),
            v.description('(Read-only) Date and time for the last deprovision of the device.'),
          ),
        ),
        lastEnrollmentTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Date and time the device was last enrolled (Read-only)'),
          ),
        ),
        lastKnownNetwork: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.partial(
                  v.object({
                    ipAddress: v.pipe(v.string(), v.description('The IP address.')),
                    wanIpAddress: v.pipe(v.string(), v.description('The WAN IP address.')),
                  }),
                ),
                v.description('Information for an ip address.'),
              ),
            ),
            v.description('Contains last known network (Read-only)'),
          ),
        ),
        lastSync: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Date and time the device was last synchronized with the policy settings in the G Suite administrator control panel (Read-only)',
            ),
          ),
        ),
        macAddress: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The device's wireless MAC address. If the device does not have this information, it is not included in the response.",
            ),
          ),
        ),
        manufactureDate: v.optional(
          v.pipe(
            v.string(),
            v.description('(Read-only) The date the device was manufactured in yyyy-mm-dd format.'),
          ),
        ),
        meid: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The Mobile Equipment Identifier (MEID) or the International Mobile Equipment Identity (IMEI) for the 3G mobile card in a mobile device. A MEID/IMEI is typically used when adding a device to a wireless carrier's post-pay service plan. If the device does not have this information, this property is not included in the response. For more information on how to export a MEID/IMEI list, see the [Developer's Guide](/admin-sdk/directory/v1/guides/manage-chrome-devices.html#export_meid).",
            ),
          ),
        ),
        model: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The device's model information. If the device does not have this information, this property is not included in the response.",
            ),
          ),
        ),
        notes: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Notes about this device added by the administrator. This property can be [searched](https://support.google.com/chrome/a/answer/1698333) with the [list](/admin-sdk/directory/v1/reference/chromeosdevices/list) method's `query` parameter. Maximum length is 500 characters. Empty values are allowed.",
            ),
          ),
        ),
        orderNumber: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The device's order number. Only devices directly purchased from Google have an order number.",
            ),
          ),
        ),
        orgUnitId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The unique ID of the organizational unit. orgUnitPath is the human readable version of orgUnitId. While orgUnitPath may change by renaming an organizational unit within the path, orgUnitId is unchangeable for one organizational unit. This property can be [updated](/admin-sdk/directory/v1/guides/manage-chrome-devices#move_chrome_devices_to_ou) using the API. For more information about how to create an organizational structure for your device, see the [administration help center](https://support.google.com/a/answer/182433).',
            ),
          ),
        ),
        orgUnitPath: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The full parent path with the organizational unit's name associated with the device. Path names are case insensitive. If the parent organizational unit is the top-level organization, it is represented as a forward slash, `/`. This property can be [updated](/admin-sdk/directory/v1/guides/manage-chrome-devices#move_chrome_devices_to_ou) using the API. For more information about how to create an organizational structure for your device, see the [administration help center](https://support.google.com/a/answer/182433).",
            ),
          ),
        ),
        osUpdateStatus: v.optional(OsUpdateStatusSchema),
        osVersion: v.optional(
          v.pipe(v.string(), v.description("The Chrome device's operating system version.")),
        ),
        platformVersion: v.optional(
          v.pipe(v.string(), v.description("The Chrome device's platform version.")),
        ),
        recentUsers: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.partial(
                  v.object({
                    email: v.pipe(
                      v.string(),
                      v.description(
                        "The user's email address. This is only present if the user type is `USER_TYPE_MANAGED`.",
                      ),
                    ),
                    type: v.pipe(v.string(), v.description('The type of the user.')),
                  }),
                ),
                v.description(
                  'A list of recent device users, in descending order, by last login time.',
                ),
              ),
            ),
            v.description(
              'A list of recent device users, in descending order, by last login time.',
            ),
          ),
        ),
        screenshotFiles: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  createTime: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('Date and time the file was created'),
                  ),
                  downloadUrl: v.pipe(v.string(), v.description('File download URL')),
                  name: v.pipe(v.string(), v.description('File name')),
                  type: v.pipe(v.string(), v.description('File type')),
                }),
              ),
            ),
            v.description(
              'A list of screenshot files to download. Type is always "SCREENSHOT_FILE". (Read-only)',
            ),
          ),
        ),
        serialNumber: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The Chrome device serial number entered when the device was enabled. This value is the same as the Admin console's *Serial Number* in the *Chrome OS Devices* tab.",
            ),
          ),
        ),
        status: v.optional(v.pipe(v.string(), v.description('The status of the device.'))),
        supportEndDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Final date the device will be supported (Read-only)'),
          ),
        ),
        systemRamFreeReports: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  reportTime: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('Date and time the report was received.'),
                  ),
                  systemRamFreeInfo: v.array(v.string()),
                }),
              ),
            ),
            v.description('Reports of amounts of available RAM memory (Read-only)'),
          ),
        ),
        systemRamTotal: v.optional(
          v.pipe(v.string(), v.description('Total RAM on the device [in bytes] (Read-only)')),
        ),
        tpmVersionInfo: v.optional(
          v.pipe(
            v.partial(
              v.object({
                family: v.pipe(
                  v.string(),
                  v.description(
                    'TPM family. We use the TPM 2.0 style encoding, e.g.: TPM 1.2: "1.2" -> 312e3200 TPM 2.0: "2.0" -> 322e3000',
                  ),
                ),
                firmwareVersion: v.pipe(v.string(), v.description('TPM firmware version.')),
                manufacturer: v.pipe(v.string(), v.description('TPM manufacturer code.')),
                specLevel: v.pipe(
                  v.string(),
                  v.description(
                    'TPM specification level. See Library Specification for TPM 2.0 and Main Specification for TPM 1.2.',
                  ),
                ),
                tpmModel: v.pipe(v.string(), v.description('TPM model number.')),
                vendorSpecific: v.pipe(
                  v.string(),
                  v.description('Vendor-specific information such as Vendor ID.'),
                ),
              }),
            ),
            v.description('Trusted Platform Module (TPM) (Read-only)'),
          ),
        ),
        willAutoRenew: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Determines if the device will auto renew its support after the support end date. This is a read-only property.',
            ),
          ),
        ),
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
      v.object({
        customerId: v.string(),
        deviceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projection: v.optional(v.picklist(['BASIC', 'FULL'])),
        activeTimeRanges: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  activeTime: v.pipe(
                    v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    v.description('Duration of usage in milliseconds.'),
                  ),
                  date: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ),
                    ),
                    v.description('Date of usage'),
                  ),
                }),
              ),
            ),
            v.description('A list of active time ranges (Read-only).'),
          ),
        ),
        annotatedAssetId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The asset identifier as noted by an administrator or specified during enrollment.',
            ),
          ),
        ),
        annotatedLocation: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The address or location of the device as noted by the administrator. Maximum length is `200` characters. Empty values are allowed.',
            ),
          ),
        ),
        annotatedUser: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The user of the device as noted by the administrator. Maximum length is 100 characters. Empty values are allowed.',
            ),
          ),
        ),
        autoUpdateExpiration: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '(Read-only) The timestamp after which the device will stop receiving Chrome updates or support',
            ),
          ),
        ),
        bootMode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The boot mode for the device. The possible values are: * `Verified`: The device is running a valid version of the Chrome OS. * `Dev`: The devices's developer hardware switch is enabled. When booted, the device has a command line shell. For an example of a developer switch, see the [Chromebook developer information](https://www.chromium.org/chromium-os/developer-information-for-chrome-os-devices/samsung-series-5-chromebook#TOC-Developer-switch).",
            ),
          ),
        ),
        cpuInfo: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.partial(
                  v.object({
                    architecture: v.pipe(v.string(), v.description('The CPU architecture.')),
                    logicalCpus: v.pipe(
                      v.array(
                        v.pipe(
                          v.partial(
                            v.object({
                              cStates: v.pipe(
                                v.array(
                                  v.pipe(
                                    v.partial(
                                      v.object({
                                        displayName: v.pipe(
                                          v.string(),
                                          v.description('Name of the state.'),
                                        ),
                                        sessionDuration: v.pipe(
                                          v.string(),
                                          v.description(
                                            'Time spent in the state since the last reboot.',
                                          ),
                                        ),
                                      }),
                                    ),
                                    v.description(
                                      'Status of a single C-state. C-states are various modes the CPU can transition to in order to use more or less power.',
                                    ),
                                  ),
                                ),
                                v.description(
                                  'C-States indicate the power consumption state of the CPU. For more information look at documentation published by the CPU maker.',
                                ),
                              ),
                              currentScalingFrequencyKhz: v.pipe(
                                v.pipe(
                                  v.number(),
                                  v.integer(),
                                  v.minValue(-2147483648),
                                  v.maxValue(2147483647),
                                ),
                                v.description('Current frequency the CPU is running at.'),
                              ),
                              idleDuration: v.pipe(
                                v.string(),
                                v.description('Idle time since last boot.'),
                              ),
                              maxScalingFrequencyKhz: v.pipe(
                                v.pipe(
                                  v.number(),
                                  v.integer(),
                                  v.minValue(-2147483648),
                                  v.maxValue(2147483647),
                                ),
                                v.description(
                                  'Maximum frequency the CPU is allowed to run at, by policy.',
                                ),
                              ),
                            }),
                          ),
                          v.description('Status of a single logical CPU.'),
                        ),
                      ),
                      v.description('Information for the Logical CPUs'),
                    ),
                    maxClockSpeedKhz: v.pipe(
                      v.pipe(
                        v.number(),
                        v.integer(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      v.description('The max CPU clock speed in kHz.'),
                    ),
                    model: v.pipe(v.string(), v.description('The CPU model name.')),
                  }),
                ),
                v.description('CPU specs for a CPU.'),
              ),
            ),
            v.description('Information regarding CPU specs in the device.'),
          ),
        ),
        cpuStatusReports: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  cpuTemperatureInfo: v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          label: v.pipe(v.string(), v.description('CPU label')),
                          temperature: v.pipe(
                            v.pipe(
                              v.number(),
                              v.integer(),
                              v.minValue(-2147483648),
                              v.maxValue(2147483647),
                            ),
                            v.description('Temperature in Celsius degrees.'),
                          ),
                        }),
                      ),
                    ),
                    v.description('A list of CPU temperature samples.'),
                  ),
                  cpuUtilizationPercentageInfo: v.array(
                    v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                  ),
                  reportTime: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('Date and time the report was received.'),
                  ),
                }),
              ),
            ),
            v.description('Reports of CPU utilization and temperature (Read-only)'),
          ),
        ),
        deprovisionReason: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description('(Read-only) Deprovision reason.'),
          ),
        ),
        deviceFiles: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  createTime: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('Date and time the file was created'),
                  ),
                  downloadUrl: v.pipe(v.string(), v.description('File download URL')),
                  name: v.pipe(v.string(), v.description('File name')),
                  type: v.pipe(v.string(), v.description('File type')),
                }),
              ),
            ),
            v.description('A list of device files to download (Read-only)'),
          ),
        ),
        deviceLicenseType: v.optional(
          v.pipe(
            v.picklist([
              'deviceLicenseTypeUnspecified',
              'enterprise',
              'enterpriseUpgrade',
              'educationUpgrade',
              'education',
              'kioskUpgrade',
            ]),
            v.description('Output only. Device license type.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        diskVolumeReports: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  volumeInfo: v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          storageFree: v.pipe(
                            v.string(),
                            v.description('Free disk space [in bytes]'),
                          ),
                          storageTotal: v.pipe(
                            v.string(),
                            v.description('Total disk space [in bytes]'),
                          ),
                          volumeId: v.pipe(v.string(), v.description('Volume id')),
                        }),
                      ),
                    ),
                    v.description('Disk volumes'),
                  ),
                }),
              ),
            ),
            v.description('Reports of disk space and other info about mounted/connected volumes.'),
          ),
        ),
        dockMacAddress: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '(Read-only) Built-in MAC address for the docking station that the device connected to. Factory sets Media access control address (MAC address) assigned for use by a dock. It is reserved specifically for MAC pass through device policy. The format is twelve (12) hexadecimal digits without any delimiter (uppercase letters). This is only relevant for some devices.',
            ),
          ),
        ),
        etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
        ethernetMacAddress: v.optional(
          v.pipe(
            v.string(),
            v.description("The device's MAC address on the ethernet network interface."),
          ),
        ),
        ethernetMacAddress0: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '(Read-only) MAC address used by the Chromebook’s internal ethernet port, and for onboard network (ethernet) interface. The format is twelve (12) hexadecimal digits without any delimiter (uppercase letters). This is only relevant for some devices.',
            ),
          ),
        ),
        firmwareVersion: v.optional(
          v.pipe(v.string(), v.description("The Chrome device's firmware version.")),
        ),
        firstEnrollmentTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Date and time for the first time the device was enrolled.'),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'admin#directory#chromeosdevice'),
            v.description(
              'The type of resource. For the Chromeosdevices resource, the value is `admin#directory#chromeosdevice`.',
            ),
          ),
        ),
        lastDeprovisionTimestamp: v.optional(
          v.pipe(
            v.string(),
            v.description('(Read-only) Date and time for the last deprovision of the device.'),
          ),
        ),
        lastEnrollmentTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Date and time the device was last enrolled (Read-only)'),
          ),
        ),
        lastKnownNetwork: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.partial(
                  v.object({
                    ipAddress: v.pipe(v.string(), v.description('The IP address.')),
                    wanIpAddress: v.pipe(v.string(), v.description('The WAN IP address.')),
                  }),
                ),
                v.description('Information for an ip address.'),
              ),
            ),
            v.description('Contains last known network (Read-only)'),
          ),
        ),
        lastSync: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Date and time the device was last synchronized with the policy settings in the G Suite administrator control panel (Read-only)',
            ),
          ),
        ),
        macAddress: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The device's wireless MAC address. If the device does not have this information, it is not included in the response.",
            ),
          ),
        ),
        manufactureDate: v.optional(
          v.pipe(
            v.string(),
            v.description('(Read-only) The date the device was manufactured in yyyy-mm-dd format.'),
          ),
        ),
        meid: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The Mobile Equipment Identifier (MEID) or the International Mobile Equipment Identity (IMEI) for the 3G mobile card in a mobile device. A MEID/IMEI is typically used when adding a device to a wireless carrier's post-pay service plan. If the device does not have this information, this property is not included in the response. For more information on how to export a MEID/IMEI list, see the [Developer's Guide](/admin-sdk/directory/v1/guides/manage-chrome-devices.html#export_meid).",
            ),
          ),
        ),
        model: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The device's model information. If the device does not have this information, this property is not included in the response.",
            ),
          ),
        ),
        notes: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Notes about this device added by the administrator. This property can be [searched](https://support.google.com/chrome/a/answer/1698333) with the [list](/admin-sdk/directory/v1/reference/chromeosdevices/list) method's `query` parameter. Maximum length is 500 characters. Empty values are allowed.",
            ),
          ),
        ),
        orderNumber: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The device's order number. Only devices directly purchased from Google have an order number.",
            ),
          ),
        ),
        orgUnitId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The unique ID of the organizational unit. orgUnitPath is the human readable version of orgUnitId. While orgUnitPath may change by renaming an organizational unit within the path, orgUnitId is unchangeable for one organizational unit. This property can be [updated](/admin-sdk/directory/v1/guides/manage-chrome-devices#move_chrome_devices_to_ou) using the API. For more information about how to create an organizational structure for your device, see the [administration help center](https://support.google.com/a/answer/182433).',
            ),
          ),
        ),
        orgUnitPath: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The full parent path with the organizational unit's name associated with the device. Path names are case insensitive. If the parent organizational unit is the top-level organization, it is represented as a forward slash, `/`. This property can be [updated](/admin-sdk/directory/v1/guides/manage-chrome-devices#move_chrome_devices_to_ou) using the API. For more information about how to create an organizational structure for your device, see the [administration help center](https://support.google.com/a/answer/182433).",
            ),
          ),
        ),
        osUpdateStatus: v.optional(OsUpdateStatusSchema),
        osVersion: v.optional(
          v.pipe(v.string(), v.description("The Chrome device's operating system version.")),
        ),
        platformVersion: v.optional(
          v.pipe(v.string(), v.description("The Chrome device's platform version.")),
        ),
        recentUsers: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.partial(
                  v.object({
                    email: v.pipe(
                      v.string(),
                      v.description(
                        "The user's email address. This is only present if the user type is `USER_TYPE_MANAGED`.",
                      ),
                    ),
                    type: v.pipe(v.string(), v.description('The type of the user.')),
                  }),
                ),
                v.description(
                  'A list of recent device users, in descending order, by last login time.',
                ),
              ),
            ),
            v.description(
              'A list of recent device users, in descending order, by last login time.',
            ),
          ),
        ),
        screenshotFiles: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  createTime: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('Date and time the file was created'),
                  ),
                  downloadUrl: v.pipe(v.string(), v.description('File download URL')),
                  name: v.pipe(v.string(), v.description('File name')),
                  type: v.pipe(v.string(), v.description('File type')),
                }),
              ),
            ),
            v.description(
              'A list of screenshot files to download. Type is always "SCREENSHOT_FILE". (Read-only)',
            ),
          ),
        ),
        serialNumber: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The Chrome device serial number entered when the device was enabled. This value is the same as the Admin console's *Serial Number* in the *Chrome OS Devices* tab.",
            ),
          ),
        ),
        status: v.optional(v.pipe(v.string(), v.description('The status of the device.'))),
        supportEndDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Final date the device will be supported (Read-only)'),
          ),
        ),
        systemRamFreeReports: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  reportTime: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('Date and time the report was received.'),
                  ),
                  systemRamFreeInfo: v.array(v.string()),
                }),
              ),
            ),
            v.description('Reports of amounts of available RAM memory (Read-only)'),
          ),
        ),
        systemRamTotal: v.optional(
          v.pipe(v.string(), v.description('Total RAM on the device [in bytes] (Read-only)')),
        ),
        tpmVersionInfo: v.optional(
          v.pipe(
            v.partial(
              v.object({
                family: v.pipe(
                  v.string(),
                  v.description(
                    'TPM family. We use the TPM 2.0 style encoding, e.g.: TPM 1.2: "1.2" -> 312e3200 TPM 2.0: "2.0" -> 322e3000',
                  ),
                ),
                firmwareVersion: v.pipe(v.string(), v.description('TPM firmware version.')),
                manufacturer: v.pipe(v.string(), v.description('TPM manufacturer code.')),
                specLevel: v.pipe(
                  v.string(),
                  v.description(
                    'TPM specification level. See Library Specification for TPM 2.0 and Main Specification for TPM 1.2.',
                  ),
                ),
                tpmModel: v.pipe(v.string(), v.description('TPM model number.')),
                vendorSpecific: v.pipe(
                  v.string(),
                  v.description('Vendor-specific information such as Vendor ID.'),
                ),
              }),
            ),
            v.description('Trusted Platform Module (TPM) (Read-only)'),
          ),
        ),
        willAutoRenew: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Determines if the device will auto renew its support after the support end date. This is a read-only property.',
            ),
          ),
        ),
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
      v.object({
        customerId: v.string(),
        deviceId: v.string(),
        commandId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        customerId: v.string(),
        deviceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        commandType: v.optional(
          v.pipe(
            v.picklist([
              'COMMAND_TYPE_UNSPECIFIED',
              'REBOOT',
              'TAKE_A_SCREENSHOT',
              'SET_VOLUME',
              'WIPE_USERS',
              'REMOTE_POWERWASH',
              'DEVICE_START_CRD_SESSION',
              'CAPTURE_LOGS',
              'FETCH_SUPPORT_PACKET',
            ]),
            v.description('The type of command.'),
          ),
        ),
        payload: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The payload for the command, provide it only if command supports it. The following commands support adding payload: * `SET_VOLUME`: Payload is a stringified JSON object in the form: { "volume": 50 }. The volume has to be an integer in the range [0,100]. * `DEVICE_START_CRD_SESSION`: Payload is optionally a stringified JSON object in the form: { "ackedUserPresence": true }. `ackedUserPresence` is a boolean. By default, `ackedUserPresence` is set to `false`. To start a Chrome Remote Desktop session for an active device, set `ackedUserPresence` to `true`. * `REBOOT`: Payload is a stringified JSON object in the form: { "user_session_delay_seconds": 300 }. The delay has to be in the range [0, 300]. * `FETCH_SUPPORT_PACKET`: Payload is optionally a stringified JSON object in the form: {"supportPacketDetails":{ "issueCaseId": optional_support_case_id_string, "issueDescription": optional_issue_description_string, "requestedDataCollectors": []}} The list of available `data_collector_enums` are as following: Chrome System Information (1), Crash IDs (2), Memory Details (3), UI Hierarchy (4), Additional ChromeOS Platform Logs (5), Device Event (6), Intel WiFi NICs Debug Dump (7), Touch Events (8), Lacros (9), Lacros System Information (10), ChromeOS Flex Logs (11), DBus Details (12), ChromeOS Network Routes (13), ChromeOS Shill (Connection Manager) Logs (14), Policies (15), ChromeOS System State and Logs (16), ChromeOS System Logs (17), ChromeOS Chrome User Logs (18), ChromeOS Bluetooth (19), ChromeOS Connected Input Devices (20), ChromeOS Traffic Counters (21), ChromeOS Virtual Keyboard (22), ChromeOS Network Health (23). See more details in [help article](https://support.google.com/chrome/a?p=remote-log).',
            ),
          ),
        ),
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
      v.object({
        customerId: v.string(),
        resourceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        action: v.optional(
          v.pipe(v.string(), v.description('Action to be taken on the Chrome OS device.')),
        ),
        deprovisionReason: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Only used when the action is `deprovision`. With the `deprovision` action, this field is required. *Note*: The deprovision reason is audited because it might have implications on licenses for perpetual subscription customers.',
            ),
          ),
        ),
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
      v.object({
        customerId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        changeChromeOsDeviceStatusAction: v.optional(
          v.pipe(
            v.picklist([
              'CHANGE_CHROME_OS_DEVICE_STATUS_ACTION_UNSPECIFIED',
              'CHANGE_CHROME_OS_DEVICE_STATUS_ACTION_DEPROVISION',
              'CHANGE_CHROME_OS_DEVICE_STATUS_ACTION_DISABLE',
              'CHANGE_CHROME_OS_DEVICE_STATUS_ACTION_REENABLE',
            ]),
            v.description(
              'Required. The action to take on the ChromeOS device in order to change its status.',
            ),
          ),
        ),
        deprovisionReason: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description(
              "Optional. The reason behind a device deprovision. Must be provided if 'changeChromeOsDeviceStatusAction' is set to 'CHANGE_CHROME_OS_DEVICE_STATUS_ACTION_DEPROVISION'. Otherwise, omit this field.",
            ),
          ),
        ),
        deviceIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Required. List of the IDs of the ChromeOS devices to change. Maximum 50.',
            ),
          ),
        ),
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
      v.object({
        customerId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        orderBy: v.optional(
          v.picklist(['deviceId', 'email', 'lastSync', 'model', 'name', 'os', 'status', 'type']),
        ),
        pageToken: v.optional(v.string()),
        projection: v.optional(v.picklist(['BASIC', 'FULL'])),
        query: v.optional(v.string()),
        sortOrder: v.optional(v.picklist(['ASCENDING', 'DESCENDING'])),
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
      v.object({
        customerId: v.string(),
        resourceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projection: v.optional(v.picklist(['BASIC', 'FULL'])),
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
      v.object({
        customerId: v.string(),
        resourceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        customerId: v.string(),
        resourceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        action: v.optional(
          v.pipe(v.string(), v.description('The action to be performed on the device.')),
        ),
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
      v.object({
        customerId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        orgUnitPath: v.optional(v.string()),
        type: v.optional(v.picklist(['all', 'children', 'allIncludingParent'])),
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
      v.object({
        customerId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        blockInheritance: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Determines if a sub-organizational unit can inherit the settings of the parent organization. The default value is `false`, meaning a sub-organizational unit inherits the settings of the nearest parent organizational unit. This field is deprecated. Setting it to `true` is no longer supported and can have _unintended consequences_. For more information about inheritance and users in an organization structure, see the [administration help center](https://support.google.com/a/answer/4352075).',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('Description of the organizational unit.')),
        ),
        etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'admin#directory#orgUnit'),
            v.description(
              'The type of the API resource. For Orgunits resources, the value is `admin#directory#orgUnit`.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The organizational unit's path name. For example, an organizational unit's name within the /corp/support/sales_support parent path is sales_support. Required.",
            ),
          ),
        ),
        orgUnitId: v.optional(
          v.pipe(v.string(), v.description('The unique ID of the organizational unit.')),
        ),
        orgUnitPath: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The full path to the organizational unit. The `orgUnitPath` is a derived property. When listed, it is derived from `parentOrgunitPath` and organizational unit's `name`. For example, for an organizational unit named 'apps' under parent organization '/engineering', the orgUnitPath is '/engineering/apps'. In order to edit an `orgUnitPath`, either update the name of the organization or the `parentOrgunitPath`. A user's organizational unit determines which Google Workspace services the user has access to. If the user is moved to a new organization, the user's access changes. For more information about organization structures, see the [administration help center](https://support.google.com/a/answer/4352075). For more information about moving a user to a different organization, see [Update a user](/admin-sdk/directory/v1/guides/manage-users.html#update_user).",
            ),
          ),
        ),
        parentOrgUnitId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The unique ID of the parent organizational unit. Required, unless `parentOrgUnitPath` is set.',
            ),
          ),
        ),
        parentOrgUnitPath: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The organizational unit's parent path. For example, /corp/sales is the parent path for /corp/sales/sales_support organizational unit. Required, unless `parentOrgUnitId` is set.",
            ),
          ),
        ),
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
      v.object({
        customerId: v.string(),
        orgUnitPath: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        customerId: v.string(),
        orgUnitPath: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        blockInheritance: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Determines if a sub-organizational unit can inherit the settings of the parent organization. The default value is `false`, meaning a sub-organizational unit inherits the settings of the nearest parent organizational unit. This field is deprecated. Setting it to `true` is no longer supported and can have _unintended consequences_. For more information about inheritance and users in an organization structure, see the [administration help center](https://support.google.com/a/answer/4352075).',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('Description of the organizational unit.')),
        ),
        etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'admin#directory#orgUnit'),
            v.description(
              'The type of the API resource. For Orgunits resources, the value is `admin#directory#orgUnit`.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The organizational unit's path name. For example, an organizational unit's name within the /corp/support/sales_support parent path is sales_support. Required.",
            ),
          ),
        ),
        orgUnitId: v.optional(
          v.pipe(v.string(), v.description('The unique ID of the organizational unit.')),
        ),
        parentOrgUnitId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The unique ID of the parent organizational unit. Required, unless `parentOrgUnitPath` is set.',
            ),
          ),
        ),
        parentOrgUnitPath: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The organizational unit's parent path. For example, /corp/sales is the parent path for /corp/sales/sales_support organizational unit. Required, unless `parentOrgUnitId` is set.",
            ),
          ),
        ),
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
      v.object({
        customerId: v.string(),
        orgUnitPath: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        customerId: v.string(),
        orgUnitPath: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        blockInheritance: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Determines if a sub-organizational unit can inherit the settings of the parent organization. The default value is `false`, meaning a sub-organizational unit inherits the settings of the nearest parent organizational unit. This field is deprecated. Setting it to `true` is no longer supported and can have _unintended consequences_. For more information about inheritance and users in an organization structure, see the [administration help center](https://support.google.com/a/answer/4352075).',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('Description of the organizational unit.')),
        ),
        etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'admin#directory#orgUnit'),
            v.description(
              'The type of the API resource. For Orgunits resources, the value is `admin#directory#orgUnit`.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The organizational unit's path name. For example, an organizational unit's name within the /corp/support/sales_support parent path is sales_support. Required.",
            ),
          ),
        ),
        orgUnitId: v.optional(
          v.pipe(v.string(), v.description('The unique ID of the organizational unit.')),
        ),
        parentOrgUnitId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The unique ID of the parent organizational unit. Required, unless `parentOrgUnitPath` is set.',
            ),
          ),
        ),
        parentOrgUnitPath: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The organizational unit's parent path. For example, /corp/sales is the parent path for /corp/sales/sales_support organizational unit. Required, unless `parentOrgUnitId` is set.",
            ),
          ),
        ),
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
      v.object({
        customerId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        customerId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        displayName: v.optional(v.pipe(v.string(), v.description('Display name for the schema.'))),
        etag: v.optional(v.pipe(v.string(), v.description('The ETag of the resource.'))),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'admin#directory#schema'),
            v.description('Kind of resource this is.'),
          ),
        ),
        schemaId: v.optional(
          v.pipe(v.string(), v.description('The unique identifier of the schema (Read-only)')),
        ),
        schemaName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The schema's name. Each `schema_name` must be unique within a customer. Reusing a name results in a `409: Entity already exists` error.",
            ),
          ),
        ),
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
      v.object({
        customerId: v.string(),
        schemaKey: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        customerId: v.string(),
        schemaKey: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        displayName: v.optional(v.pipe(v.string(), v.description('Display name for the schema.'))),
        etag: v.optional(v.pipe(v.string(), v.description('The ETag of the resource.'))),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'admin#directory#schema'),
            v.description('Kind of resource this is.'),
          ),
        ),
        schemaId: v.optional(
          v.pipe(v.string(), v.description('The unique identifier of the schema (Read-only)')),
        ),
        schemaName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The schema's name. Each `schema_name` must be unique within a customer. Reusing a name results in a `409: Entity already exists` error.",
            ),
          ),
        ),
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
      v.object({
        customerId: v.string(),
        schemaKey: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        customerId: v.string(),
        schemaKey: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        displayName: v.optional(v.pipe(v.string(), v.description('Display name for the schema.'))),
        etag: v.optional(v.pipe(v.string(), v.description('The ETag of the resource.'))),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'admin#directory#schema'),
            v.description('Kind of resource this is.'),
          ),
        ),
        schemaId: v.optional(
          v.pipe(v.string(), v.description('The unique identifier of the schema (Read-only)')),
        ),
        schemaName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The schema's name. Each `schema_name` must be unique within a customer. Reusing a name results in a `409: Entity already exists` error.",
            ),
          ),
        ),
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
      v.object({
        customer: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parentDomainName: v.optional(v.string()),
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
      v.object({
        customer: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        creationTime: v.optional(
          v.pipe(v.string(), v.description('The creation time of the domain alias. (Read-only).')),
        ),
        domainAliasName: v.optional(v.pipe(v.string(), v.description('The domain alias name.'))),
        etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'admin#directory#domainAlias'),
            v.description('Kind of resource this is.'),
          ),
        ),
        parentDomainName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The parent domain name that the domain alias is associated with. This can either be a primary or secondary domain name within a customer.',
            ),
          ),
        ),
        verified: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates the verification state of a domain alias. (Read-only)'),
          ),
        ),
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
      v.object({
        customer: v.string(),
        domainAliasName: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        customer: v.string(),
        domainAliasName: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        customer: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        customer: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        creationTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Creation time of the domain. Expressed in [Unix time](https://en.wikipedia.org/wiki/Epoch_time) format. (Read-only).',
            ),
          ),
        ),
        domainAliases: v.optional(
          v.pipe(
            v.array(DomainAliasSchema),
            v.description('A list of domain alias objects. (Read-only)'),
          ),
        ),
        domainName: v.optional(
          v.pipe(v.string(), v.description('The domain name of the customer.')),
        ),
        etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
        isPrimary: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates if the domain is a primary domain (Read-only).'),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'admin#directory#domain'),
            v.description('Kind of resource this is.'),
          ),
        ),
        verified: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates the verification state of a domain. (Read-only).'),
          ),
        ),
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
      v.object({
        customer: v.string(),
        domainName: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        customer: v.string(),
        domainName: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        customer: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(500),
          ),
        ),
        pageToken: v.optional(v.string()),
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
      v.object({
        customer: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        coordinatesSource: v.optional(
          v.picklist(['CLIENT_SPECIFIED', 'RESOLVED_FROM_ADDRESS', 'SOURCE_UNSPECIFIED']),
        ),
        address: v.optional(BuildingAddressSchema),
        buildingId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique identifier for the building. The maximum length is 100 characters.',
            ),
          ),
        ),
        buildingName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The building name as seen by users in Calendar. Must be unique for the customer. For example, "NYC-CHEL". The maximum length is 100 characters.',
            ),
          ),
        ),
        coordinates: v.optional(BuildingCoordinatesSchema),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('A brief description of the building. For example, "Chelsea Market".'),
          ),
        ),
        etags: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
        floorNames: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The display names for all floors in this building. The floors are expected to be sorted in ascending order, from lowest floor to highest floor. For example, ["B2", "B1", "L", "1", "2", "2M", "3", "PH"] Must contain at least one entry.',
            ),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'admin#directory#resources#buildings#Building'),
            v.description('Kind of resource this is.'),
          ),
        ),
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
      v.object({
        customer: v.string(),
        buildingId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        customer: v.string(),
        buildingId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        coordinatesSource: v.optional(
          v.picklist(['CLIENT_SPECIFIED', 'RESOLVED_FROM_ADDRESS', 'SOURCE_UNSPECIFIED']),
        ),
        address: v.optional(BuildingAddressSchema),
        buildingName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The building name as seen by users in Calendar. Must be unique for the customer. For example, "NYC-CHEL". The maximum length is 100 characters.',
            ),
          ),
        ),
        coordinates: v.optional(BuildingCoordinatesSchema),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('A brief description of the building. For example, "Chelsea Market".'),
          ),
        ),
        etags: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
        floorNames: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The display names for all floors in this building. The floors are expected to be sorted in ascending order, from lowest floor to highest floor. For example, ["B2", "B1", "L", "1", "2", "2M", "3", "PH"] Must contain at least one entry.',
            ),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'admin#directory#resources#buildings#Building'),
            v.description('Kind of resource this is.'),
          ),
        ),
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
      v.object({
        customer: v.string(),
        buildingId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        customer: v.string(),
        buildingId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        coordinatesSource: v.optional(
          v.picklist(['CLIENT_SPECIFIED', 'RESOLVED_FROM_ADDRESS', 'SOURCE_UNSPECIFIED']),
        ),
        address: v.optional(BuildingAddressSchema),
        buildingName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The building name as seen by users in Calendar. Must be unique for the customer. For example, "NYC-CHEL". The maximum length is 100 characters.',
            ),
          ),
        ),
        coordinates: v.optional(BuildingCoordinatesSchema),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('A brief description of the building. For example, "Chelsea Market".'),
          ),
        ),
        etags: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
        floorNames: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The display names for all floors in this building. The floors are expected to be sorted in ascending order, from lowest floor to highest floor. For example, ["B2", "B1", "L", "1", "2", "2M", "3", "PH"] Must contain at least one entry.',
            ),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'admin#directory#resources#buildings#Building'),
            v.description('Kind of resource this is.'),
          ),
        ),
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
      v.object({
        customer: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(500),
          ),
        ),
        orderBy: v.optional(v.string()),
        pageToken: v.optional(v.string()),
        query: v.optional(v.string()),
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
      v.object({
        customer: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        buildingId: v.optional(
          v.pipe(v.string(), v.description('Unique ID for the building a resource is located in.')),
        ),
        capacity: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Capacity of a resource, number of seats in a room.'),
          ),
        ),
        etags: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
        featureInstances: v.optional(
          v.pipe(v.any(), v.description('Instances of features for the calendar resource.')),
        ),
        floorName: v.optional(
          v.pipe(v.string(), v.description('Name of the floor a resource is located on.')),
        ),
        floorSection: v.optional(
          v.pipe(
            v.string(),
            v.description('Name of the section within a floor a resource is located in.'),
          ),
        ),
        generatedResourceName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The read-only auto-generated name of the calendar resource which includes metadata about the resource such as building name, floor, capacity, etc. For example, "NYC-2-Training Room 1A (16)".',
            ),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'admin#directory#resources#calendars#CalendarResource'),
            v.description(
              'The type of the resource. For calendar resources, the value is `admin#directory#resources#calendars#CalendarResource`.',
            ),
          ),
        ),
        resourceCategory: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The category of the calendar resource. Either CONFERENCE_ROOM or OTHER. Legacy data is set to CATEGORY_UNKNOWN.',
            ),
          ),
        ),
        resourceDescription: v.optional(
          v.pipe(v.string(), v.description('Description of the resource, visible only to admins.')),
        ),
        resourceEmail: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The read-only email for the calendar resource. Generated as part of creating a new calendar resource.',
            ),
          ),
        ),
        resourceId: v.optional(
          v.pipe(v.string(), v.description('The unique ID for the calendar resource.')),
        ),
        resourceName: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the calendar resource. For example, "Training Room 1A".'),
          ),
        ),
        resourceType: v.optional(
          v.pipe(
            v.string(),
            v.description('The type of the calendar resource, intended for non-room resources.'),
          ),
        ),
        userVisibleDescription: v.optional(
          v.pipe(
            v.string(),
            v.description('Description of the resource, visible to users and admins.'),
          ),
        ),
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
      v.object({
        customer: v.string(),
        calendarResourceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        customer: v.string(),
        calendarResourceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        buildingId: v.optional(
          v.pipe(v.string(), v.description('Unique ID for the building a resource is located in.')),
        ),
        capacity: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Capacity of a resource, number of seats in a room.'),
          ),
        ),
        etags: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
        featureInstances: v.optional(
          v.pipe(v.any(), v.description('Instances of features for the calendar resource.')),
        ),
        floorName: v.optional(
          v.pipe(v.string(), v.description('Name of the floor a resource is located on.')),
        ),
        floorSection: v.optional(
          v.pipe(
            v.string(),
            v.description('Name of the section within a floor a resource is located in.'),
          ),
        ),
        generatedResourceName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The read-only auto-generated name of the calendar resource which includes metadata about the resource such as building name, floor, capacity, etc. For example, "NYC-2-Training Room 1A (16)".',
            ),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'admin#directory#resources#calendars#CalendarResource'),
            v.description(
              'The type of the resource. For calendar resources, the value is `admin#directory#resources#calendars#CalendarResource`.',
            ),
          ),
        ),
        resourceCategory: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The category of the calendar resource. Either CONFERENCE_ROOM or OTHER. Legacy data is set to CATEGORY_UNKNOWN.',
            ),
          ),
        ),
        resourceDescription: v.optional(
          v.pipe(v.string(), v.description('Description of the resource, visible only to admins.')),
        ),
        resourceEmail: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The read-only email for the calendar resource. Generated as part of creating a new calendar resource.',
            ),
          ),
        ),
        resourceId: v.optional(
          v.pipe(v.string(), v.description('The unique ID for the calendar resource.')),
        ),
        resourceName: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the calendar resource. For example, "Training Room 1A".'),
          ),
        ),
        resourceType: v.optional(
          v.pipe(
            v.string(),
            v.description('The type of the calendar resource, intended for non-room resources.'),
          ),
        ),
        userVisibleDescription: v.optional(
          v.pipe(
            v.string(),
            v.description('Description of the resource, visible to users and admins.'),
          ),
        ),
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
      v.object({
        customer: v.string(),
        calendarResourceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        customer: v.string(),
        calendarResourceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        buildingId: v.optional(
          v.pipe(v.string(), v.description('Unique ID for the building a resource is located in.')),
        ),
        capacity: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Capacity of a resource, number of seats in a room.'),
          ),
        ),
        etags: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
        featureInstances: v.optional(
          v.pipe(v.any(), v.description('Instances of features for the calendar resource.')),
        ),
        floorName: v.optional(
          v.pipe(v.string(), v.description('Name of the floor a resource is located on.')),
        ),
        floorSection: v.optional(
          v.pipe(
            v.string(),
            v.description('Name of the section within a floor a resource is located in.'),
          ),
        ),
        generatedResourceName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The read-only auto-generated name of the calendar resource which includes metadata about the resource such as building name, floor, capacity, etc. For example, "NYC-2-Training Room 1A (16)".',
            ),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'admin#directory#resources#calendars#CalendarResource'),
            v.description(
              'The type of the resource. For calendar resources, the value is `admin#directory#resources#calendars#CalendarResource`.',
            ),
          ),
        ),
        resourceCategory: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The category of the calendar resource. Either CONFERENCE_ROOM or OTHER. Legacy data is set to CATEGORY_UNKNOWN.',
            ),
          ),
        ),
        resourceDescription: v.optional(
          v.pipe(v.string(), v.description('Description of the resource, visible only to admins.')),
        ),
        resourceEmail: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The read-only email for the calendar resource. Generated as part of creating a new calendar resource.',
            ),
          ),
        ),
        resourceId: v.optional(
          v.pipe(v.string(), v.description('The unique ID for the calendar resource.')),
        ),
        resourceName: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the calendar resource. For example, "Training Room 1A".'),
          ),
        ),
        resourceType: v.optional(
          v.pipe(
            v.string(),
            v.description('The type of the calendar resource, intended for non-room resources.'),
          ),
        ),
        userVisibleDescription: v.optional(
          v.pipe(
            v.string(),
            v.description('Description of the resource, visible to users and admins.'),
          ),
        ),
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
      v.object({
        customer: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(500),
          ),
        ),
        pageToken: v.optional(v.string()),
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
      v.object({
        customer: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        etags: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'admin#directory#resources#features#Feature'),
            v.description('Kind of resource this is.'),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('The name of the feature.'))),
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
      v.object({
        customer: v.string(),
        featureKey: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        customer: v.string(),
        featureKey: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        etags: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'admin#directory#resources#features#Feature'),
            v.description('Kind of resource this is.'),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('The name of the feature.'))),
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
      v.object({
        customer: v.string(),
        featureKey: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        customer: v.string(),
        featureKey: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        etags: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'admin#directory#resources#features#Feature'),
            v.description('Kind of resource this is.'),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('The name of the feature.'))),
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
      v.object({
        customer: v.string(),
        oldName: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        newName: v.optional(v.pipe(v.string(), v.description('New name of the feature.'))),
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
      v.object({
        customer: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        includeIndirectRoleAssignments: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(200),
          ),
        ),
        pageToken: v.optional(v.string()),
        roleId: v.optional(v.string()),
        userKey: v.optional(v.string()),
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
      v.object({
        customer: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        assignedTo: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The unique ID of the entity this role is assigned to—either the `user_id` of a user, the `group_id` of a group, or the `uniqueId` of a service account as defined in [Identity and Access Management (IAM)](https://cloud.google.com/iam/docs/reference/rest/v1/projects.serviceAccounts).',
            ),
          ),
        ),
        assigneeType: v.optional(
          v.pipe(
            v.picklist(['user', 'group']),
            v.description('Output only. The type of the assignee (`USER` or `GROUP`).'),
            v.metadata({ readOnly: true }),
          ),
        ),
        etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'admin#directory#roleAssignment'),
            v.description(
              'The type of the API resource. This is always `admin#directory#roleAssignment`.',
            ),
          ),
        ),
        orgUnitId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'If the role is restricted to an organization unit, this contains the ID for the organization unit the exercise of this role is restricted to.',
            ),
          ),
        ),
        roleAssignmentId: v.optional(
          v.pipe(v.string(), v.description('ID of this roleAssignment.')),
        ),
        roleId: v.optional(
          v.pipe(v.string(), v.description('The ID of the role that is assigned.')),
        ),
        scopeType: v.optional(
          v.pipe(v.string(), v.description('The scope in which this role is assigned.')),
        ),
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
      v.object({
        customer: v.string(),
        roleAssignmentId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        customer: v.string(),
        roleAssignmentId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        customer: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        pageToken: v.optional(v.string()),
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
      v.object({
        customer: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
        isSuperAdminRole: v.optional(
          v.pipe(v.boolean(), v.description('Returns `true` if the role is a super admin role.')),
        ),
        isSystemRole: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Returns `true` if this is a pre-defined system role.'),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'admin#directory#role'),
            v.description('The type of the API resource. This is always `admin#directory#role`.'),
          ),
        ),
        roleDescription: v.optional(
          v.pipe(v.string(), v.description('A short description of the role.')),
        ),
        roleId: v.optional(v.pipe(v.string(), v.description('ID of the role.'))),
        roleName: v.optional(v.pipe(v.string(), v.description('Name of the role.'))),
        rolePrivileges: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  privilegeName: v.pipe(v.string(), v.description('The name of the privilege.')),
                  serviceId: v.pipe(
                    v.string(),
                    v.description(
                      'The obfuscated ID of the service this privilege is for. This value is returned with [`Privileges.list()`](/admin-sdk/directory/v1/reference/privileges/list).',
                    ),
                  ),
                }),
              ),
            ),
            v.description('The set of privileges that are granted to this role.'),
          ),
        ),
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
      v.object({
        customer: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        customer: v.string(),
        roleId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        customer: v.string(),
        roleId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
        isSuperAdminRole: v.optional(
          v.pipe(v.boolean(), v.description('Returns `true` if the role is a super admin role.')),
        ),
        isSystemRole: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Returns `true` if this is a pre-defined system role.'),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'admin#directory#role'),
            v.description('The type of the API resource. This is always `admin#directory#role`.'),
          ),
        ),
        roleDescription: v.optional(
          v.pipe(v.string(), v.description('A short description of the role.')),
        ),
        roleName: v.optional(v.pipe(v.string(), v.description('Name of the role.'))),
        rolePrivileges: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  privilegeName: v.pipe(v.string(), v.description('The name of the privilege.')),
                  serviceId: v.pipe(
                    v.string(),
                    v.description(
                      'The obfuscated ID of the service this privilege is for. This value is returned with [`Privileges.list()`](/admin-sdk/directory/v1/reference/privileges/list).',
                    ),
                  ),
                }),
              ),
            ),
            v.description('The set of privileges that are granted to this role.'),
          ),
        ),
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
      v.object({
        customer: v.string(),
        roleId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        customer: v.string(),
        roleId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
        isSuperAdminRole: v.optional(
          v.pipe(v.boolean(), v.description('Returns `true` if the role is a super admin role.')),
        ),
        isSystemRole: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Returns `true` if this is a pre-defined system role.'),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'admin#directory#role'),
            v.description('The type of the API resource. This is always `admin#directory#role`.'),
          ),
        ),
        roleDescription: v.optional(
          v.pipe(v.string(), v.description('A short description of the role.')),
        ),
        roleName: v.optional(v.pipe(v.string(), v.description('Name of the role.'))),
        rolePrivileges: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  privilegeName: v.pipe(v.string(), v.description('The name of the privilege.')),
                  serviceId: v.pipe(
                    v.string(),
                    v.description(
                      'The obfuscated ID of the service this privilege is for. This value is returned with [`Privileges.list()`](/admin-sdk/directory/v1/reference/privileges/list).',
                    ),
                  ),
                }),
              ),
            ),
            v.description('The set of privileges that are granted to this role.'),
          ),
        ),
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
      v.object({
        customerKey: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        customerKey: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        alternateEmail: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The customer's secondary contact email address. This email address cannot be on the same domain as the `customerDomain`",
            ),
          ),
        ),
        customerCreationTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description("The customer's creation time (Readonly)"),
          ),
        ),
        customerDomain: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The customer's primary domain name string. Do not include the `www` prefix when creating a new customer.",
            ),
          ),
        ),
        etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description("The unique ID for the customer's Google Workspace account. (Readonly)"),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'admin#directory#customer'),
            v.description(
              'Identifies the resource as a customer. Value: `admin#directory#customer`',
            ),
          ),
        ),
        language: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The customer's ISO 639-2 language code. See the [Language Codes](/admin-sdk/directory/v1/languages) page for the list of supported codes. Valid language codes outside the supported set will be accepted by the API but may lead to unexpected behavior. The default value is `en`.",
            ),
          ),
        ),
        phoneNumber: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The customer's contact phone number in [E.164](https://en.wikipedia.org/wiki/E.164) format.",
            ),
          ),
        ),
        postalAddress: v.optional(CustomerPostalAddressSchema),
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
      v.object({
        customerKey: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        alternateEmail: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The customer's secondary contact email address. This email address cannot be on the same domain as the `customerDomain`",
            ),
          ),
        ),
        customerCreationTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description("The customer's creation time (Readonly)"),
          ),
        ),
        customerDomain: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The customer's primary domain name string. Do not include the `www` prefix when creating a new customer.",
            ),
          ),
        ),
        etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description("The unique ID for the customer's Google Workspace account. (Readonly)"),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'admin#directory#customer'),
            v.description(
              'Identifies the resource as a customer. Value: `admin#directory#customer`',
            ),
          ),
        ),
        language: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The customer's ISO 639-2 language code. See the [Language Codes](/admin-sdk/directory/v1/languages) page for the list of supported codes. Valid language codes outside the supported set will be accepted by the API but may lead to unexpected behavior. The default value is `en`.",
            ),
          ),
        ),
        phoneNumber: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The customer's contact phone number in [E.164](https://en.wikipedia.org/wiki/E.164) format.",
            ),
          ),
        ),
        postalAddress: v.optional(CustomerPostalAddressSchema),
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customer: v.optional(v.string()),
        domain: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
        orderBy: v.optional(v.literal('email')),
        pageToken: v.optional(v.string()),
        query: v.optional(v.string()),
        sortOrder: v.optional(v.picklist(['ASCENDING', 'DESCENDING'])),
        userKey: v.optional(v.string()),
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        adminCreated: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Read-only. Value is `true` if this group was created by an administrator rather than a user.',
            ),
          ),
        ),
        aliases: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "Read-only. The list of a group's alias email addresses. To add, update, or remove a group's aliases, use the `groups.aliases` methods. If edited in a group's POST or PUT request, the edit is ignored.",
            ),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An extended description to help users determine the purpose of a group. For example, you can include information about who should join the group, the types of messages to send to the group, links to FAQs about the group, or related groups. Maximum length is `4,096` characters.',
            ),
          ),
        ),
        directMembersCount: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The number of users that are direct members of the group. If a group is a member (child) of this group (the parent), members of the child group are not counted in the `directMembersCount` property of the parent group.',
            ),
          ),
        ),
        email: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The group's email address. If your account has multiple domains, select the appropriate domain for the email address. The `email` must be unique. This property is required when creating a group. Group email addresses are subject to the same character usage rules as usernames, see the [help center](https://support.google.com/a/answer/9193374) for details.",
            ),
          ),
        ),
        etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Read-only. The unique ID of a group. A group `id` can be used as a group request URI's `groupKey`.",
            ),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'admin#directory#group'),
            v.description(
              'The type of the API resource. For Groups resources, the value is `admin#directory#group`.',
            ),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description("The group's display name."))),
        nonEditableAliases: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "Read-only. The list of the group's non-editable alias email addresses that are outside of the account's primary domain or subdomains. These are functioning email addresses used by the group. This is a read-only property returned in the API's response for a group. If edited in a group's POST or PUT request, the edit is ignored.",
            ),
          ),
        ),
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
      v.object({
        groupKey: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        groupKey: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        adminCreated: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Read-only. Value is `true` if this group was created by an administrator rather than a user.',
            ),
          ),
        ),
        aliases: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "Read-only. The list of a group's alias email addresses. To add, update, or remove a group's aliases, use the `groups.aliases` methods. If edited in a group's POST or PUT request, the edit is ignored.",
            ),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An extended description to help users determine the purpose of a group. For example, you can include information about who should join the group, the types of messages to send to the group, links to FAQs about the group, or related groups. Maximum length is `4,096` characters.',
            ),
          ),
        ),
        directMembersCount: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The number of users that are direct members of the group. If a group is a member (child) of this group (the parent), members of the child group are not counted in the `directMembersCount` property of the parent group.',
            ),
          ),
        ),
        email: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The group's email address. If your account has multiple domains, select the appropriate domain for the email address. The `email` must be unique. This property is required when creating a group. Group email addresses are subject to the same character usage rules as usernames, see the [help center](https://support.google.com/a/answer/9193374) for details.",
            ),
          ),
        ),
        etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Read-only. The unique ID of a group. A group `id` can be used as a group request URI's `groupKey`.",
            ),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'admin#directory#group'),
            v.description(
              'The type of the API resource. For Groups resources, the value is `admin#directory#group`.',
            ),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description("The group's display name."))),
        nonEditableAliases: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "Read-only. The list of the group's non-editable alias email addresses that are outside of the account's primary domain or subdomains. These are functioning email addresses used by the group. This is a read-only property returned in the API's response for a group. If edited in a group's POST or PUT request, the edit is ignored.",
            ),
          ),
        ),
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
      v.object({
        groupKey: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        groupKey: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        adminCreated: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Read-only. Value is `true` if this group was created by an administrator rather than a user.',
            ),
          ),
        ),
        aliases: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "Read-only. The list of a group's alias email addresses. To add, update, or remove a group's aliases, use the `groups.aliases` methods. If edited in a group's POST or PUT request, the edit is ignored.",
            ),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An extended description to help users determine the purpose of a group. For example, you can include information about who should join the group, the types of messages to send to the group, links to FAQs about the group, or related groups. Maximum length is `4,096` characters.',
            ),
          ),
        ),
        directMembersCount: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The number of users that are direct members of the group. If a group is a member (child) of this group (the parent), members of the child group are not counted in the `directMembersCount` property of the parent group.',
            ),
          ),
        ),
        email: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The group's email address. If your account has multiple domains, select the appropriate domain for the email address. The `email` must be unique. This property is required when creating a group. Group email addresses are subject to the same character usage rules as usernames, see the [help center](https://support.google.com/a/answer/9193374) for details.",
            ),
          ),
        ),
        etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Read-only. The unique ID of a group. A group `id` can be used as a group request URI's `groupKey`.",
            ),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'admin#directory#group'),
            v.description(
              'The type of the API resource. For Groups resources, the value is `admin#directory#group`.',
            ),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description("The group's display name."))),
        nonEditableAliases: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "Read-only. The list of the group's non-editable alias email addresses that are outside of the account's primary domain or subdomains. These are functioning email addresses used by the group. This is a read-only property returned in the API's response for a group. If edited in a group's POST or PUT request, the edit is ignored.",
            ),
          ),
        ),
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
      v.object({
        groupKey: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        groupKey: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        alias: v.optional(v.string()),
        etag: v.optional(v.string()),
        id: v.optional(v.string()),
        kind: v.optional(v.optional(v.string(), 'admin#directory#alias')),
        primaryEmail: v.optional(v.string()),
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
      v.object({
        groupKey: v.string(),
        alias: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        groupKey: v.string(),
        memberKey: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        groupKey: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        includeDerivedMembership: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
        pageToken: v.optional(v.string()),
        roles: v.optional(v.string()),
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
      v.object({
        groupKey: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        delivery_settings: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Defines mail delivery preferences of member. This field is only supported by `insert`, `update`, and `get` methods.',
            ),
          ),
        ),
        email: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The member's email address. A member can be a user or another group. This property is required when adding a member to a group. The `email` must be unique and cannot be an alias of another group. If the email address is changed, the API automatically reflects the email address changes.",
            ),
          ),
        ),
        etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The unique ID of the group member. A member `id` can be used as a member request URI's `memberKey`.",
            ),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'admin#directory#member'),
            v.description(
              'The type of the API resource. For Members resources, the value is `admin#directory#member`.',
            ),
          ),
        ),
        role: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The member's role in a group. The API returns an error for cycles in group memberships. For example, if `group1` is a member of `group2`, `group2` cannot be a member of `group1`. For more information about a member's role, see the [administration help center](https://support.google.com/a/answer/167094).",
            ),
          ),
        ),
        status: v.optional(v.pipe(v.string(), v.description('Status of member (Immutable)'))),
        type: v.optional(v.pipe(v.string(), v.description('The type of group member.'))),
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
      v.object({
        groupKey: v.string(),
        memberKey: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        groupKey: v.string(),
        memberKey: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        delivery_settings: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Defines mail delivery preferences of member. This field is only supported by `insert`, `update`, and `get` methods.',
            ),
          ),
        ),
        email: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The member's email address. A member can be a user or another group. This property is required when adding a member to a group. The `email` must be unique and cannot be an alias of another group. If the email address is changed, the API automatically reflects the email address changes.",
            ),
          ),
        ),
        etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The unique ID of the group member. A member `id` can be used as a member request URI's `memberKey`.",
            ),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'admin#directory#member'),
            v.description(
              'The type of the API resource. For Members resources, the value is `admin#directory#member`.',
            ),
          ),
        ),
        role: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The member's role in a group. The API returns an error for cycles in group memberships. For example, if `group1` is a member of `group2`, `group2` cannot be a member of `group1`. For more information about a member's role, see the [administration help center](https://support.google.com/a/answer/167094).",
            ),
          ),
        ),
        status: v.optional(v.pipe(v.string(), v.description('Status of member (Immutable)'))),
        type: v.optional(v.pipe(v.string(), v.description('The type of group member.'))),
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
      v.object({
        groupKey: v.string(),
        memberKey: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        groupKey: v.string(),
        memberKey: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        delivery_settings: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Defines mail delivery preferences of member. This field is only supported by `insert`, `update`, and `get` methods.',
            ),
          ),
        ),
        email: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The member's email address. A member can be a user or another group. This property is required when adding a member to a group. The `email` must be unique and cannot be an alias of another group. If the email address is changed, the API automatically reflects the email address changes.",
            ),
          ),
        ),
        etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The unique ID of the group member. A member `id` can be used as a member request URI's `memberKey`.",
            ),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'admin#directory#member'),
            v.description(
              'The type of the API resource. For Members resources, the value is `admin#directory#member`.',
            ),
          ),
        ),
        role: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The member's role in a group. The API returns an error for cycles in group memberships. For example, if `group1` is a member of `group2`, `group2` cannot be a member of `group1`. For more information about a member's role, see the [administration help center](https://support.google.com/a/answer/167094).",
            ),
          ),
        ),
        status: v.optional(v.pipe(v.string(), v.description('Status of member (Immutable)'))),
        type: v.optional(v.pipe(v.string(), v.description('The type of group member.'))),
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customFieldMask: v.optional(v.string()),
        customer: v.optional(v.string()),
        domain: v.optional(v.string()),
        event: v.optional(v.picklist(['add', 'delete', 'makeAdmin', 'undelete', 'update'])),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(500),
          ),
        ),
        orderBy: v.optional(v.picklist(['email', 'familyName', 'givenName'])),
        pageToken: v.optional(v.string()),
        projection: v.optional(v.picklist(['basic', 'custom', 'full'])),
        query: v.optional(v.string()),
        showDeleted: v.optional(v.string()),
        sortOrder: v.optional(v.picklist(['ASCENDING', 'DESCENDING'])),
        viewType: v.optional(v.picklist(['admin_view', 'domain_public'])),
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resolveConflictAccount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        addresses: v.optional(
          v.pipe(
            v.any(),
            v.description(
              "The list of the user's addresses. The maximum allowed data size for this field is 10KB.",
            ),
          ),
        ),
        agreedToTerms: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Output only. This property is `true` if the user has completed an initial login and accepted the Terms of Service agreement.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        aliases: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description("Output only. The list of the user's alias email addresses."),
            v.metadata({ readOnly: true }),
          ),
        ),
        archived: v.optional(v.pipe(v.boolean(), v.description('Indicates if user is archived.'))),
        changePasswordAtNextLogin: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Indicates if the user is forced to change their password at next login. This setting doesn't apply when [the user signs in via a third-party identity provider](https://support.google.com/a/answer/60224).",
            ),
          ),
        ),
        creationTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description("User's G Suite account creation time. (Read-only)"),
            v.metadata({ readOnly: true }),
          ),
        ),
        customSchemas: v.optional(
          v.pipe(
            v.record(v.string(), UserCustomPropertiesSchema),
            v.description(
              "Custom fields of the user. The key is a `schema_name` and its values are `'field_name': 'field_value'`.",
            ),
          ),
        ),
        customerId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Output only. The customer ID to [retrieve all account users](/admin-sdk/directory/v1/guides/manage-users.html#get_all_users). You can use the alias `my_customer` to represent your account's `customerId`. As a reseller administrator, you can use the resold customer account's `customerId`. To get a `customerId`, use the account's primary domain in the `domain` parameter of a [users.list](/admin-sdk/directory/v1/reference/users/list) request.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        deletionTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        emails: v.optional(
          v.pipe(
            v.any(),
            v.description(
              "The list of the user's email addresses. The maximum allowed data size for this field is 10KB. This excludes `publicKeyEncryptionCertificates`.",
            ),
          ),
        ),
        etag: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. ETag of the resource.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        externalIds: v.optional(
          v.pipe(
            v.any(),
            v.description(
              'The list of external IDs for the user, such as an employee or network ID. The maximum allowed data size for this field is 2KB.',
            ),
          ),
        ),
        gender: v.optional(
          v.pipe(
            v.any(),
            v.description(
              "The user's gender. The maximum allowed data size for this field is 1KB.",
            ),
          ),
        ),
        hashFunction: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Stores the hash format of the `password` property. The following `hashFunction` values are allowed: * `MD5` - Accepts simple hex-encoded values. * `SHA-1` - Accepts simple hex-encoded values. * `crypt` - Compliant with the [C crypt library](https://en.wikipedia.org/wiki/Crypt_%28C%29). Supports the DES, MD5 (hash prefix `$1$`), SHA-256 (hash prefix `$5$`), and SHA-512 (hash prefix `$6$`) hash algorithms. If rounds are specified as part of the prefix, they must be 10,000 or fewer.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The unique ID for the user. A user `id` can be used as a user request URI's `userKey`.",
            ),
          ),
        ),
        ims: v.optional(
          v.pipe(
            v.any(),
            v.description(
              "The list of the user's Instant Messenger (IM) accounts. A user account can have multiple ims properties. But, only one of these ims properties can be the primary IM contact. The maximum allowed data size for this field is 2KB.",
            ),
          ),
        ),
        includeInGlobalAddressList: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Indicates if the user's profile is visible in the Google Workspace global address list when the contact sharing feature is enabled for the domain. For more information about excluding user profiles, see the [administration help center](https://support.google.com/a/answer/1285988).",
            ),
          ),
        ),
        ipWhitelisted: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "If `true`, the user's IP address is subject to a deprecated IP address [`allowlist`](https://support.google.com/a/answer/60752) configuration.",
            ),
          ),
        ),
        isAdmin: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Output only. Indicates a user with super admininistrator privileges. The `isAdmin` property can only be edited in the [Make a user an administrator](/admin-sdk/directory/v1/guides/manage-users.html#make_admin) operation ( [makeAdmin](/admin-sdk/directory/v1/reference/users/makeAdmin.html) method). If edited in the user [insert](/admin-sdk/directory/v1/reference/users/insert.html) or [update](/admin-sdk/directory/v1/reference/users/update.html) methods, the edit is ignored by the API service.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        isDelegatedAdmin: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Output only. Indicates if the user is a delegated administrator. Delegated administrators are supported by the API but cannot create or undelete users, or make users administrators. These requests are ignored by the API service. Roles and privileges for administrators are assigned using the [Admin console](https://support.google.com/a/answer/33325).',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        isEnforcedIn2Sv: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Output only. Is 2-step verification enforced (Read-only)'),
            v.metadata({ readOnly: true }),
          ),
        ),
        isEnrolledIn2Sv: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Output only. Is enrolled in 2-step verification (Read-only)'),
            v.metadata({ readOnly: true }),
          ),
        ),
        isMailboxSetup: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Output only. Indicates if the user's Google mailbox is created. This property is only applicable if the user has been assigned a Gmail license.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        keywords: v.optional(
          v.pipe(
            v.any(),
            v.description(
              "The list of the user's keywords. The maximum allowed data size for this field is 1KB.",
            ),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'admin#directory#user'),
            v.description(
              'Output only. The type of the API resource. For Users resources, the value is `admin#directory#user`.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        languages: v.optional(
          v.pipe(
            v.any(),
            v.description(
              "The user's languages. The maximum allowed data size for this field is 1KB.",
            ),
          ),
        ),
        lastLoginTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description("User's last login time. (Read-only)"),
            v.metadata({ readOnly: true }),
          ),
        ),
        locations: v.optional(
          v.pipe(
            v.any(),
            v.description(
              "The user's locations. The maximum allowed data size for this field is 10KB.",
            ),
          ),
        ),
        name: v.optional(UserNameSchema),
        nonEditableAliases: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "Output only. The list of the user's non-editable alias email addresses. These are typically outside the account's primary domain or sub-domain.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        notes: v.optional(v.pipe(v.any(), v.description('Notes for the user.'))),
        orgUnitPath: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The full path of the parent organization associated with the user. If the parent organization is the top-level, it is represented as a forward slash (`/`).',
            ),
          ),
        ),
        organizations: v.optional(
          v.pipe(
            v.any(),
            v.description(
              'The list of organizations the user belongs to. The maximum allowed data size for this field is 10KB.',
            ),
          ),
        ),
        password: v.optional(v.pipe(v.string(), v.description("User's password"))),
        phones: v.optional(
          v.pipe(
            v.any(),
            v.description(
              "The list of the user's phone numbers. The maximum allowed data size for this field is 1KB.",
            ),
          ),
        ),
        posixAccounts: v.optional(
          v.pipe(
            v.any(),
            v.description(
              'The list of [POSIX](https://www.opengroup.org/austin/papers/posix_faq.html) account information for the user.',
            ),
          ),
        ),
        primaryEmail: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The user's primary email address. This property is required in a request to create a user account. The `primaryEmail` must be unique and cannot be an alias of another user.",
            ),
          ),
        ),
        recoveryEmail: v.optional(v.pipe(v.string(), v.description('Recovery email of the user.'))),
        recoveryPhone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Recovery phone of the user. The phone number must be in the E.164 format, starting with the plus sign (+). Example: *+16506661212*.',
            ),
          ),
        ),
        relations: v.optional(
          v.pipe(
            v.any(),
            v.description(
              "The list of the user's relationships to other users. The maximum allowed data size for this field is 2KB.",
            ),
          ),
        ),
        sshPublicKeys: v.optional(v.pipe(v.any(), v.description('A list of SSH public keys.'))),
        suspended: v.optional(
          v.pipe(v.boolean(), v.description('Indicates if user is suspended.')),
        ),
        suspensionReason: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Has the reason a user account is suspended either by the administrator or by Google at the time of suspension. The property is returned only if the `suspended` property is `true`.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        thumbnailPhotoEtag: v.optional(
          v.pipe(
            v.string(),
            v.description("Output only. ETag of the user's photo (Read-only)"),
            v.metadata({ readOnly: true }),
          ),
        ),
        thumbnailPhotoUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Output only. The URL of the user's profile photo. The URL might be temporary or private.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        websites: v.optional(
          v.pipe(
            v.any(),
            v.description(
              "The user's websites. The maximum allowed data size for this field is 2KB.",
            ),
          ),
        ),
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customFieldMask: v.optional(v.string()),
        customer: v.optional(v.string()),
        domain: v.optional(v.string()),
        event: v.optional(v.picklist(['add', 'delete', 'makeAdmin', 'undelete', 'update'])),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(500),
          ),
        ),
        orderBy: v.optional(v.picklist(['email', 'familyName', 'givenName'])),
        pageToken: v.optional(v.string()),
        projection: v.optional(v.picklist(['basic', 'custom', 'full'])),
        query: v.optional(v.string()),
        showDeleted: v.optional(v.string()),
        sortOrder: v.optional(v.picklist(['ASCENDING', 'DESCENDING'])),
        viewType: v.optional(v.picklist(['admin_view', 'domain_public'])),
        address: v.optional(
          v.pipe(
            v.string(),
            v.description('The address where notifications are delivered for this channel.'),
          ),
        ),
        expiration: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Date and time of notification channel expiration, expressed as a Unix timestamp, in milliseconds. Optional.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('A UUID or similar unique string that identifies this channel.'),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'api#channel'),
            v.description(
              'Identifies this as a notification channel used to watch for changes to a resource, which is `api#channel`.',
            ),
          ),
        ),
        params: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Additional parameters controlling delivery channel behavior. Optional. For example, `params.ttl` specifies the time-to-live in seconds for the notification channel, where the default is 2 hours and the maximum TTL is 2 days.',
            ),
          ),
        ),
        payload: v.optional(
          v.pipe(
            v.boolean(),
            v.description('A Boolean value to indicate whether payload is wanted. Optional.'),
          ),
        ),
        resourceId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An opaque ID that identifies the resource being watched on this channel. Stable across different API versions.',
            ),
          ),
        ),
        resourceUri: v.optional(
          v.pipe(
            v.string(),
            v.description('A version-specific identifier for the watched resource.'),
          ),
        ),
        token: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An arbitrary string delivered to the target address with each notification delivered over this channel. Optional.',
            ),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description('The type of delivery mechanism used for this channel.'),
          ),
        ),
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
      v.object({
        userKey: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customFieldMask: v.optional(v.string()),
        projection: v.optional(v.picklist(['basic', 'custom', 'full'])),
        viewType: v.optional(v.picklist(['admin_view', 'domain_public'])),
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
      v.object({
        userKey: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        addresses: v.optional(
          v.pipe(
            v.any(),
            v.description(
              "The list of the user's addresses. The maximum allowed data size for this field is 10KB.",
            ),
          ),
        ),
        agreedToTerms: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Output only. This property is `true` if the user has completed an initial login and accepted the Terms of Service agreement.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        aliases: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description("Output only. The list of the user's alias email addresses."),
            v.metadata({ readOnly: true }),
          ),
        ),
        archived: v.optional(v.pipe(v.boolean(), v.description('Indicates if user is archived.'))),
        changePasswordAtNextLogin: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Indicates if the user is forced to change their password at next login. This setting doesn't apply when [the user signs in via a third-party identity provider](https://support.google.com/a/answer/60224).",
            ),
          ),
        ),
        creationTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description("User's G Suite account creation time. (Read-only)"),
            v.metadata({ readOnly: true }),
          ),
        ),
        customSchemas: v.optional(
          v.pipe(
            v.record(v.string(), UserCustomPropertiesSchema),
            v.description(
              "Custom fields of the user. The key is a `schema_name` and its values are `'field_name': 'field_value'`.",
            ),
          ),
        ),
        customerId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Output only. The customer ID to [retrieve all account users](/admin-sdk/directory/v1/guides/manage-users.html#get_all_users). You can use the alias `my_customer` to represent your account's `customerId`. As a reseller administrator, you can use the resold customer account's `customerId`. To get a `customerId`, use the account's primary domain in the `domain` parameter of a [users.list](/admin-sdk/directory/v1/reference/users/list) request.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        deletionTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        emails: v.optional(
          v.pipe(
            v.any(),
            v.description(
              "The list of the user's email addresses. The maximum allowed data size for this field is 10KB. This excludes `publicKeyEncryptionCertificates`.",
            ),
          ),
        ),
        etag: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. ETag of the resource.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        externalIds: v.optional(
          v.pipe(
            v.any(),
            v.description(
              'The list of external IDs for the user, such as an employee or network ID. The maximum allowed data size for this field is 2KB.',
            ),
          ),
        ),
        gender: v.optional(
          v.pipe(
            v.any(),
            v.description(
              "The user's gender. The maximum allowed data size for this field is 1KB.",
            ),
          ),
        ),
        hashFunction: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Stores the hash format of the `password` property. The following `hashFunction` values are allowed: * `MD5` - Accepts simple hex-encoded values. * `SHA-1` - Accepts simple hex-encoded values. * `crypt` - Compliant with the [C crypt library](https://en.wikipedia.org/wiki/Crypt_%28C%29). Supports the DES, MD5 (hash prefix `$1$`), SHA-256 (hash prefix `$5$`), and SHA-512 (hash prefix `$6$`) hash algorithms. If rounds are specified as part of the prefix, they must be 10,000 or fewer.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The unique ID for the user. A user `id` can be used as a user request URI's `userKey`.",
            ),
          ),
        ),
        ims: v.optional(
          v.pipe(
            v.any(),
            v.description(
              "The list of the user's Instant Messenger (IM) accounts. A user account can have multiple ims properties. But, only one of these ims properties can be the primary IM contact. The maximum allowed data size for this field is 2KB.",
            ),
          ),
        ),
        includeInGlobalAddressList: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Indicates if the user's profile is visible in the Google Workspace global address list when the contact sharing feature is enabled for the domain. For more information about excluding user profiles, see the [administration help center](https://support.google.com/a/answer/1285988).",
            ),
          ),
        ),
        ipWhitelisted: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "If `true`, the user's IP address is subject to a deprecated IP address [`allowlist`](https://support.google.com/a/answer/60752) configuration.",
            ),
          ),
        ),
        isAdmin: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Output only. Indicates a user with super admininistrator privileges. The `isAdmin` property can only be edited in the [Make a user an administrator](/admin-sdk/directory/v1/guides/manage-users.html#make_admin) operation ( [makeAdmin](/admin-sdk/directory/v1/reference/users/makeAdmin.html) method). If edited in the user [insert](/admin-sdk/directory/v1/reference/users/insert.html) or [update](/admin-sdk/directory/v1/reference/users/update.html) methods, the edit is ignored by the API service.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        isDelegatedAdmin: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Output only. Indicates if the user is a delegated administrator. Delegated administrators are supported by the API but cannot create or undelete users, or make users administrators. These requests are ignored by the API service. Roles and privileges for administrators are assigned using the [Admin console](https://support.google.com/a/answer/33325).',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        isEnforcedIn2Sv: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Output only. Is 2-step verification enforced (Read-only)'),
            v.metadata({ readOnly: true }),
          ),
        ),
        isEnrolledIn2Sv: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Output only. Is enrolled in 2-step verification (Read-only)'),
            v.metadata({ readOnly: true }),
          ),
        ),
        isMailboxSetup: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Output only. Indicates if the user's Google mailbox is created. This property is only applicable if the user has been assigned a Gmail license.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        keywords: v.optional(
          v.pipe(
            v.any(),
            v.description(
              "The list of the user's keywords. The maximum allowed data size for this field is 1KB.",
            ),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'admin#directory#user'),
            v.description(
              'Output only. The type of the API resource. For Users resources, the value is `admin#directory#user`.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        languages: v.optional(
          v.pipe(
            v.any(),
            v.description(
              "The user's languages. The maximum allowed data size for this field is 1KB.",
            ),
          ),
        ),
        lastLoginTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description("User's last login time. (Read-only)"),
            v.metadata({ readOnly: true }),
          ),
        ),
        locations: v.optional(
          v.pipe(
            v.any(),
            v.description(
              "The user's locations. The maximum allowed data size for this field is 10KB.",
            ),
          ),
        ),
        name: v.optional(UserNameSchema),
        nonEditableAliases: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "Output only. The list of the user's non-editable alias email addresses. These are typically outside the account's primary domain or sub-domain.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        notes: v.optional(v.pipe(v.any(), v.description('Notes for the user.'))),
        orgUnitPath: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The full path of the parent organization associated with the user. If the parent organization is the top-level, it is represented as a forward slash (`/`).',
            ),
          ),
        ),
        organizations: v.optional(
          v.pipe(
            v.any(),
            v.description(
              'The list of organizations the user belongs to. The maximum allowed data size for this field is 10KB.',
            ),
          ),
        ),
        password: v.optional(v.pipe(v.string(), v.description("User's password"))),
        phones: v.optional(
          v.pipe(
            v.any(),
            v.description(
              "The list of the user's phone numbers. The maximum allowed data size for this field is 1KB.",
            ),
          ),
        ),
        posixAccounts: v.optional(
          v.pipe(
            v.any(),
            v.description(
              'The list of [POSIX](https://www.opengroup.org/austin/papers/posix_faq.html) account information for the user.',
            ),
          ),
        ),
        primaryEmail: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The user's primary email address. This property is required in a request to create a user account. The `primaryEmail` must be unique and cannot be an alias of another user.",
            ),
          ),
        ),
        recoveryEmail: v.optional(v.pipe(v.string(), v.description('Recovery email of the user.'))),
        recoveryPhone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Recovery phone of the user. The phone number must be in the E.164 format, starting with the plus sign (+). Example: *+16506661212*.',
            ),
          ),
        ),
        relations: v.optional(
          v.pipe(
            v.any(),
            v.description(
              "The list of the user's relationships to other users. The maximum allowed data size for this field is 2KB.",
            ),
          ),
        ),
        sshPublicKeys: v.optional(v.pipe(v.any(), v.description('A list of SSH public keys.'))),
        suspended: v.optional(
          v.pipe(v.boolean(), v.description('Indicates if user is suspended.')),
        ),
        suspensionReason: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Has the reason a user account is suspended either by the administrator or by Google at the time of suspension. The property is returned only if the `suspended` property is `true`.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        thumbnailPhotoEtag: v.optional(
          v.pipe(
            v.string(),
            v.description("Output only. ETag of the user's photo (Read-only)"),
            v.metadata({ readOnly: true }),
          ),
        ),
        thumbnailPhotoUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Output only. The URL of the user's profile photo. The URL might be temporary or private.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        websites: v.optional(
          v.pipe(
            v.any(),
            v.description(
              "The user's websites. The maximum allowed data size for this field is 2KB.",
            ),
          ),
        ),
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
      v.object({
        userKey: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        userKey: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        addresses: v.optional(
          v.pipe(
            v.any(),
            v.description(
              "The list of the user's addresses. The maximum allowed data size for this field is 10KB.",
            ),
          ),
        ),
        agreedToTerms: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Output only. This property is `true` if the user has completed an initial login and accepted the Terms of Service agreement.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        aliases: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description("Output only. The list of the user's alias email addresses."),
            v.metadata({ readOnly: true }),
          ),
        ),
        archived: v.optional(v.pipe(v.boolean(), v.description('Indicates if user is archived.'))),
        changePasswordAtNextLogin: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Indicates if the user is forced to change their password at next login. This setting doesn't apply when [the user signs in via a third-party identity provider](https://support.google.com/a/answer/60224).",
            ),
          ),
        ),
        creationTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description("User's G Suite account creation time. (Read-only)"),
            v.metadata({ readOnly: true }),
          ),
        ),
        customSchemas: v.optional(
          v.pipe(
            v.record(v.string(), UserCustomPropertiesSchema),
            v.description(
              "Custom fields of the user. The key is a `schema_name` and its values are `'field_name': 'field_value'`.",
            ),
          ),
        ),
        customerId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Output only. The customer ID to [retrieve all account users](/admin-sdk/directory/v1/guides/manage-users.html#get_all_users). You can use the alias `my_customer` to represent your account's `customerId`. As a reseller administrator, you can use the resold customer account's `customerId`. To get a `customerId`, use the account's primary domain in the `domain` parameter of a [users.list](/admin-sdk/directory/v1/reference/users/list) request.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        deletionTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        emails: v.optional(
          v.pipe(
            v.any(),
            v.description(
              "The list of the user's email addresses. The maximum allowed data size for this field is 10KB. This excludes `publicKeyEncryptionCertificates`.",
            ),
          ),
        ),
        etag: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. ETag of the resource.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        externalIds: v.optional(
          v.pipe(
            v.any(),
            v.description(
              'The list of external IDs for the user, such as an employee or network ID. The maximum allowed data size for this field is 2KB.',
            ),
          ),
        ),
        gender: v.optional(
          v.pipe(
            v.any(),
            v.description(
              "The user's gender. The maximum allowed data size for this field is 1KB.",
            ),
          ),
        ),
        hashFunction: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Stores the hash format of the `password` property. The following `hashFunction` values are allowed: * `MD5` - Accepts simple hex-encoded values. * `SHA-1` - Accepts simple hex-encoded values. * `crypt` - Compliant with the [C crypt library](https://en.wikipedia.org/wiki/Crypt_%28C%29). Supports the DES, MD5 (hash prefix `$1$`), SHA-256 (hash prefix `$5$`), and SHA-512 (hash prefix `$6$`) hash algorithms. If rounds are specified as part of the prefix, they must be 10,000 or fewer.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The unique ID for the user. A user `id` can be used as a user request URI's `userKey`.",
            ),
          ),
        ),
        ims: v.optional(
          v.pipe(
            v.any(),
            v.description(
              "The list of the user's Instant Messenger (IM) accounts. A user account can have multiple ims properties. But, only one of these ims properties can be the primary IM contact. The maximum allowed data size for this field is 2KB.",
            ),
          ),
        ),
        includeInGlobalAddressList: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Indicates if the user's profile is visible in the Google Workspace global address list when the contact sharing feature is enabled for the domain. For more information about excluding user profiles, see the [administration help center](https://support.google.com/a/answer/1285988).",
            ),
          ),
        ),
        ipWhitelisted: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "If `true`, the user's IP address is subject to a deprecated IP address [`allowlist`](https://support.google.com/a/answer/60752) configuration.",
            ),
          ),
        ),
        isAdmin: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Output only. Indicates a user with super admininistrator privileges. The `isAdmin` property can only be edited in the [Make a user an administrator](/admin-sdk/directory/v1/guides/manage-users.html#make_admin) operation ( [makeAdmin](/admin-sdk/directory/v1/reference/users/makeAdmin.html) method). If edited in the user [insert](/admin-sdk/directory/v1/reference/users/insert.html) or [update](/admin-sdk/directory/v1/reference/users/update.html) methods, the edit is ignored by the API service.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        isDelegatedAdmin: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Output only. Indicates if the user is a delegated administrator. Delegated administrators are supported by the API but cannot create or undelete users, or make users administrators. These requests are ignored by the API service. Roles and privileges for administrators are assigned using the [Admin console](https://support.google.com/a/answer/33325).',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        isEnforcedIn2Sv: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Output only. Is 2-step verification enforced (Read-only)'),
            v.metadata({ readOnly: true }),
          ),
        ),
        isEnrolledIn2Sv: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Output only. Is enrolled in 2-step verification (Read-only)'),
            v.metadata({ readOnly: true }),
          ),
        ),
        isMailboxSetup: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Output only. Indicates if the user's Google mailbox is created. This property is only applicable if the user has been assigned a Gmail license.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        keywords: v.optional(
          v.pipe(
            v.any(),
            v.description(
              "The list of the user's keywords. The maximum allowed data size for this field is 1KB.",
            ),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'admin#directory#user'),
            v.description(
              'Output only. The type of the API resource. For Users resources, the value is `admin#directory#user`.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        languages: v.optional(
          v.pipe(
            v.any(),
            v.description(
              "The user's languages. The maximum allowed data size for this field is 1KB.",
            ),
          ),
        ),
        lastLoginTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description("User's last login time. (Read-only)"),
            v.metadata({ readOnly: true }),
          ),
        ),
        locations: v.optional(
          v.pipe(
            v.any(),
            v.description(
              "The user's locations. The maximum allowed data size for this field is 10KB.",
            ),
          ),
        ),
        name: v.optional(UserNameSchema),
        nonEditableAliases: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "Output only. The list of the user's non-editable alias email addresses. These are typically outside the account's primary domain or sub-domain.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        notes: v.optional(v.pipe(v.any(), v.description('Notes for the user.'))),
        orgUnitPath: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The full path of the parent organization associated with the user. If the parent organization is the top-level, it is represented as a forward slash (`/`).',
            ),
          ),
        ),
        organizations: v.optional(
          v.pipe(
            v.any(),
            v.description(
              'The list of organizations the user belongs to. The maximum allowed data size for this field is 10KB.',
            ),
          ),
        ),
        password: v.optional(v.pipe(v.string(), v.description("User's password"))),
        phones: v.optional(
          v.pipe(
            v.any(),
            v.description(
              "The list of the user's phone numbers. The maximum allowed data size for this field is 1KB.",
            ),
          ),
        ),
        posixAccounts: v.optional(
          v.pipe(
            v.any(),
            v.description(
              'The list of [POSIX](https://www.opengroup.org/austin/papers/posix_faq.html) account information for the user.',
            ),
          ),
        ),
        primaryEmail: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The user's primary email address. This property is required in a request to create a user account. The `primaryEmail` must be unique and cannot be an alias of another user.",
            ),
          ),
        ),
        recoveryEmail: v.optional(v.pipe(v.string(), v.description('Recovery email of the user.'))),
        recoveryPhone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Recovery phone of the user. The phone number must be in the E.164 format, starting with the plus sign (+). Example: *+16506661212*.',
            ),
          ),
        ),
        relations: v.optional(
          v.pipe(
            v.any(),
            v.description(
              "The list of the user's relationships to other users. The maximum allowed data size for this field is 2KB.",
            ),
          ),
        ),
        sshPublicKeys: v.optional(v.pipe(v.any(), v.description('A list of SSH public keys.'))),
        suspended: v.optional(
          v.pipe(v.boolean(), v.description('Indicates if user is suspended.')),
        ),
        suspensionReason: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Has the reason a user account is suspended either by the administrator or by Google at the time of suspension. The property is returned only if the `suspended` property is `true`.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        thumbnailPhotoEtag: v.optional(
          v.pipe(
            v.string(),
            v.description("Output only. ETag of the user's photo (Read-only)"),
            v.metadata({ readOnly: true }),
          ),
        ),
        thumbnailPhotoUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Output only. The URL of the user's profile photo. The URL might be temporary or private.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        websites: v.optional(
          v.pipe(
            v.any(),
            v.description(
              "The user's websites. The maximum allowed data size for this field is 2KB.",
            ),
          ),
        ),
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
      v.object({
        userKey: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        event: v.optional(v.picklist(['add', 'delete'])),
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
      v.object({
        userKey: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        alias: v.optional(v.string()),
        etag: v.optional(v.string()),
        id: v.optional(v.string()),
        kind: v.optional(v.optional(v.string(), 'admin#directory#alias')),
        primaryEmail: v.optional(v.string()),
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
      v.object({
        userKey: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        event: v.optional(v.picklist(['add', 'delete'])),
        address: v.optional(
          v.pipe(
            v.string(),
            v.description('The address where notifications are delivered for this channel.'),
          ),
        ),
        expiration: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Date and time of notification channel expiration, expressed as a Unix timestamp, in milliseconds. Optional.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('A UUID or similar unique string that identifies this channel.'),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'api#channel'),
            v.description(
              'Identifies this as a notification channel used to watch for changes to a resource, which is `api#channel`.',
            ),
          ),
        ),
        params: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Additional parameters controlling delivery channel behavior. Optional. For example, `params.ttl` specifies the time-to-live in seconds for the notification channel, where the default is 2 hours and the maximum TTL is 2 days.',
            ),
          ),
        ),
        payload: v.optional(
          v.pipe(
            v.boolean(),
            v.description('A Boolean value to indicate whether payload is wanted. Optional.'),
          ),
        ),
        resourceId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An opaque ID that identifies the resource being watched on this channel. Stable across different API versions.',
            ),
          ),
        ),
        resourceUri: v.optional(
          v.pipe(
            v.string(),
            v.description('A version-specific identifier for the watched resource.'),
          ),
        ),
        token: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An arbitrary string delivered to the target address with each notification delivered over this channel. Optional.',
            ),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description('The type of delivery mechanism used for this channel.'),
          ),
        ),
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
      v.object({
        userKey: v.string(),
        alias: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        userKey: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        userKey: v.string(),
        codeId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        userKey: v.string(),
        codeId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        userKey: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        status: v.optional(
          v.pipe(v.boolean(), v.description('Indicates the administrator status of the user.')),
        ),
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
      v.object({
        userKey: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        userKey: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
        height: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Height of the photo in pixels.'),
          ),
        ),
        id: v.optional(
          v.pipe(v.string(), v.description('The ID the API uses to uniquely identify the user.')),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'admin#directory#user#photo'),
            v.description(
              'The type of the API resource. For Photo resources, this is `admin#directory#user#photo`.',
            ),
          ),
        ),
        mimeType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The MIME type of the photo. Allowed values are `JPEG`, `PNG`, `GIF`, `BMP`, `TIFF`, and web-safe base64 encoding.',
            ),
          ),
        ),
        photoData: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The user photo's upload data in [web-safe Base64](https://en.wikipedia.org/wiki/Base64#URL_applications) format in bytes. This means: * The slash (/) character is replaced with the underscore (_) character. * The plus sign (+) character is replaced with the hyphen (-) character. * The equals sign (=) character is replaced with the asterisk (*). * For padding, the period (.) character is used instead of the RFC-4648 baseURL definition which uses the equals sign (=) for padding. This is done to simplify URL-parsing. * Whatever the size of the photo being uploaded, the API downsizes it to 96x96 pixels.",
            ),
          ),
        ),
        primaryEmail: v.optional(
          v.pipe(v.string(), v.description("The user's primary email address.")),
        ),
        width: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Width of the photo in pixels.'),
          ),
        ),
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
      v.object({
        userKey: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        userKey: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
        height: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Height of the photo in pixels.'),
          ),
        ),
        id: v.optional(
          v.pipe(v.string(), v.description('The ID the API uses to uniquely identify the user.')),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'admin#directory#user#photo'),
            v.description(
              'The type of the API resource. For Photo resources, this is `admin#directory#user#photo`.',
            ),
          ),
        ),
        mimeType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The MIME type of the photo. Allowed values are `JPEG`, `PNG`, `GIF`, `BMP`, `TIFF`, and web-safe base64 encoding.',
            ),
          ),
        ),
        photoData: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The user photo's upload data in [web-safe Base64](https://en.wikipedia.org/wiki/Base64#URL_applications) format in bytes. This means: * The slash (/) character is replaced with the underscore (_) character. * The plus sign (+) character is replaced with the hyphen (-) character. * The equals sign (=) character is replaced with the asterisk (*). * For padding, the period (.) character is used instead of the RFC-4648 baseURL definition which uses the equals sign (=) for padding. This is done to simplify URL-parsing. * Whatever the size of the photo being uploaded, the API downsizes it to 96x96 pixels.",
            ),
          ),
        ),
        primaryEmail: v.optional(
          v.pipe(v.string(), v.description("The user's primary email address.")),
        ),
        width: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Width of the photo in pixels.'),
          ),
        ),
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
      v.object({
        userKey: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        userKey: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        userKey: v.string(),
        clientId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        userKey: v.string(),
        clientId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        userKey: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        userKey: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        orgUnitPath: v.optional(v.pipe(v.string(), v.description('OrgUnit of User'))),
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
      v.object({
        userKey: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        userKey: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        userKey: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        updateMask: v.optional(v.string()),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Time when the print server was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Editable. Description of the print server (as shown in the Admin console).',
            ),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Editable. Display name of the print server (as shown in the Admin console).',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('Immutable. ID of the print server. Leave empty when creating.'),
          ),
        ),
        orgUnitId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "ID of the organization unit (OU) that owns this print server. This value can only be set when the print server is initially created. If it's not populated, the print server is placed under the root OU. The `org_unit_id` can be retrieved using the [Directory API](/admin-sdk/directory/reference/rest/v1/orgunits).",
            ),
          ),
        ),
        uri: v.optional(v.pipe(v.string(), v.description('Editable. Print server URI.'))),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        orgUnitId: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Time when the print server was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Editable. Description of the print server (as shown in the Admin console).',
            ),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Editable. Display name of the print server (as shown in the Admin console).',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('Immutable. ID of the print server. Leave empty when creating.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Immutable. Resource name of the print server. Leave empty when creating. Format: `customers/{customer.id}/printServers/{print_server.id}`',
            ),
          ),
        ),
        orgUnitId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "ID of the organization unit (OU) that owns this print server. This value can only be set when the print server is initially created. If it's not populated, the print server is placed under the root OU. The `org_unit_id` can be retrieved using the [Directory API](/admin-sdk/directory/reference/rest/v1/orgunits).",
            ),
          ),
        ),
        uri: v.optional(v.pipe(v.string(), v.description('Editable. Print server URI.'))),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        requests: v.optional(
          v.pipe(
            v.array(CreatePrintServerRequestSchema),
            v.description(
              'Required. A list of `PrintServer` resources to be created (max `50` per batch).',
            ),
          ),
        ),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        printServerIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'A list of print server IDs that should be deleted (max `100` per batch).',
            ),
          ),
        ),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        orgUnitId: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        auxiliaryMessages: v.optional(
          v.pipe(
            v.array(AuxiliaryMessageSchema),
            v.description(
              'Output only. Auxiliary messages about issues with the printer configuration if any.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Time when printer was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('Editable. Description of printer.')),
        ),
        displayName: v.optional(v.pipe(v.string(), v.description('Editable. Name of printer.'))),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('Id of the printer. (During printer creation leave empty)'),
          ),
        ),
        makeAndModel: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Editable. Make and model of printer. e.g. Lexmark MS610de Value must be in format as seen in ListPrinterModels response.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The resource name of the Printer object, in the format customers/{customer-id}/printers/{printer-id} (During printer creation leave empty)',
            ),
          ),
        ),
        orgUnitId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Organization Unit that owns this printer (Only can be set during Printer creation)',
            ),
          ),
        ),
        uri: v.optional(v.pipe(v.string(), v.description('Editable. Printer URI.'))),
        useDriverlessConfig: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Editable. flag to use driverless configuration or not. If it's set to be true, make_and_model can be ignored",
            ),
          ),
        ),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        requests: v.optional(
          v.pipe(
            v.array(CreatePrinterRequestSchema),
            v.description('A list of Printers to be created. Max 50 at a time.'),
          ),
        ),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        printerIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A list of Printer.id that should be deleted. Max 100 at a time.'),
          ),
        ),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        address: v.optional(
          v.pipe(
            v.string(),
            v.description('The address where notifications are delivered for this channel.'),
          ),
        ),
        expiration: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Date and time of notification channel expiration, expressed as a Unix timestamp, in milliseconds. Optional.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('A UUID or similar unique string that identifies this channel.'),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'api#channel'),
            v.description(
              'Identifies this as a notification channel used to watch for changes to a resource, which is `api#channel`.',
            ),
          ),
        ),
        params: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Additional parameters controlling delivery channel behavior. Optional. For example, `params.ttl` specifies the time-to-live in seconds for the notification channel, where the default is 2 hours and the maximum TTL is 2 days.',
            ),
          ),
        ),
        payload: v.optional(
          v.pipe(
            v.boolean(),
            v.description('A Boolean value to indicate whether payload is wanted. Optional.'),
          ),
        ),
        resourceId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An opaque ID that identifies the resource being watched on this channel. Stable across different API versions.',
            ),
          ),
        ),
        resourceUri: v.optional(
          v.pipe(
            v.string(),
            v.description('A version-specific identifier for the watched resource.'),
          ),
        ),
        token: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An arbitrary string delivered to the target address with each notification delivered over this channel. Optional.',
            ),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description('The type of delivery mechanism used for this channel.'),
          ),
        ),
      }),
    ),
}
