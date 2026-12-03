import { initTRPC, TRPCError } from '@trpc/server'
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
} from '../components'

const t = initTRPC.create()

export const adminRouter = t.router({
  getAdminDirectoryV1CustomerCustomerIdDevicesChromeos: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customerId: v.string(),
        includeChildOrgunits: v.optional(v.boolean()),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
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
    .output(ChromeOsDevicesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1CustomerCustomerIdDevicesChromeosMoveDevicesToOu: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customerId: v.string(),
        orgUnitPath: v.string(),
        deviceIds: v.optional(
          v.pipe(v.array(v.string()), v.description('Chrome OS devices to be moved to OU')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customerId: v.string(),
        deviceId: v.string(),
        projection: v.optional(v.picklist(['BASIC', 'FULL'])),
      }),
    )
    .output(ChromeOsDeviceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customerId: v.string(),
        deviceId: v.string(),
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
        kind: v.pipe(
          v.optional(v.string(), 'admin#directory#chromeosdevice'),
          v.description(
            'The type of resource. For the Chromeosdevices resource, the value is `admin#directory#chromeosdevice`.',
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
        osUpdateStatus: v.optional(
          v.pipe(
            OsUpdateStatusSchema,
            v.description('The status of the OS updates for the device.'),
          ),
        ),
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
    .output(ChromeOsDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customerId: v.string(),
        deviceId: v.string(),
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
        kind: v.pipe(
          v.optional(v.string(), 'admin#directory#chromeosdevice'),
          v.description(
            'The type of resource. For the Chromeosdevices resource, the value is `admin#directory#chromeosdevice`.',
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
        osUpdateStatus: v.optional(
          v.pipe(
            OsUpdateStatusSchema,
            v.description('The status of the OS updates for the device.'),
          ),
        ),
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
    .output(ChromeOsDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdCommandsCommandId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customerId: v.string(),
        deviceId: v.string(),
        commandId: v.string(),
      }),
    )
    .output(DirectoryChromeosdevicesCommandSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdIssueCommand: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customerId: v.string(),
        deviceId: v.string(),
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
    .output(DirectoryChromeosdevicesIssueCommandResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1CustomerCustomerIdDevicesChromeosResourceIdAction: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customerId: v.string(),
        resourceId: v.string(),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1CustomerCustomerIdDevicesChromeosBatchChangeStatus: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customerId: v.string(),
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
    .output(BatchChangeChromeOsDeviceStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerIdDevicesMobile: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customerId: v.string(),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        orderBy: v.optional(
          v.picklist(['deviceId', 'email', 'lastSync', 'model', 'name', 'os', 'status', 'type']),
        ),
        pageToken: v.optional(v.string()),
        projection: v.optional(v.picklist(['BASIC', 'FULL'])),
        query: v.optional(v.string()),
        sortOrder: v.optional(v.picklist(['ASCENDING', 'DESCENDING'])),
      }),
    )
    .output(MobileDevicesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerIdDevicesMobileResourceId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customerId: v.string(),
        resourceId: v.string(),
        projection: v.optional(v.picklist(['BASIC', 'FULL'])),
      }),
    )
    .output(MobileDeviceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1CustomerCustomerIdDevicesMobileResourceId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customerId: v.string(),
        resourceId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1CustomerCustomerIdDevicesMobileResourceIdAction: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customerId: v.string(),
        resourceId: v.string(),
        action: v.optional(
          v.pipe(v.string(), v.description('The action to be performed on the device.')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerIdOrgunits: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customerId: v.string(),
        orgUnitPath: v.optional(v.string()),
        type: v.optional(v.picklist(['all', 'children', 'allIncludingParent'])),
      }),
    )
    .output(OrgUnitsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1CustomerCustomerIdOrgunits: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customerId: v.string(),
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
        kind: v.pipe(
          v.optional(v.string(), 'admin#directory#orgUnit'),
          v.description(
            'The type of the API resource. For Orgunits resources, the value is `admin#directory#orgUnit`.',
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
    .output(OrgUnitSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPath: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customerId: v.string(),
        orgUnitPath: v.string(),
      }),
    )
    .output(OrgUnitSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPath: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customerId: v.string(),
        orgUnitPath: v.string(),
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
        kind: v.pipe(
          v.optional(v.string(), 'admin#directory#orgUnit'),
          v.description(
            'The type of the API resource. For Orgunits resources, the value is `admin#directory#orgUnit`.',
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
    .output(OrgUnitSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPath: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customerId: v.string(),
        orgUnitPath: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPath: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customerId: v.string(),
        orgUnitPath: v.string(),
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
        kind: v.pipe(
          v.optional(v.string(), 'admin#directory#orgUnit'),
          v.description(
            'The type of the API resource. For Orgunits resources, the value is `admin#directory#orgUnit`.',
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
    .output(OrgUnitSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerIdSchemas: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customerId: v.string(),
      }),
    )
    .output(SchemasSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1CustomerCustomerIdSchemas: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customerId: v.string(),
        displayName: v.optional(v.pipe(v.string(), v.description('Display name for the schema.'))),
        etag: v.optional(v.pipe(v.string(), v.description('The ETag of the resource.'))),
        kind: v.pipe(
          v.optional(v.string(), 'admin#directory#schema'),
          v.description('Kind of resource this is.'),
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
    .output(SchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerIdSchemasSchemaKey: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customerId: v.string(),
        schemaKey: v.string(),
      }),
    )
    .output(SchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminDirectoryV1CustomerCustomerIdSchemasSchemaKey: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customerId: v.string(),
        schemaKey: v.string(),
        displayName: v.optional(v.pipe(v.string(), v.description('Display name for the schema.'))),
        etag: v.optional(v.pipe(v.string(), v.description('The ETag of the resource.'))),
        kind: v.pipe(
          v.optional(v.string(), 'admin#directory#schema'),
          v.description('Kind of resource this is.'),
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
    .output(SchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1CustomerCustomerIdSchemasSchemaKey: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customerId: v.string(),
        schemaKey: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminDirectoryV1CustomerCustomerIdSchemasSchemaKey: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customerId: v.string(),
        schemaKey: v.string(),
        displayName: v.optional(v.pipe(v.string(), v.description('Display name for the schema.'))),
        etag: v.optional(v.pipe(v.string(), v.description('The ETag of the resource.'))),
        kind: v.pipe(
          v.optional(v.string(), 'admin#directory#schema'),
          v.description('Kind of resource this is.'),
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
    .output(SchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerDomainaliases: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customer: v.string(),
        parentDomainName: v.optional(v.string()),
      }),
    )
    .output(DomainAliasesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1CustomerCustomerDomainaliases: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customer: v.string(),
        creationTime: v.optional(
          v.pipe(v.string(), v.description('The creation time of the domain alias. (Read-only).')),
        ),
        domainAliasName: v.optional(v.pipe(v.string(), v.description('The domain alias name.'))),
        etag: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
        kind: v.pipe(
          v.optional(v.string(), 'admin#directory#domainAlias'),
          v.description('Kind of resource this is.'),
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
    .output(DomainAliasSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerDomainaliasesDomainAliasName: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customer: v.string(),
        domainAliasName: v.string(),
      }),
    )
    .output(DomainAliasSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1CustomerCustomerDomainaliasesDomainAliasName: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customer: v.string(),
        domainAliasName: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerDomains: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customer: v.string(),
      }),
    )
    .output(Domains2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1CustomerCustomerDomains: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customer: v.string(),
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
        kind: v.pipe(
          v.optional(v.string(), 'admin#directory#domain'),
          v.description('Kind of resource this is.'),
        ),
        verified: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates the verification state of a domain. (Read-only).'),
          ),
        ),
      }),
    )
    .output(DomainsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerDomainsDomainName: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customer: v.string(),
        domainName: v.string(),
      }),
    )
    .output(DomainsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1CustomerCustomerDomainsDomainName: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customer: v.string(),
        domainName: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerResourcesBuildings: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customer: v.string(),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500))),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(BuildingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1CustomerCustomerResourcesBuildings: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customer: v.string(),
        coordinatesSource: v.optional(
          v.picklist(['CLIENT_SPECIFIED', 'RESOLVED_FROM_ADDRESS', 'SOURCE_UNSPECIFIED']),
        ),
        address: v.optional(
          v.pipe(
            BuildingAddressSchema,
            v.description(
              'The postal address of the building. See [`PostalAddress`](/my-business/reference/rest/v4/PostalAddress) for details. Note that only a single address line and region code are required.',
            ),
          ),
        ),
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
        coordinates: v.optional(
          v.pipe(
            BuildingCoordinatesSchema,
            v.description(
              'The geographic coordinates of the center of the building, expressed as latitude and longitude in decimal degrees.',
            ),
          ),
        ),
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
        kind: v.pipe(
          v.optional(v.string(), 'admin#directory#resources#buildings#Building'),
          v.description('Kind of resource this is.'),
        ),
      }),
    )
    .output(BuildingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customer: v.string(),
        buildingId: v.string(),
      }),
    )
    .output(BuildingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customer: v.string(),
        buildingId: v.string(),
        coordinatesSource: v.optional(
          v.picklist(['CLIENT_SPECIFIED', 'RESOLVED_FROM_ADDRESS', 'SOURCE_UNSPECIFIED']),
        ),
        address: v.optional(
          v.pipe(
            BuildingAddressSchema,
            v.description(
              'The postal address of the building. See [`PostalAddress`](/my-business/reference/rest/v4/PostalAddress) for details. Note that only a single address line and region code are required.',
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
        coordinates: v.optional(
          v.pipe(
            BuildingCoordinatesSchema,
            v.description(
              'The geographic coordinates of the center of the building, expressed as latitude and longitude in decimal degrees.',
            ),
          ),
        ),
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
        kind: v.pipe(
          v.optional(v.string(), 'admin#directory#resources#buildings#Building'),
          v.description('Kind of resource this is.'),
        ),
      }),
    )
    .output(BuildingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customer: v.string(),
        buildingId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customer: v.string(),
        buildingId: v.string(),
        coordinatesSource: v.optional(
          v.picklist(['CLIENT_SPECIFIED', 'RESOLVED_FROM_ADDRESS', 'SOURCE_UNSPECIFIED']),
        ),
        address: v.optional(
          v.pipe(
            BuildingAddressSchema,
            v.description(
              'The postal address of the building. See [`PostalAddress`](/my-business/reference/rest/v4/PostalAddress) for details. Note that only a single address line and region code are required.',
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
        coordinates: v.optional(
          v.pipe(
            BuildingCoordinatesSchema,
            v.description(
              'The geographic coordinates of the center of the building, expressed as latitude and longitude in decimal degrees.',
            ),
          ),
        ),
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
        kind: v.pipe(
          v.optional(v.string(), 'admin#directory#resources#buildings#Building'),
          v.description('Kind of resource this is.'),
        ),
      }),
    )
    .output(BuildingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerResourcesCalendars: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customer: v.string(),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500))),
        orderBy: v.optional(v.string()),
        pageToken: v.optional(v.string()),
        query: v.optional(v.string()),
      }),
    )
    .output(CalendarResourcesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1CustomerCustomerResourcesCalendars: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customer: v.string(),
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
        kind: v.pipe(
          v.optional(v.string(), 'admin#directory#resources#calendars#CalendarResource'),
          v.description(
            'The type of the resource. For calendar resources, the value is `admin#directory#resources#calendars#CalendarResource`.',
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
    .output(CalendarResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customer: v.string(),
        calendarResourceId: v.string(),
      }),
    )
    .output(CalendarResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customer: v.string(),
        calendarResourceId: v.string(),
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
        kind: v.pipe(
          v.optional(v.string(), 'admin#directory#resources#calendars#CalendarResource'),
          v.description(
            'The type of the resource. For calendar resources, the value is `admin#directory#resources#calendars#CalendarResource`.',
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
    .output(CalendarResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customer: v.string(),
        calendarResourceId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customer: v.string(),
        calendarResourceId: v.string(),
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
        kind: v.pipe(
          v.optional(v.string(), 'admin#directory#resources#calendars#CalendarResource'),
          v.description(
            'The type of the resource. For calendar resources, the value is `admin#directory#resources#calendars#CalendarResource`.',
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
    .output(CalendarResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerResourcesFeatures: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customer: v.string(),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500))),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(FeaturesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1CustomerCustomerResourcesFeatures: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customer: v.string(),
        etags: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
        kind: v.pipe(
          v.optional(v.string(), 'admin#directory#resources#features#Feature'),
          v.description('Kind of resource this is.'),
        ),
        name: v.optional(v.pipe(v.string(), v.description('The name of the feature.'))),
      }),
    )
    .output(FeatureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKey: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customer: v.string(),
        featureKey: v.string(),
      }),
    )
    .output(FeatureSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKey: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customer: v.string(),
        featureKey: v.string(),
        etags: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
        kind: v.pipe(
          v.optional(v.string(), 'admin#directory#resources#features#Feature'),
          v.description('Kind of resource this is.'),
        ),
        name: v.optional(v.pipe(v.string(), v.description('The name of the feature.'))),
      }),
    )
    .output(FeatureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKey: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customer: v.string(),
        featureKey: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKey: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customer: v.string(),
        featureKey: v.string(),
        etags: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
        kind: v.pipe(
          v.optional(v.string(), 'admin#directory#resources#features#Feature'),
          v.description('Kind of resource this is.'),
        ),
        name: v.optional(v.pipe(v.string(), v.description('The name of the feature.'))),
      }),
    )
    .output(FeatureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1CustomerCustomerResourcesFeaturesOldNameRename: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customer: v.string(),
        oldName: v.string(),
        newName: v.optional(v.pipe(v.string(), v.description('New name of the feature.'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerRoleassignments: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customer: v.string(),
        includeIndirectRoleAssignments: v.optional(v.boolean()),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200))),
        pageToken: v.optional(v.string()),
        roleId: v.optional(v.string()),
        userKey: v.optional(v.string()),
      }),
    )
    .output(RoleAssignmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1CustomerCustomerRoleassignments: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customer: v.string(),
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
        kind: v.pipe(
          v.optional(v.string(), 'admin#directory#roleAssignment'),
          v.description(
            'The type of the API resource. This is always `admin#directory#roleAssignment`.',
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
    .output(RoleAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerRoleassignmentsRoleAssignmentId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customer: v.string(),
        roleAssignmentId: v.string(),
      }),
    )
    .output(RoleAssignmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1CustomerCustomerRoleassignmentsRoleAssignmentId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customer: v.string(),
        roleAssignmentId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerRoles: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customer: v.string(),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(RolesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1CustomerCustomerRoles: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customer: v.string(),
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
        kind: v.pipe(
          v.optional(v.string(), 'admin#directory#role'),
          v.description('The type of the API resource. This is always `admin#directory#role`.'),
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
    .output(RoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerRolesALLPrivileges: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customer: v.string(),
      }),
    )
    .output(PrivilegesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerRolesRoleId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customer: v.string(),
        roleId: v.string(),
      }),
    )
    .output(RoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminDirectoryV1CustomerCustomerRolesRoleId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customer: v.string(),
        roleId: v.string(),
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
        kind: v.pipe(
          v.optional(v.string(), 'admin#directory#role'),
          v.description('The type of the API resource. This is always `admin#directory#role`.'),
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
    .output(RoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1CustomerCustomerRolesRoleId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customer: v.string(),
        roleId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminDirectoryV1CustomerCustomerRolesRoleId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customer: v.string(),
        roleId: v.string(),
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
        kind: v.pipe(
          v.optional(v.string(), 'admin#directory#role'),
          v.description('The type of the API resource. This is always `admin#directory#role`.'),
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
    .output(RoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomersCustomerKey: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customerKey: v.string(),
      }),
    )
    .output(CustomerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminDirectoryV1CustomersCustomerKey: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customerKey: v.string(),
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
        kind: v.pipe(
          v.optional(v.string(), 'admin#directory#customer'),
          v.description('Identifies the resource as a customer. Value: `admin#directory#customer`'),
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
        postalAddress: v.optional(
          v.pipe(
            CustomerPostalAddressSchema,
            v.description("The customer's postal address information."),
          ),
        ),
      }),
    )
    .output(CustomerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminDirectoryV1CustomersCustomerKey: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customerKey: v.string(),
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
        kind: v.pipe(
          v.optional(v.string(), 'admin#directory#customer'),
          v.description('Identifies the resource as a customer. Value: `admin#directory#customer`'),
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
        postalAddress: v.optional(
          v.pipe(
            CustomerPostalAddressSchema,
            v.description("The customer's postal address information."),
          ),
        ),
      }),
    )
    .output(CustomerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1Groups: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          customer: v.string(),
          domain: v.string(),
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1)),
          orderBy: v.literal('email'),
          pageToken: v.string(),
          query: v.string(),
          sortOrder: v.picklist(['ASCENDING', 'DESCENDING']),
          userKey: v.string(),
        }),
      ),
    )
    .output(GroupsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1Groups: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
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
        kind: v.pipe(
          v.optional(v.string(), 'admin#directory#group'),
          v.description(
            'The type of the API resource. For Groups resources, the value is `admin#directory#group`.',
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
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1GroupsGroupKey: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        groupKey: v.string(),
      }),
    )
    .output(GroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminDirectoryV1GroupsGroupKey: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        groupKey: v.string(),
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
        kind: v.pipe(
          v.optional(v.string(), 'admin#directory#group'),
          v.description(
            'The type of the API resource. For Groups resources, the value is `admin#directory#group`.',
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
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1GroupsGroupKey: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        groupKey: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminDirectoryV1GroupsGroupKey: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        groupKey: v.string(),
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
        kind: v.pipe(
          v.optional(v.string(), 'admin#directory#group'),
          v.description(
            'The type of the API resource. For Groups resources, the value is `admin#directory#group`.',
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
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1GroupsGroupKeyAliases: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        groupKey: v.string(),
      }),
    )
    .output(AliasesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1GroupsGroupKeyAliases: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        groupKey: v.string(),
        alias: v.optional(v.string()),
        etag: v.optional(v.string()),
        id: v.optional(v.string()),
        kind: v.optional(v.string(), 'admin#directory#alias'),
        primaryEmail: v.optional(v.string()),
      }),
    )
    .output(AliasSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1GroupsGroupKeyAliasesAlias: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        groupKey: v.string(),
        alias: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1GroupsGroupKeyHasMemberMemberKey: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        groupKey: v.string(),
        memberKey: v.string(),
      }),
    )
    .output(MembersHasMemberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1GroupsGroupKeyMembers: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        groupKey: v.string(),
        includeDerivedMembership: v.optional(v.boolean()),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
        pageToken: v.optional(v.string()),
        roles: v.optional(v.string()),
      }),
    )
    .output(MembersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1GroupsGroupKeyMembers: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        groupKey: v.string(),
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
        kind: v.pipe(
          v.optional(v.string(), 'admin#directory#member'),
          v.description(
            'The type of the API resource. For Members resources, the value is `admin#directory#member`.',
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
    .output(MemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1GroupsGroupKeyMembersMemberKey: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        groupKey: v.string(),
        memberKey: v.string(),
      }),
    )
    .output(MemberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminDirectoryV1GroupsGroupKeyMembersMemberKey: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        groupKey: v.string(),
        memberKey: v.string(),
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
        kind: v.pipe(
          v.optional(v.string(), 'admin#directory#member'),
          v.description(
            'The type of the API resource. For Members resources, the value is `admin#directory#member`.',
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
    .output(MemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1GroupsGroupKeyMembersMemberKey: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        groupKey: v.string(),
        memberKey: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminDirectoryV1GroupsGroupKeyMembersMemberKey: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        groupKey: v.string(),
        memberKey: v.string(),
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
        kind: v.pipe(
          v.optional(v.string(), 'admin#directory#member'),
          v.description(
            'The type of the API resource. For Members resources, the value is `admin#directory#member`.',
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
    .output(MemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1Users: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          customFieldMask: v.string(),
          customer: v.string(),
          domain: v.string(),
          event: v.picklist(['add', 'delete', 'makeAdmin', 'undelete', 'update']),
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          orderBy: v.picklist(['email', 'familyName', 'givenName']),
          pageToken: v.string(),
          projection: v.picklist(['basic', 'custom', 'full']),
          query: v.string(),
          showDeleted: v.string(),
          sortOrder: v.picklist(['ASCENDING', 'DESCENDING']),
          viewType: v.picklist(['admin_view', 'domain_public']),
        }),
      ),
    )
    .output(UsersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1Users: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resolveConflictAccount: v.optional(v.boolean()),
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
        kind: v.pipe(
          v.optional(v.string(), 'admin#directory#user'),
          v.description(
            'Output only. The type of the API resource. For Users resources, the value is `admin#directory#user`.',
          ),
          v.metadata({ readOnly: true }),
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
        name: v.optional(
          v.pipe(
            UserNameSchema,
            v.description(
              'Holds the given and family names of the user, and the read-only `fullName` value. The maximum number of characters in the `givenName` and in the `familyName` values is 60. In addition, name values support unicode/UTF-8 characters, and can contain spaces, letters (a-z), numbers (0-9), dashes (-), forward slashes (/), and periods (.). For more information about character usage rules, see the [administration help center](https://support.google.com/a/answer/9193374). Maximum allowed data size for this field is 1KB.',
            ),
          ),
        ),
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
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1UsersWatch: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customFieldMask: v.optional(v.string()),
        customer: v.optional(v.string()),
        domain: v.optional(v.string()),
        event: v.optional(v.picklist(['add', 'delete', 'makeAdmin', 'undelete', 'update'])),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500))),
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
        kind: v.pipe(
          v.optional(v.string(), 'api#channel'),
          v.description(
            'Identifies this as a notification channel used to watch for changes to a resource, which is `api#channel`.',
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
    .output(ChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1UsersUserKey: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        userKey: v.string(),
        customFieldMask: v.optional(v.string()),
        projection: v.optional(v.picklist(['basic', 'custom', 'full'])),
        viewType: v.optional(v.picklist(['admin_view', 'domain_public'])),
      }),
    )
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminDirectoryV1UsersUserKey: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        userKey: v.string(),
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
        kind: v.pipe(
          v.optional(v.string(), 'admin#directory#user'),
          v.description(
            'Output only. The type of the API resource. For Users resources, the value is `admin#directory#user`.',
          ),
          v.metadata({ readOnly: true }),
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
        name: v.optional(
          v.pipe(
            UserNameSchema,
            v.description(
              'Holds the given and family names of the user, and the read-only `fullName` value. The maximum number of characters in the `givenName` and in the `familyName` values is 60. In addition, name values support unicode/UTF-8 characters, and can contain spaces, letters (a-z), numbers (0-9), dashes (-), forward slashes (/), and periods (.). For more information about character usage rules, see the [administration help center](https://support.google.com/a/answer/9193374). Maximum allowed data size for this field is 1KB.',
            ),
          ),
        ),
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
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1UsersUserKey: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        userKey: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminDirectoryV1UsersUserKey: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        userKey: v.string(),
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
        kind: v.pipe(
          v.optional(v.string(), 'admin#directory#user'),
          v.description(
            'Output only. The type of the API resource. For Users resources, the value is `admin#directory#user`.',
          ),
          v.metadata({ readOnly: true }),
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
        name: v.optional(
          v.pipe(
            UserNameSchema,
            v.description(
              'Holds the given and family names of the user, and the read-only `fullName` value. The maximum number of characters in the `givenName` and in the `familyName` values is 60. In addition, name values support unicode/UTF-8 characters, and can contain spaces, letters (a-z), numbers (0-9), dashes (-), forward slashes (/), and periods (.). For more information about character usage rules, see the [administration help center](https://support.google.com/a/answer/9193374). Maximum allowed data size for this field is 1KB.',
            ),
          ),
        ),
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
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1UsersUserKeyAliases: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        userKey: v.string(),
        event: v.optional(v.picklist(['add', 'delete'])),
      }),
    )
    .output(AliasesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1UsersUserKeyAliases: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        userKey: v.string(),
        alias: v.optional(v.string()),
        etag: v.optional(v.string()),
        id: v.optional(v.string()),
        kind: v.optional(v.string(), 'admin#directory#alias'),
        primaryEmail: v.optional(v.string()),
      }),
    )
    .output(AliasSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1UsersUserKeyAliasesWatch: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        userKey: v.string(),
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
        kind: v.pipe(
          v.optional(v.string(), 'api#channel'),
          v.description(
            'Identifies this as a notification channel used to watch for changes to a resource, which is `api#channel`.',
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
    .output(ChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1UsersUserKeyAliasesAlias: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        userKey: v.string(),
        alias: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1UsersUserKeyAsps: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        userKey: v.string(),
      }),
    )
    .output(AspsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1UsersUserKeyAspsCodeId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        userKey: v.string(),
        codeId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(AspSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1UsersUserKeyAspsCodeId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        userKey: v.string(),
        codeId: v.pipe(v.number(), v.integer()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1UsersUserKeyMakeAdmin: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        userKey: v.string(),
        status: v.optional(
          v.pipe(v.boolean(), v.description('Indicates the administrator status of the user.')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1UsersUserKeyPhotosThumbnail: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        userKey: v.string(),
      }),
    )
    .output(UserPhotoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminDirectoryV1UsersUserKeyPhotosThumbnail: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        userKey: v.string(),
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
        kind: v.pipe(
          v.optional(v.string(), 'admin#directory#user#photo'),
          v.description(
            'The type of the API resource. For Photo resources, this is `admin#directory#user#photo`.',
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
    .output(UserPhotoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1UsersUserKeyPhotosThumbnail: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        userKey: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminDirectoryV1UsersUserKeyPhotosThumbnail: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        userKey: v.string(),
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
        kind: v.pipe(
          v.optional(v.string(), 'admin#directory#user#photo'),
          v.description(
            'The type of the API resource. For Photo resources, this is `admin#directory#user#photo`.',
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
    .output(UserPhotoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1UsersUserKeySignOut: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        userKey: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1UsersUserKeyTokens: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        userKey: v.string(),
      }),
    )
    .output(TokensSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1UsersUserKeyTokensClientId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        userKey: v.string(),
        clientId: v.string(),
      }),
    )
    .output(TokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1UsersUserKeyTokensClientId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        userKey: v.string(),
        clientId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1UsersUserKeyTwoStepVerificationTurnOff: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        userKey: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1UsersUserKeyUndelete: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        userKey: v.string(),
        orgUnitPath: v.optional(v.pipe(v.string(), v.description('OrgUnit of User'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1UsersUserKeyVerificationCodes: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        userKey: v.string(),
      }),
    )
    .output(VerificationCodesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1UsersUserKeyVerificationCodesGenerate: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        userKey: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1UsersUserKeyVerificationCodesInvalidate: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        userKey: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1Name: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
      }),
    )
    .output(PrintServerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1Name: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminDirectoryV1Name: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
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
    .output(PrintServerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1ParentChromePrintServers: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        orgUnitId: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListPrintServersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1ParentChromePrintServers: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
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
    .output(PrintServerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1ParentChromePrintServersBatchCreatePrintServers: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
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
    .output(BatchCreatePrintServersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1ParentChromePrintServersBatchDeletePrintServers: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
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
    .output(BatchDeletePrintServersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1ParentChromePrinters: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        orgUnitId: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListPrintersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1ParentChromePrinters: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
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
    .output(PrinterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1ParentChromePrintersBatchCreatePrinters: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        requests: v.optional(
          v.pipe(
            v.array(CreatePrinterRequestSchema),
            v.description('A list of Printers to be created. Max 50 at a time.'),
          ),
        ),
      }),
    )
    .output(BatchCreatePrintersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1ParentChromePrintersBatchDeletePrinters: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        printerIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A list of Printer.id that should be deleted. Max 100 at a time.'),
          ),
        ),
      }),
    )
    .output(BatchDeletePrintersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1ParentChromePrintersListPrinterModels: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        filter: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListPrinterModelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1ChannelsStop: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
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
        kind: v.pipe(
          v.optional(v.string(), 'api#channel'),
          v.description(
            'Identifies this as a notification channel used to watch for changes to a resource, which is `api#channel`.',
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
