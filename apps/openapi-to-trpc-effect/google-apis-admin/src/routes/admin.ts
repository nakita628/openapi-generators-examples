import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customerId: Schema.String,
          includeChildOrgunits: Schema.optionalKey(Schema.Boolean),
          maxResults: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          orderBy: Schema.optionalKey(
            Schema.Literals([
              'annotatedLocation',
              'annotatedUser',
              'lastSync',
              'notes',
              'serialNumber',
              'status',
            ]),
          ),
          orgUnitPath: Schema.optionalKey(Schema.String),
          pageToken: Schema.optionalKey(Schema.String),
          projection: Schema.optionalKey(Schema.Literals(['BASIC', 'FULL'])),
          query: Schema.optionalKey(Schema.String),
          sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChromeOsDevicesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1CustomerCustomerIdDevicesChromeosMoveDevicesToOu: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customerId: Schema.String,
          orgUnitPath: Schema.String,
          deviceIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Chrome OS devices to be moved to OU',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customerId: Schema.String,
          deviceId: Schema.String,
          projection: Schema.optionalKey(Schema.Literals(['BASIC', 'FULL'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChromeOsDeviceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customerId: Schema.String,
          deviceId: Schema.String,
          projection: Schema.optionalKey(Schema.Literals(['BASIC', 'FULL'])),
          activeTimeRanges: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                activeTime: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt32()).annotate({
                    description: 'Duration of usage in milliseconds.',
                  }),
                ),
                date: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                  ).annotate({ description: 'Date of usage' }),
                ),
              }),
            ).annotate({ description: 'A list of active time ranges (Read-only).' }),
          ),
          annotatedAssetId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The asset identifier as noted by an administrator or specified during enrollment.',
            }),
          ),
          annotatedLocation: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The address or location of the device as noted by the administrator. Maximum length is `200` characters. Empty values are allowed.',
            }),
          ),
          annotatedUser: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The user of the device as noted by the administrator. Maximum length is 100 characters. Empty values are allowed.',
            }),
          ),
          autoUpdateExpiration: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '(Read-only) The timestamp after which the device will stop receiving Chrome updates or support',
            }),
          ),
          bootMode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The boot mode for the device. The possible values are: * `Verified`: The device is running a valid version of the Chrome OS. * `Dev`: The devices's developer hardware switch is enabled. When booted, the device has a command line shell. For an example of a developer switch, see the [Chromebook developer information](https://www.chromium.org/chromium-os/developer-information-for-chrome-os-devices/samsung-series-5-chromebook#TOC-Developer-switch).",
            }),
          ),
          cpuInfo: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                architecture: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The CPU architecture.' }),
                ),
                logicalCpus: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      cStates: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            displayName: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Name of the state.' }),
                            ),
                            sessionDuration: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'Time spent in the state since the last reboot.',
                              }),
                            ),
                          }).annotate({
                            description:
                              'Status of a single C-state. C-states are various modes the CPU can transition to in order to use more or less power.',
                          }),
                        ).annotate({
                          description:
                            'C-States indicate the power consumption state of the CPU. For more information look at documentation published by the CPU maker.',
                        }),
                      ),
                      currentScalingFrequencyKhz: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt32()).annotate({
                          description: 'Current frequency the CPU is running at.',
                        }),
                      ),
                      idleDuration: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Idle time since last boot.' }),
                      ),
                      maxScalingFrequencyKhz: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt32()).annotate({
                          description: 'Maximum frequency the CPU is allowed to run at, by policy.',
                        }),
                      ),
                    }).annotate({ description: 'Status of a single logical CPU.' }),
                  ).annotate({ description: 'Information for the Logical CPUs' }),
                ),
                maxClockSpeedKhz: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt32()).annotate({
                    description: 'The max CPU clock speed in kHz.',
                  }),
                ),
                model: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The CPU model name.' }),
                ),
              }).annotate({ description: 'CPU specs for a CPU.' }),
            ).annotate({ description: 'Information regarding CPU specs in the device.' }),
          ),
          cpuStatusReports: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                cpuTemperatureInfo: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      label: Schema.optionalKey(
                        Schema.String.annotate({ description: 'CPU label' }),
                      ),
                      temperature: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt32()).annotate({
                          description: 'Temperature in Celsius degrees.',
                        }),
                      ),
                    }),
                  ).annotate({ description: 'A list of CPU temperature samples.' }),
                ),
                cpuUtilizationPercentageInfo: Schema.optionalKey(
                  Schema.Array(Schema.Number.check(Schema.isInt32())),
                ),
                reportTime: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ description: 'Date and time the report was received.' }),
                ),
              }),
            ).annotate({ description: 'Reports of CPU utilization and temperature (Read-only)' }),
          ),
          deprovisionReason: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({ description: '(Read-only) Deprovision reason.' }),
          ),
          deviceFiles: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                createTime: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ description: 'Date and time the file was created' }),
                ),
                downloadUrl: Schema.optionalKey(
                  Schema.String.annotate({ description: 'File download URL' }),
                ),
                name: Schema.optionalKey(Schema.String.annotate({ description: 'File name' })),
                type: Schema.optionalKey(Schema.String.annotate({ description: 'File type' })),
              }),
            ).annotate({ description: 'A list of device files to download (Read-only)' }),
          ),
          deviceLicenseType: Schema.optionalKey(
            Schema.Literals([
              'deviceLicenseTypeUnspecified',
              'enterprise',
              'enterpriseUpgrade',
              'educationUpgrade',
              'education',
              'kioskUpgrade',
            ]).annotate({ description: 'Output only. Device license type.', readOnly: true }),
          ),
          diskVolumeReports: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                volumeInfo: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      storageFree: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Free disk space [in bytes]' }),
                      ),
                      storageTotal: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Total disk space [in bytes]' }),
                      ),
                      volumeId: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Volume id' }),
                      ),
                    }),
                  ).annotate({ description: 'Disk volumes' }),
                ),
              }),
            ).annotate({
              description: 'Reports of disk space and other info about mounted/connected volumes.',
            }),
          ),
          dockMacAddress: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '(Read-only) Built-in MAC address for the docking station that the device connected to. Factory sets Media access control address (MAC address) assigned for use by a dock. It is reserved specifically for MAC pass through device policy. The format is twelve (12) hexadecimal digits without any delimiter (uppercase letters). This is only relevant for some devices.',
            }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'ETag of the resource.' }),
          ),
          ethernetMacAddress: Schema.optionalKey(
            Schema.String.annotate({
              description: "The device's MAC address on the ethernet network interface.",
            }),
          ),
          ethernetMacAddress0: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '(Read-only) MAC address used by the Chromebook’s internal ethernet port, and for onboard network (ethernet) interface. The format is twelve (12) hexadecimal digits without any delimiter (uppercase letters). This is only relevant for some devices.',
            }),
          ),
          firmwareVersion: Schema.optionalKey(
            Schema.String.annotate({ description: "The Chrome device's firmware version." }),
          ),
          firstEnrollmentTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Date and time for the first time the device was enrolled.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('admin#directory#chromeosdevice')),
          ).annotate({
            description:
              'The type of resource. For the Chromeosdevices resource, the value is `admin#directory#chromeosdevice`.',
          }),
          lastDeprovisionTimestamp: Schema.optionalKey(
            Schema.String.annotate({
              description: '(Read-only) Date and time for the last deprovision of the device.',
            }),
          ),
          lastEnrollmentTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Date and time the device was last enrolled (Read-only)' }),
          ),
          lastKnownNetwork: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                ipAddress: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The IP address.' }),
                ),
                wanIpAddress: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The WAN IP address.' }),
                ),
              }).annotate({ description: 'Information for an ip address.' }),
            ).annotate({ description: 'Contains last known network (Read-only)' }),
          ),
          lastSync: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'Date and time the device was last synchronized with the policy settings in the G Suite administrator control panel (Read-only)',
            }),
          ),
          macAddress: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The device's wireless MAC address. If the device does not have this information, it is not included in the response.",
            }),
          ),
          manufactureDate: Schema.optionalKey(
            Schema.String.annotate({
              description: '(Read-only) The date the device was manufactured in yyyy-mm-dd format.',
            }),
          ),
          meid: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The Mobile Equipment Identifier (MEID) or the International Mobile Equipment Identity (IMEI) for the 3G mobile card in a mobile device. A MEID/IMEI is typically used when adding a device to a wireless carrier's post-pay service plan. If the device does not have this information, this property is not included in the response. For more information on how to export a MEID/IMEI list, see the [Developer's Guide](/admin-sdk/directory/v1/guides/manage-chrome-devices.html#export_meid).",
            }),
          ),
          model: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The device's model information. If the device does not have this information, this property is not included in the response.",
            }),
          ),
          notes: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Notes about this device added by the administrator. This property can be [searched](https://support.google.com/chrome/a/answer/1698333) with the [list](/admin-sdk/directory/v1/reference/chromeosdevices/list) method's `query` parameter. Maximum length is 500 characters. Empty values are allowed.",
            }),
          ),
          orderNumber: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The device's order number. Only devices directly purchased from Google have an order number.",
            }),
          ),
          orgUnitId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The unique ID of the organizational unit. orgUnitPath is the human readable version of orgUnitId. While orgUnitPath may change by renaming an organizational unit within the path, orgUnitId is unchangeable for one organizational unit. This property can be [updated](/admin-sdk/directory/v1/guides/manage-chrome-devices#move_chrome_devices_to_ou) using the API. For more information about how to create an organizational structure for your device, see the [administration help center](https://support.google.com/a/answer/182433).',
            }),
          ),
          orgUnitPath: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The full parent path with the organizational unit's name associated with the device. Path names are case insensitive. If the parent organizational unit is the top-level organization, it is represented as a forward slash, `/`. This property can be [updated](/admin-sdk/directory/v1/guides/manage-chrome-devices#move_chrome_devices_to_ou) using the API. For more information about how to create an organizational structure for your device, see the [administration help center](https://support.google.com/a/answer/182433).",
            }),
          ),
          osUpdateStatus: Schema.optionalKey(
            OsUpdateStatusSchema.annotate({
              description: 'The status of the OS updates for the device.',
            }),
          ),
          osVersion: Schema.optionalKey(
            Schema.String.annotate({
              description: "The Chrome device's operating system version.",
            }),
          ),
          platformVersion: Schema.optionalKey(
            Schema.String.annotate({ description: "The Chrome device's platform version." }),
          ),
          recentUsers: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                email: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      "The user's email address. This is only present if the user type is `USER_TYPE_MANAGED`.",
                  }),
                ),
                type: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The type of the user.' }),
                ),
              }).annotate({
                description:
                  'A list of recent device users, in descending order, by last login time.',
              }),
            ).annotate({
              description:
                'A list of recent device users, in descending order, by last login time.',
            }),
          ),
          screenshotFiles: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                createTime: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ description: 'Date and time the file was created' }),
                ),
                downloadUrl: Schema.optionalKey(
                  Schema.String.annotate({ description: 'File download URL' }),
                ),
                name: Schema.optionalKey(Schema.String.annotate({ description: 'File name' })),
                type: Schema.optionalKey(Schema.String.annotate({ description: 'File type' })),
              }),
            ).annotate({
              description:
                'A list of screenshot files to download. Type is always "SCREENSHOT_FILE". (Read-only)',
            }),
          ),
          serialNumber: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The Chrome device serial number entered when the device was enabled. This value is the same as the Admin console's *Serial Number* in the *Chrome OS Devices* tab.",
            }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({ description: 'The status of the device.' }),
          ),
          supportEndDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Final date the device will be supported (Read-only)' }),
          ),
          systemRamFreeReports: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                reportTime: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ description: 'Date and time the report was received.' }),
                ),
                systemRamFreeInfo: Schema.optionalKey(Schema.Array(Schema.String)),
              }),
            ).annotate({ description: 'Reports of amounts of available RAM memory (Read-only)' }),
          ),
          systemRamTotal: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Total RAM on the device [in bytes] (Read-only)',
            }),
          ),
          tpmVersionInfo: Schema.optionalKey(
            Schema.Struct({
              family: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'TPM family. We use the TPM 2.0 style encoding, e.g.: TPM 1.2: "1.2" -> 312e3200 TPM 2.0: "2.0" -> 322e3000',
                }),
              ),
              firmwareVersion: Schema.optionalKey(
                Schema.String.annotate({ description: 'TPM firmware version.' }),
              ),
              manufacturer: Schema.optionalKey(
                Schema.String.annotate({ description: 'TPM manufacturer code.' }),
              ),
              specLevel: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'TPM specification level. See Library Specification for TPM 2.0 and Main Specification for TPM 1.2.',
                }),
              ),
              tpmModel: Schema.optionalKey(
                Schema.String.annotate({ description: 'TPM model number.' }),
              ),
              vendorSpecific: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Vendor-specific information such as Vendor ID.',
                }),
              ),
            }).annotate({ description: 'Trusted Platform Module (TPM) (Read-only)' }),
          ),
          willAutoRenew: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Determines if the device will auto renew its support after the support end date. This is a read-only property.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChromeOsDeviceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customerId: Schema.String,
          deviceId: Schema.String,
          projection: Schema.optionalKey(Schema.Literals(['BASIC', 'FULL'])),
          activeTimeRanges: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                activeTime: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt32()).annotate({
                    description: 'Duration of usage in milliseconds.',
                  }),
                ),
                date: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                  ).annotate({ description: 'Date of usage' }),
                ),
              }),
            ).annotate({ description: 'A list of active time ranges (Read-only).' }),
          ),
          annotatedAssetId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The asset identifier as noted by an administrator or specified during enrollment.',
            }),
          ),
          annotatedLocation: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The address or location of the device as noted by the administrator. Maximum length is `200` characters. Empty values are allowed.',
            }),
          ),
          annotatedUser: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The user of the device as noted by the administrator. Maximum length is 100 characters. Empty values are allowed.',
            }),
          ),
          autoUpdateExpiration: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '(Read-only) The timestamp after which the device will stop receiving Chrome updates or support',
            }),
          ),
          bootMode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The boot mode for the device. The possible values are: * `Verified`: The device is running a valid version of the Chrome OS. * `Dev`: The devices's developer hardware switch is enabled. When booted, the device has a command line shell. For an example of a developer switch, see the [Chromebook developer information](https://www.chromium.org/chromium-os/developer-information-for-chrome-os-devices/samsung-series-5-chromebook#TOC-Developer-switch).",
            }),
          ),
          cpuInfo: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                architecture: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The CPU architecture.' }),
                ),
                logicalCpus: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      cStates: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            displayName: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Name of the state.' }),
                            ),
                            sessionDuration: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'Time spent in the state since the last reboot.',
                              }),
                            ),
                          }).annotate({
                            description:
                              'Status of a single C-state. C-states are various modes the CPU can transition to in order to use more or less power.',
                          }),
                        ).annotate({
                          description:
                            'C-States indicate the power consumption state of the CPU. For more information look at documentation published by the CPU maker.',
                        }),
                      ),
                      currentScalingFrequencyKhz: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt32()).annotate({
                          description: 'Current frequency the CPU is running at.',
                        }),
                      ),
                      idleDuration: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Idle time since last boot.' }),
                      ),
                      maxScalingFrequencyKhz: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt32()).annotate({
                          description: 'Maximum frequency the CPU is allowed to run at, by policy.',
                        }),
                      ),
                    }).annotate({ description: 'Status of a single logical CPU.' }),
                  ).annotate({ description: 'Information for the Logical CPUs' }),
                ),
                maxClockSpeedKhz: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt32()).annotate({
                    description: 'The max CPU clock speed in kHz.',
                  }),
                ),
                model: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The CPU model name.' }),
                ),
              }).annotate({ description: 'CPU specs for a CPU.' }),
            ).annotate({ description: 'Information regarding CPU specs in the device.' }),
          ),
          cpuStatusReports: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                cpuTemperatureInfo: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      label: Schema.optionalKey(
                        Schema.String.annotate({ description: 'CPU label' }),
                      ),
                      temperature: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt32()).annotate({
                          description: 'Temperature in Celsius degrees.',
                        }),
                      ),
                    }),
                  ).annotate({ description: 'A list of CPU temperature samples.' }),
                ),
                cpuUtilizationPercentageInfo: Schema.optionalKey(
                  Schema.Array(Schema.Number.check(Schema.isInt32())),
                ),
                reportTime: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ description: 'Date and time the report was received.' }),
                ),
              }),
            ).annotate({ description: 'Reports of CPU utilization and temperature (Read-only)' }),
          ),
          deprovisionReason: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({ description: '(Read-only) Deprovision reason.' }),
          ),
          deviceFiles: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                createTime: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ description: 'Date and time the file was created' }),
                ),
                downloadUrl: Schema.optionalKey(
                  Schema.String.annotate({ description: 'File download URL' }),
                ),
                name: Schema.optionalKey(Schema.String.annotate({ description: 'File name' })),
                type: Schema.optionalKey(Schema.String.annotate({ description: 'File type' })),
              }),
            ).annotate({ description: 'A list of device files to download (Read-only)' }),
          ),
          deviceLicenseType: Schema.optionalKey(
            Schema.Literals([
              'deviceLicenseTypeUnspecified',
              'enterprise',
              'enterpriseUpgrade',
              'educationUpgrade',
              'education',
              'kioskUpgrade',
            ]).annotate({ description: 'Output only. Device license type.', readOnly: true }),
          ),
          diskVolumeReports: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                volumeInfo: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      storageFree: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Free disk space [in bytes]' }),
                      ),
                      storageTotal: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Total disk space [in bytes]' }),
                      ),
                      volumeId: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Volume id' }),
                      ),
                    }),
                  ).annotate({ description: 'Disk volumes' }),
                ),
              }),
            ).annotate({
              description: 'Reports of disk space and other info about mounted/connected volumes.',
            }),
          ),
          dockMacAddress: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '(Read-only) Built-in MAC address for the docking station that the device connected to. Factory sets Media access control address (MAC address) assigned for use by a dock. It is reserved specifically for MAC pass through device policy. The format is twelve (12) hexadecimal digits without any delimiter (uppercase letters). This is only relevant for some devices.',
            }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'ETag of the resource.' }),
          ),
          ethernetMacAddress: Schema.optionalKey(
            Schema.String.annotate({
              description: "The device's MAC address on the ethernet network interface.",
            }),
          ),
          ethernetMacAddress0: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '(Read-only) MAC address used by the Chromebook’s internal ethernet port, and for onboard network (ethernet) interface. The format is twelve (12) hexadecimal digits without any delimiter (uppercase letters). This is only relevant for some devices.',
            }),
          ),
          firmwareVersion: Schema.optionalKey(
            Schema.String.annotate({ description: "The Chrome device's firmware version." }),
          ),
          firstEnrollmentTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Date and time for the first time the device was enrolled.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('admin#directory#chromeosdevice')),
          ).annotate({
            description:
              'The type of resource. For the Chromeosdevices resource, the value is `admin#directory#chromeosdevice`.',
          }),
          lastDeprovisionTimestamp: Schema.optionalKey(
            Schema.String.annotate({
              description: '(Read-only) Date and time for the last deprovision of the device.',
            }),
          ),
          lastEnrollmentTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Date and time the device was last enrolled (Read-only)' }),
          ),
          lastKnownNetwork: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                ipAddress: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The IP address.' }),
                ),
                wanIpAddress: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The WAN IP address.' }),
                ),
              }).annotate({ description: 'Information for an ip address.' }),
            ).annotate({ description: 'Contains last known network (Read-only)' }),
          ),
          lastSync: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'Date and time the device was last synchronized with the policy settings in the G Suite administrator control panel (Read-only)',
            }),
          ),
          macAddress: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The device's wireless MAC address. If the device does not have this information, it is not included in the response.",
            }),
          ),
          manufactureDate: Schema.optionalKey(
            Schema.String.annotate({
              description: '(Read-only) The date the device was manufactured in yyyy-mm-dd format.',
            }),
          ),
          meid: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The Mobile Equipment Identifier (MEID) or the International Mobile Equipment Identity (IMEI) for the 3G mobile card in a mobile device. A MEID/IMEI is typically used when adding a device to a wireless carrier's post-pay service plan. If the device does not have this information, this property is not included in the response. For more information on how to export a MEID/IMEI list, see the [Developer's Guide](/admin-sdk/directory/v1/guides/manage-chrome-devices.html#export_meid).",
            }),
          ),
          model: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The device's model information. If the device does not have this information, this property is not included in the response.",
            }),
          ),
          notes: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Notes about this device added by the administrator. This property can be [searched](https://support.google.com/chrome/a/answer/1698333) with the [list](/admin-sdk/directory/v1/reference/chromeosdevices/list) method's `query` parameter. Maximum length is 500 characters. Empty values are allowed.",
            }),
          ),
          orderNumber: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The device's order number. Only devices directly purchased from Google have an order number.",
            }),
          ),
          orgUnitId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The unique ID of the organizational unit. orgUnitPath is the human readable version of orgUnitId. While orgUnitPath may change by renaming an organizational unit within the path, orgUnitId is unchangeable for one organizational unit. This property can be [updated](/admin-sdk/directory/v1/guides/manage-chrome-devices#move_chrome_devices_to_ou) using the API. For more information about how to create an organizational structure for your device, see the [administration help center](https://support.google.com/a/answer/182433).',
            }),
          ),
          orgUnitPath: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The full parent path with the organizational unit's name associated with the device. Path names are case insensitive. If the parent organizational unit is the top-level organization, it is represented as a forward slash, `/`. This property can be [updated](/admin-sdk/directory/v1/guides/manage-chrome-devices#move_chrome_devices_to_ou) using the API. For more information about how to create an organizational structure for your device, see the [administration help center](https://support.google.com/a/answer/182433).",
            }),
          ),
          osUpdateStatus: Schema.optionalKey(
            OsUpdateStatusSchema.annotate({
              description: 'The status of the OS updates for the device.',
            }),
          ),
          osVersion: Schema.optionalKey(
            Schema.String.annotate({
              description: "The Chrome device's operating system version.",
            }),
          ),
          platformVersion: Schema.optionalKey(
            Schema.String.annotate({ description: "The Chrome device's platform version." }),
          ),
          recentUsers: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                email: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      "The user's email address. This is only present if the user type is `USER_TYPE_MANAGED`.",
                  }),
                ),
                type: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The type of the user.' }),
                ),
              }).annotate({
                description:
                  'A list of recent device users, in descending order, by last login time.',
              }),
            ).annotate({
              description:
                'A list of recent device users, in descending order, by last login time.',
            }),
          ),
          screenshotFiles: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                createTime: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ description: 'Date and time the file was created' }),
                ),
                downloadUrl: Schema.optionalKey(
                  Schema.String.annotate({ description: 'File download URL' }),
                ),
                name: Schema.optionalKey(Schema.String.annotate({ description: 'File name' })),
                type: Schema.optionalKey(Schema.String.annotate({ description: 'File type' })),
              }),
            ).annotate({
              description:
                'A list of screenshot files to download. Type is always "SCREENSHOT_FILE". (Read-only)',
            }),
          ),
          serialNumber: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The Chrome device serial number entered when the device was enabled. This value is the same as the Admin console's *Serial Number* in the *Chrome OS Devices* tab.",
            }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({ description: 'The status of the device.' }),
          ),
          supportEndDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Final date the device will be supported (Read-only)' }),
          ),
          systemRamFreeReports: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                reportTime: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ description: 'Date and time the report was received.' }),
                ),
                systemRamFreeInfo: Schema.optionalKey(Schema.Array(Schema.String)),
              }),
            ).annotate({ description: 'Reports of amounts of available RAM memory (Read-only)' }),
          ),
          systemRamTotal: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Total RAM on the device [in bytes] (Read-only)',
            }),
          ),
          tpmVersionInfo: Schema.optionalKey(
            Schema.Struct({
              family: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'TPM family. We use the TPM 2.0 style encoding, e.g.: TPM 1.2: "1.2" -> 312e3200 TPM 2.0: "2.0" -> 322e3000',
                }),
              ),
              firmwareVersion: Schema.optionalKey(
                Schema.String.annotate({ description: 'TPM firmware version.' }),
              ),
              manufacturer: Schema.optionalKey(
                Schema.String.annotate({ description: 'TPM manufacturer code.' }),
              ),
              specLevel: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'TPM specification level. See Library Specification for TPM 2.0 and Main Specification for TPM 1.2.',
                }),
              ),
              tpmModel: Schema.optionalKey(
                Schema.String.annotate({ description: 'TPM model number.' }),
              ),
              vendorSpecific: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Vendor-specific information such as Vendor ID.',
                }),
              ),
            }).annotate({ description: 'Trusted Platform Module (TPM) (Read-only)' }),
          ),
          willAutoRenew: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Determines if the device will auto renew its support after the support end date. This is a read-only property.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChromeOsDeviceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdCommandsCommandId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customerId: Schema.String,
          deviceId: Schema.String,
          commandId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DirectoryChromeosdevicesCommandSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1CustomerCustomerIdDevicesChromeosDeviceIdIssueCommand: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customerId: Schema.String,
          deviceId: Schema.String,
          commandType: Schema.optionalKey(
            Schema.Literals([
              'COMMAND_TYPE_UNSPECIFIED',
              'REBOOT',
              'TAKE_A_SCREENSHOT',
              'SET_VOLUME',
              'WIPE_USERS',
              'REMOTE_POWERWASH',
              'DEVICE_START_CRD_SESSION',
              'CAPTURE_LOGS',
              'FETCH_SUPPORT_PACKET',
            ]).annotate({ description: 'The type of command.' }),
          ),
          payload: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The payload for the command, provide it only if command supports it. The following commands support adding payload: * `SET_VOLUME`: Payload is a stringified JSON object in the form: { "volume": 50 }. The volume has to be an integer in the range [0,100]. * `DEVICE_START_CRD_SESSION`: Payload is optionally a stringified JSON object in the form: { "ackedUserPresence": true }. `ackedUserPresence` is a boolean. By default, `ackedUserPresence` is set to `false`. To start a Chrome Remote Desktop session for an active device, set `ackedUserPresence` to `true`. * `REBOOT`: Payload is a stringified JSON object in the form: { "user_session_delay_seconds": 300 }. The delay has to be in the range [0, 300]. * `FETCH_SUPPORT_PACKET`: Payload is optionally a stringified JSON object in the form: {"supportPacketDetails":{ "issueCaseId": optional_support_case_id_string, "issueDescription": optional_issue_description_string, "requestedDataCollectors": []}} The list of available `data_collector_enums` are as following: Chrome System Information (1), Crash IDs (2), Memory Details (3), UI Hierarchy (4), Additional ChromeOS Platform Logs (5), Device Event (6), Intel WiFi NICs Debug Dump (7), Touch Events (8), Lacros (9), Lacros System Information (10), ChromeOS Flex Logs (11), DBus Details (12), ChromeOS Network Routes (13), ChromeOS Shill (Connection Manager) Logs (14), Policies (15), ChromeOS System State and Logs (16), ChromeOS System Logs (17), ChromeOS Chrome User Logs (18), ChromeOS Bluetooth (19), ChromeOS Connected Input Devices (20), ChromeOS Traffic Counters (21), ChromeOS Virtual Keyboard (22), ChromeOS Network Health (23). See more details in [help article](https://support.google.com/chrome/a?p=remote-log).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DirectoryChromeosdevicesIssueCommandResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1CustomerCustomerIdDevicesChromeosResourceIdAction: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customerId: Schema.String,
          resourceId: Schema.String,
          action: Schema.optionalKey(
            Schema.String.annotate({ description: 'Action to be taken on the Chrome OS device.' }),
          ),
          deprovisionReason: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Only used when the action is `deprovision`. With the `deprovision` action, this field is required. *Note*: The deprovision reason is audited because it might have implications on licenses for perpetual subscription customers.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1CustomerCustomerIdDevicesChromeosBatchChangeStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customerId: Schema.String,
          changeChromeOsDeviceStatusAction: Schema.optionalKey(
            Schema.Literals([
              'CHANGE_CHROME_OS_DEVICE_STATUS_ACTION_UNSPECIFIED',
              'CHANGE_CHROME_OS_DEVICE_STATUS_ACTION_DEPROVISION',
              'CHANGE_CHROME_OS_DEVICE_STATUS_ACTION_DISABLE',
              'CHANGE_CHROME_OS_DEVICE_STATUS_ACTION_REENABLE',
            ]).annotate({
              description:
                'Required. The action to take on the ChromeOS device in order to change its status.',
            }),
          ),
          deprovisionReason: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({
              description:
                "Optional. The reason behind a device deprovision. Must be provided if 'changeChromeOsDeviceStatusAction' is set to 'CHANGE_CHROME_OS_DEVICE_STATUS_ACTION_DEPROVISION'. Otherwise, omit this field.",
            }),
          ),
          deviceIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Required. List of the IDs of the ChromeOS devices to change. Maximum 50.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchChangeChromeOsDeviceStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerIdDevicesMobile: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customerId: Schema.String,
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          orderBy: Schema.optionalKey(
            Schema.Literals([
              'deviceId',
              'email',
              'lastSync',
              'model',
              'name',
              'os',
              'status',
              'type',
            ]),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          projection: Schema.optionalKey(Schema.Literals(['BASIC', 'FULL'])),
          query: Schema.optionalKey(Schema.String),
          sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MobileDevicesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerIdDevicesMobileResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customerId: Schema.String,
          resourceId: Schema.String,
          projection: Schema.optionalKey(Schema.Literals(['BASIC', 'FULL'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MobileDeviceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1CustomerCustomerIdDevicesMobileResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customerId: Schema.String,
          resourceId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1CustomerCustomerIdDevicesMobileResourceIdAction: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customerId: Schema.String,
          resourceId: Schema.String,
          action: Schema.optionalKey(
            Schema.String.annotate({ description: 'The action to be performed on the device.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerIdOrgunits: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customerId: Schema.String,
          orgUnitPath: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.Literals(['all', 'children', 'allIncludingParent'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrgUnitsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1CustomerCustomerIdOrgunits: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customerId: Schema.String,
          blockInheritance: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Determines if a sub-organizational unit can inherit the settings of the parent organization. The default value is `false`, meaning a sub-organizational unit inherits the settings of the nearest parent organizational unit. This field is deprecated. Setting it to `true` is no longer supported and can have _unintended consequences_. For more information about inheritance and users in an organization structure, see the [administration help center](https://support.google.com/a/answer/4352075).',
              jsonSchemaDeprecated: true,
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Description of the organizational unit.' }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'ETag of the resource.' }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('admin#directory#orgUnit')),
          ).annotate({
            description:
              'The type of the API resource. For Orgunits resources, the value is `admin#directory#orgUnit`.',
          }),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The organizational unit's path name. For example, an organizational unit's name within the /corp/support/sales_support parent path is sales_support. Required.",
            }),
          ),
          orgUnitId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The unique ID of the organizational unit.' }),
          ),
          orgUnitPath: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The full path to the organizational unit. The `orgUnitPath` is a derived property. When listed, it is derived from `parentOrgunitPath` and organizational unit's `name`. For example, for an organizational unit named 'apps' under parent organization '/engineering', the orgUnitPath is '/engineering/apps'. In order to edit an `orgUnitPath`, either update the name of the organization or the `parentOrgunitPath`. A user's organizational unit determines which Google Workspace services the user has access to. If the user is moved to a new organization, the user's access changes. For more information about organization structures, see the [administration help center](https://support.google.com/a/answer/4352075). For more information about moving a user to a different organization, see [Update a user](/admin-sdk/directory/v1/guides/manage-users.html#update_user).",
            }),
          ),
          parentOrgUnitId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The unique ID of the parent organizational unit. Required, unless `parentOrgUnitPath` is set.',
            }),
          ),
          parentOrgUnitPath: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The organizational unit's parent path. For example, /corp/sales is the parent path for /corp/sales/sales_support organizational unit. Required, unless `parentOrgUnitId` is set.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrgUnitSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customerId: Schema.String,
          orgUnitPath: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrgUnitSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customerId: Schema.String,
          orgUnitPath: Schema.String,
          blockInheritance: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Determines if a sub-organizational unit can inherit the settings of the parent organization. The default value is `false`, meaning a sub-organizational unit inherits the settings of the nearest parent organizational unit. This field is deprecated. Setting it to `true` is no longer supported and can have _unintended consequences_. For more information about inheritance and users in an organization structure, see the [administration help center](https://support.google.com/a/answer/4352075).',
              jsonSchemaDeprecated: true,
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Description of the organizational unit.' }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'ETag of the resource.' }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('admin#directory#orgUnit')),
          ).annotate({
            description:
              'The type of the API resource. For Orgunits resources, the value is `admin#directory#orgUnit`.',
          }),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The organizational unit's path name. For example, an organizational unit's name within the /corp/support/sales_support parent path is sales_support. Required.",
            }),
          ),
          orgUnitId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The unique ID of the organizational unit.' }),
          ),
          parentOrgUnitId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The unique ID of the parent organizational unit. Required, unless `parentOrgUnitPath` is set.',
            }),
          ),
          parentOrgUnitPath: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The organizational unit's parent path. For example, /corp/sales is the parent path for /corp/sales/sales_support organizational unit. Required, unless `parentOrgUnitId` is set.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrgUnitSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customerId: Schema.String,
          orgUnitPath: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminDirectoryV1CustomerCustomerIdOrgunitsOrgUnitPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customerId: Schema.String,
          orgUnitPath: Schema.String,
          blockInheritance: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Determines if a sub-organizational unit can inherit the settings of the parent organization. The default value is `false`, meaning a sub-organizational unit inherits the settings of the nearest parent organizational unit. This field is deprecated. Setting it to `true` is no longer supported and can have _unintended consequences_. For more information about inheritance and users in an organization structure, see the [administration help center](https://support.google.com/a/answer/4352075).',
              jsonSchemaDeprecated: true,
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Description of the organizational unit.' }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'ETag of the resource.' }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('admin#directory#orgUnit')),
          ).annotate({
            description:
              'The type of the API resource. For Orgunits resources, the value is `admin#directory#orgUnit`.',
          }),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The organizational unit's path name. For example, an organizational unit's name within the /corp/support/sales_support parent path is sales_support. Required.",
            }),
          ),
          orgUnitId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The unique ID of the organizational unit.' }),
          ),
          parentOrgUnitId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The unique ID of the parent organizational unit. Required, unless `parentOrgUnitPath` is set.',
            }),
          ),
          parentOrgUnitPath: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The organizational unit's parent path. For example, /corp/sales is the parent path for /corp/sales/sales_support organizational unit. Required, unless `parentOrgUnitId` is set.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrgUnitSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerIdSchemas: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customerId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SchemasSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1CustomerCustomerIdSchemas: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customerId: Schema.String,
          displayName: Schema.optionalKey(
            Schema.String.annotate({ description: 'Display name for the schema.' }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ETag of the resource.' }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('admin#directory#schema')),
          ).annotate({ description: 'Kind of resource this is.' }),
          schemaId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The unique identifier of the schema (Read-only)',
            }),
          ),
          schemaName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The schema's name. Each `schema_name` must be unique within a customer. Reusing a name results in a `409: Entity already exists` error.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerIdSchemasSchemaKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customerId: Schema.String,
          schemaKey: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminDirectoryV1CustomerCustomerIdSchemasSchemaKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customerId: Schema.String,
          schemaKey: Schema.String,
          displayName: Schema.optionalKey(
            Schema.String.annotate({ description: 'Display name for the schema.' }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ETag of the resource.' }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('admin#directory#schema')),
          ).annotate({ description: 'Kind of resource this is.' }),
          schemaId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The unique identifier of the schema (Read-only)',
            }),
          ),
          schemaName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The schema's name. Each `schema_name` must be unique within a customer. Reusing a name results in a `409: Entity already exists` error.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1CustomerCustomerIdSchemasSchemaKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customerId: Schema.String,
          schemaKey: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminDirectoryV1CustomerCustomerIdSchemasSchemaKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customerId: Schema.String,
          schemaKey: Schema.String,
          displayName: Schema.optionalKey(
            Schema.String.annotate({ description: 'Display name for the schema.' }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ETag of the resource.' }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('admin#directory#schema')),
          ).annotate({ description: 'Kind of resource this is.' }),
          schemaId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The unique identifier of the schema (Read-only)',
            }),
          ),
          schemaName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The schema's name. Each `schema_name` must be unique within a customer. Reusing a name results in a `409: Entity already exists` error.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerDomainaliases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customer: Schema.String,
          parentDomainName: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DomainAliasesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1CustomerCustomerDomainaliases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customer: Schema.String,
          creationTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The creation time of the domain alias. (Read-only).',
            }),
          ),
          domainAliasName: Schema.optionalKey(
            Schema.String.annotate({ description: 'The domain alias name.' }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'ETag of the resource.' }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('admin#directory#domainAlias')),
          ).annotate({ description: 'Kind of resource this is.' }),
          parentDomainName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The parent domain name that the domain alias is associated with. This can either be a primary or secondary domain name within a customer.',
            }),
          ),
          verified: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates the verification state of a domain alias. (Read-only)',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DomainAliasSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerDomainaliasesDomainAliasName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customer: Schema.String,
          domainAliasName: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DomainAliasSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1CustomerCustomerDomainaliasesDomainAliasName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customer: Schema.String,
          domainAliasName: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerDomains: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customer: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Domains2Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1CustomerCustomerDomains: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customer: Schema.String,
          creationTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Creation time of the domain. Expressed in [Unix time](https://en.wikipedia.org/wiki/Epoch_time) format. (Read-only).',
            }),
          ),
          domainAliases: Schema.optionalKey(
            Schema.Array(DomainAliasSchema).annotate({
              description: 'A list of domain alias objects. (Read-only)',
            }),
          ),
          domainName: Schema.optionalKey(
            Schema.String.annotate({ description: 'The domain name of the customer.' }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'ETag of the resource.' }),
          ),
          isPrimary: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates if the domain is a primary domain (Read-only).',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('admin#directory#domain')),
          ).annotate({ description: 'Kind of resource this is.' }),
          verified: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates the verification state of a domain. (Read-only).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DomainsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerDomainsDomainName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customer: Schema.String,
          domainName: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DomainsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1CustomerCustomerDomainsDomainName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customer: Schema.String,
          domainName: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerResourcesBuildings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customer: Schema.String,
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(500),
            ),
          ),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BuildingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1CustomerCustomerResourcesBuildings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customer: Schema.String,
          coordinatesSource: Schema.optionalKey(
            Schema.Literals(['CLIENT_SPECIFIED', 'RESOLVED_FROM_ADDRESS', 'SOURCE_UNSPECIFIED']),
          ),
          address: Schema.optionalKey(
            BuildingAddressSchema.annotate({
              description:
                'The postal address of the building. See [`PostalAddress`](/my-business/reference/rest/v4/PostalAddress) for details. Note that only a single address line and region code are required.',
            }),
          ),
          buildingId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Unique identifier for the building. The maximum length is 100 characters.',
            }),
          ),
          buildingName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The building name as seen by users in Calendar. Must be unique for the customer. For example, "NYC-CHEL". The maximum length is 100 characters.',
            }),
          ),
          coordinates: Schema.optionalKey(
            BuildingCoordinatesSchema.annotate({
              description:
                'The geographic coordinates of the center of the building, expressed as latitude and longitude in decimal degrees.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A brief description of the building. For example, "Chelsea Market".',
            }),
          ),
          etags: Schema.optionalKey(
            Schema.String.annotate({ description: 'ETag of the resource.' }),
          ),
          floorNames: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The display names for all floors in this building. The floors are expected to be sorted in ascending order, from lowest floor to highest floor. For example, ["B2", "B1", "L", "1", "2", "2M", "3", "PH"] Must contain at least one entry.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed('admin#directory#resources#buildings#Building'),
            ),
          ).annotate({ description: 'Kind of resource this is.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BuildingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customer: Schema.String,
          buildingId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BuildingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customer: Schema.String,
          buildingId: Schema.String,
          coordinatesSource: Schema.optionalKey(
            Schema.Literals(['CLIENT_SPECIFIED', 'RESOLVED_FROM_ADDRESS', 'SOURCE_UNSPECIFIED']),
          ),
          address: Schema.optionalKey(
            BuildingAddressSchema.annotate({
              description:
                'The postal address of the building. See [`PostalAddress`](/my-business/reference/rest/v4/PostalAddress) for details. Note that only a single address line and region code are required.',
            }),
          ),
          buildingName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The building name as seen by users in Calendar. Must be unique for the customer. For example, "NYC-CHEL". The maximum length is 100 characters.',
            }),
          ),
          coordinates: Schema.optionalKey(
            BuildingCoordinatesSchema.annotate({
              description:
                'The geographic coordinates of the center of the building, expressed as latitude and longitude in decimal degrees.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A brief description of the building. For example, "Chelsea Market".',
            }),
          ),
          etags: Schema.optionalKey(
            Schema.String.annotate({ description: 'ETag of the resource.' }),
          ),
          floorNames: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The display names for all floors in this building. The floors are expected to be sorted in ascending order, from lowest floor to highest floor. For example, ["B2", "B1", "L", "1", "2", "2M", "3", "PH"] Must contain at least one entry.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed('admin#directory#resources#buildings#Building'),
            ),
          ).annotate({ description: 'Kind of resource this is.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BuildingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customer: Schema.String,
          buildingId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminDirectoryV1CustomerCustomerResourcesBuildingsBuildingId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customer: Schema.String,
          buildingId: Schema.String,
          coordinatesSource: Schema.optionalKey(
            Schema.Literals(['CLIENT_SPECIFIED', 'RESOLVED_FROM_ADDRESS', 'SOURCE_UNSPECIFIED']),
          ),
          address: Schema.optionalKey(
            BuildingAddressSchema.annotate({
              description:
                'The postal address of the building. See [`PostalAddress`](/my-business/reference/rest/v4/PostalAddress) for details. Note that only a single address line and region code are required.',
            }),
          ),
          buildingName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The building name as seen by users in Calendar. Must be unique for the customer. For example, "NYC-CHEL". The maximum length is 100 characters.',
            }),
          ),
          coordinates: Schema.optionalKey(
            BuildingCoordinatesSchema.annotate({
              description:
                'The geographic coordinates of the center of the building, expressed as latitude and longitude in decimal degrees.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A brief description of the building. For example, "Chelsea Market".',
            }),
          ),
          etags: Schema.optionalKey(
            Schema.String.annotate({ description: 'ETag of the resource.' }),
          ),
          floorNames: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The display names for all floors in this building. The floors are expected to be sorted in ascending order, from lowest floor to highest floor. For example, ["B2", "B1", "L", "1", "2", "2M", "3", "PH"] Must contain at least one entry.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed('admin#directory#resources#buildings#Building'),
            ),
          ).annotate({ description: 'Kind of resource this is.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BuildingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerResourcesCalendars: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customer: Schema.String,
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(500),
            ),
          ),
          orderBy: Schema.optionalKey(Schema.String),
          pageToken: Schema.optionalKey(Schema.String),
          query: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CalendarResourcesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1CustomerCustomerResourcesCalendars: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customer: Schema.String,
          buildingId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Unique ID for the building a resource is located in.',
            }),
          ),
          capacity: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Capacity of a resource, number of seats in a room.',
            }),
          ),
          etags: Schema.optionalKey(
            Schema.String.annotate({ description: 'ETag of the resource.' }),
          ),
          featureInstances: Schema.optionalKey(
            Schema.Unknown.annotate({
              description: 'Instances of features for the calendar resource.',
            }),
          ),
          floorName: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name of the floor a resource is located on.' }),
          ),
          floorSection: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Name of the section within a floor a resource is located in.',
            }),
          ),
          generatedResourceName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The read-only auto-generated name of the calendar resource which includes metadata about the resource such as building name, floor, capacity, etc. For example, "NYC-2-Training Room 1A (16)".',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed('admin#directory#resources#calendars#CalendarResource'),
            ),
          ).annotate({
            description:
              'The type of the resource. For calendar resources, the value is `admin#directory#resources#calendars#CalendarResource`.',
          }),
          resourceCategory: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The category of the calendar resource. Either CONFERENCE_ROOM or OTHER. Legacy data is set to CATEGORY_UNKNOWN.',
            }),
          ),
          resourceDescription: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Description of the resource, visible only to admins.',
            }),
          ),
          resourceEmail: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The read-only email for the calendar resource. Generated as part of creating a new calendar resource.',
            }),
          ),
          resourceId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The unique ID for the calendar resource.' }),
          ),
          resourceName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the calendar resource. For example, "Training Room 1A".',
            }),
          ),
          resourceType: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The type of the calendar resource, intended for non-room resources.',
            }),
          ),
          userVisibleDescription: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Description of the resource, visible to users and admins.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CalendarResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customer: Schema.String,
          calendarResourceId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CalendarResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customer: Schema.String,
          calendarResourceId: Schema.String,
          buildingId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Unique ID for the building a resource is located in.',
            }),
          ),
          capacity: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Capacity of a resource, number of seats in a room.',
            }),
          ),
          etags: Schema.optionalKey(
            Schema.String.annotate({ description: 'ETag of the resource.' }),
          ),
          featureInstances: Schema.optionalKey(
            Schema.Unknown.annotate({
              description: 'Instances of features for the calendar resource.',
            }),
          ),
          floorName: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name of the floor a resource is located on.' }),
          ),
          floorSection: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Name of the section within a floor a resource is located in.',
            }),
          ),
          generatedResourceName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The read-only auto-generated name of the calendar resource which includes metadata about the resource such as building name, floor, capacity, etc. For example, "NYC-2-Training Room 1A (16)".',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed('admin#directory#resources#calendars#CalendarResource'),
            ),
          ).annotate({
            description:
              'The type of the resource. For calendar resources, the value is `admin#directory#resources#calendars#CalendarResource`.',
          }),
          resourceCategory: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The category of the calendar resource. Either CONFERENCE_ROOM or OTHER. Legacy data is set to CATEGORY_UNKNOWN.',
            }),
          ),
          resourceDescription: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Description of the resource, visible only to admins.',
            }),
          ),
          resourceEmail: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The read-only email for the calendar resource. Generated as part of creating a new calendar resource.',
            }),
          ),
          resourceId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The unique ID for the calendar resource.' }),
          ),
          resourceName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the calendar resource. For example, "Training Room 1A".',
            }),
          ),
          resourceType: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The type of the calendar resource, intended for non-room resources.',
            }),
          ),
          userVisibleDescription: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Description of the resource, visible to users and admins.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CalendarResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customer: Schema.String,
          calendarResourceId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminDirectoryV1CustomerCustomerResourcesCalendarsCalendarResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customer: Schema.String,
          calendarResourceId: Schema.String,
          buildingId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Unique ID for the building a resource is located in.',
            }),
          ),
          capacity: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Capacity of a resource, number of seats in a room.',
            }),
          ),
          etags: Schema.optionalKey(
            Schema.String.annotate({ description: 'ETag of the resource.' }),
          ),
          featureInstances: Schema.optionalKey(
            Schema.Unknown.annotate({
              description: 'Instances of features for the calendar resource.',
            }),
          ),
          floorName: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name of the floor a resource is located on.' }),
          ),
          floorSection: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Name of the section within a floor a resource is located in.',
            }),
          ),
          generatedResourceName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The read-only auto-generated name of the calendar resource which includes metadata about the resource such as building name, floor, capacity, etc. For example, "NYC-2-Training Room 1A (16)".',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed('admin#directory#resources#calendars#CalendarResource'),
            ),
          ).annotate({
            description:
              'The type of the resource. For calendar resources, the value is `admin#directory#resources#calendars#CalendarResource`.',
          }),
          resourceCategory: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The category of the calendar resource. Either CONFERENCE_ROOM or OTHER. Legacy data is set to CATEGORY_UNKNOWN.',
            }),
          ),
          resourceDescription: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Description of the resource, visible only to admins.',
            }),
          ),
          resourceEmail: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The read-only email for the calendar resource. Generated as part of creating a new calendar resource.',
            }),
          ),
          resourceId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The unique ID for the calendar resource.' }),
          ),
          resourceName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the calendar resource. For example, "Training Room 1A".',
            }),
          ),
          resourceType: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The type of the calendar resource, intended for non-room resources.',
            }),
          ),
          userVisibleDescription: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Description of the resource, visible to users and admins.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CalendarResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerResourcesFeatures: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customer: Schema.String,
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(500),
            ),
          ),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FeaturesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1CustomerCustomerResourcesFeatures: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customer: Schema.String,
          etags: Schema.optionalKey(
            Schema.String.annotate({ description: 'ETag of the resource.' }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed('admin#directory#resources#features#Feature'),
            ),
          ).annotate({ description: 'Kind of resource this is.' }),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the feature.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FeatureSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customer: Schema.String,
          featureKey: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FeatureSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customer: Schema.String,
          featureKey: Schema.String,
          etags: Schema.optionalKey(
            Schema.String.annotate({ description: 'ETag of the resource.' }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed('admin#directory#resources#features#Feature'),
            ),
          ).annotate({ description: 'Kind of resource this is.' }),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the feature.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FeatureSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customer: Schema.String,
          featureKey: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminDirectoryV1CustomerCustomerResourcesFeaturesFeatureKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customer: Schema.String,
          featureKey: Schema.String,
          etags: Schema.optionalKey(
            Schema.String.annotate({ description: 'ETag of the resource.' }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed('admin#directory#resources#features#Feature'),
            ),
          ).annotate({ description: 'Kind of resource this is.' }),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the feature.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FeatureSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1CustomerCustomerResourcesFeaturesOldNameRename: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customer: Schema.String,
          oldName: Schema.String,
          newName: Schema.optionalKey(
            Schema.String.annotate({ description: 'New name of the feature.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerRoleassignments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customer: Schema.String,
          includeIndirectRoleAssignments: Schema.optionalKey(Schema.Boolean),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(200),
            ),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          roleId: Schema.optionalKey(Schema.String),
          userKey: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RoleAssignmentsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1CustomerCustomerRoleassignments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customer: Schema.String,
          assignedTo: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The unique ID of the entity this role is assigned to—either the `user_id` of a user, the `group_id` of a group, or the `uniqueId` of a service account as defined in [Identity and Access Management (IAM)](https://cloud.google.com/iam/docs/reference/rest/v1/projects.serviceAccounts).',
            }),
          ),
          assigneeType: Schema.optionalKey(
            Schema.Literals(['user', 'group']).annotate({
              description: 'Output only. The type of the assignee (`USER` or `GROUP`).',
              readOnly: true,
            }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'ETag of the resource.' }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('admin#directory#roleAssignment')),
          ).annotate({
            description:
              'The type of the API resource. This is always `admin#directory#roleAssignment`.',
          }),
          orgUnitId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If the role is restricted to an organization unit, this contains the ID for the organization unit the exercise of this role is restricted to.',
            }),
          ),
          roleAssignmentId: Schema.optionalKey(
            Schema.String.annotate({ description: 'ID of this roleAssignment.' }),
          ),
          roleId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ID of the role that is assigned.' }),
          ),
          scopeType: Schema.optionalKey(
            Schema.String.annotate({ description: 'The scope in which this role is assigned.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RoleAssignmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerRoleassignmentsRoleAssignmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customer: Schema.String,
          roleAssignmentId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RoleAssignmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1CustomerCustomerRoleassignmentsRoleAssignmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customer: Schema.String,
          roleAssignmentId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerRoles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customer: Schema.String,
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RolesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1CustomerCustomerRoles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customer: Schema.String,
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'ETag of the resource.' }),
          ),
          isSuperAdminRole: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Returns `true` if the role is a super admin role.',
            }),
          ),
          isSystemRole: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Returns `true` if this is a pre-defined system role.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('admin#directory#role')),
          ).annotate({
            description: 'The type of the API resource. This is always `admin#directory#role`.',
          }),
          roleDescription: Schema.optionalKey(
            Schema.String.annotate({ description: 'A short description of the role.' }),
          ),
          roleId: Schema.optionalKey(Schema.String.annotate({ description: 'ID of the role.' })),
          roleName: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name of the role.' }),
          ),
          rolePrivileges: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                privilegeName: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The name of the privilege.' }),
                ),
                serviceId: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The obfuscated ID of the service this privilege is for. This value is returned with [`Privileges.list()`](/admin-sdk/directory/v1/reference/privileges/list).',
                  }),
                ),
              }),
            ).annotate({ description: 'The set of privileges that are granted to this role.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RoleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerRolesALLPrivileges: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customer: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PrivilegesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomerCustomerRolesRoleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customer: Schema.String,
          roleId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RoleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminDirectoryV1CustomerCustomerRolesRoleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customer: Schema.String,
          roleId: Schema.String,
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'ETag of the resource.' }),
          ),
          isSuperAdminRole: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Returns `true` if the role is a super admin role.',
            }),
          ),
          isSystemRole: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Returns `true` if this is a pre-defined system role.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('admin#directory#role')),
          ).annotate({
            description: 'The type of the API resource. This is always `admin#directory#role`.',
          }),
          roleDescription: Schema.optionalKey(
            Schema.String.annotate({ description: 'A short description of the role.' }),
          ),
          roleName: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name of the role.' }),
          ),
          rolePrivileges: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                privilegeName: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The name of the privilege.' }),
                ),
                serviceId: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The obfuscated ID of the service this privilege is for. This value is returned with [`Privileges.list()`](/admin-sdk/directory/v1/reference/privileges/list).',
                  }),
                ),
              }),
            ).annotate({ description: 'The set of privileges that are granted to this role.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RoleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1CustomerCustomerRolesRoleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customer: Schema.String,
          roleId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminDirectoryV1CustomerCustomerRolesRoleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customer: Schema.String,
          roleId: Schema.String,
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'ETag of the resource.' }),
          ),
          isSuperAdminRole: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Returns `true` if the role is a super admin role.',
            }),
          ),
          isSystemRole: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Returns `true` if this is a pre-defined system role.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('admin#directory#role')),
          ).annotate({
            description: 'The type of the API resource. This is always `admin#directory#role`.',
          }),
          roleDescription: Schema.optionalKey(
            Schema.String.annotate({ description: 'A short description of the role.' }),
          ),
          roleName: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name of the role.' }),
          ),
          rolePrivileges: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                privilegeName: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The name of the privilege.' }),
                ),
                serviceId: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The obfuscated ID of the service this privilege is for. This value is returned with [`Privileges.list()`](/admin-sdk/directory/v1/reference/privileges/list).',
                  }),
                ),
              }),
            ).annotate({ description: 'The set of privileges that are granted to this role.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RoleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1CustomersCustomerKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customerKey: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminDirectoryV1CustomersCustomerKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customerKey: Schema.String,
          alternateEmail: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The customer's secondary contact email address. This email address cannot be on the same domain as the `customerDomain`",
            }),
          ),
          customerCreationTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: "The customer's creation time (Readonly)" }),
          ),
          customerDomain: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The customer's primary domain name string. Do not include the `www` prefix when creating a new customer.",
            }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'ETag of the resource.' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: "The unique ID for the customer's Google Workspace account. (Readonly)",
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('admin#directory#customer')),
          ).annotate({
            description: 'Identifies the resource as a customer. Value: `admin#directory#customer`',
          }),
          language: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The customer's ISO 639-2 language code. See the [Language Codes](/admin-sdk/directory/v1/languages) page for the list of supported codes. Valid language codes outside the supported set will be accepted by the API but may lead to unexpected behavior. The default value is `en`.",
            }),
          ),
          phoneNumber: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The customer's contact phone number in [E.164](https://en.wikipedia.org/wiki/E.164) format.",
            }),
          ),
          postalAddress: Schema.optionalKey(
            CustomerPostalAddressSchema.annotate({
              description: "The customer's postal address information.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminDirectoryV1CustomersCustomerKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customerKey: Schema.String,
          alternateEmail: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The customer's secondary contact email address. This email address cannot be on the same domain as the `customerDomain`",
            }),
          ),
          customerCreationTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: "The customer's creation time (Readonly)" }),
          ),
          customerDomain: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The customer's primary domain name string. Do not include the `www` prefix when creating a new customer.",
            }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'ETag of the resource.' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: "The unique ID for the customer's Google Workspace account. (Readonly)",
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('admin#directory#customer')),
          ).annotate({
            description: 'Identifies the resource as a customer. Value: `admin#directory#customer`',
          }),
          language: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The customer's ISO 639-2 language code. See the [Language Codes](/admin-sdk/directory/v1/languages) page for the list of supported codes. Valid language codes outside the supported set will be accepted by the API but may lead to unexpected behavior. The default value is `en`.",
            }),
          ),
          phoneNumber: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The customer's contact phone number in [E.164](https://en.wikipedia.org/wiki/E.164) format.",
            }),
          ),
          postalAddress: Schema.optionalKey(
            CustomerPostalAddressSchema.annotate({
              description: "The customer's postal address information.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1Groups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customer: Schema.optionalKey(Schema.String),
          domain: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          orderBy: Schema.optionalKey(Schema.Literal('email')),
          pageToken: Schema.optionalKey(Schema.String),
          query: Schema.optionalKey(Schema.String),
          sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
          userKey: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1Groups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          adminCreated: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Read-only. Value is `true` if this group was created by an administrator rather than a user.',
            }),
          ),
          aliases: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "Read-only. The list of a group's alias email addresses. To add, update, or remove a group's aliases, use the `groups.aliases` methods. If edited in a group's POST or PUT request, the edit is ignored.",
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An extended description to help users determine the purpose of a group. For example, you can include information about who should join the group, the types of messages to send to the group, links to FAQs about the group, or related groups. Maximum length is `4,096` characters.',
            }),
          ),
          directMembersCount: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The number of users that are direct members of the group. If a group is a member (child) of this group (the parent), members of the child group are not counted in the `directMembersCount` property of the parent group.',
            }),
          ),
          email: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The group's email address. If your account has multiple domains, select the appropriate domain for the email address. The `email` must be unique. This property is required when creating a group. Group email addresses are subject to the same character usage rules as usernames, see the [help center](https://support.google.com/a/answer/9193374) for details.",
            }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'ETag of the resource.' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Read-only. The unique ID of a group. A group `id` can be used as a group request URI's `groupKey`.",
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('admin#directory#group')),
          ).annotate({
            description:
              'The type of the API resource. For Groups resources, the value is `admin#directory#group`.',
          }),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: "The group's display name." }),
          ),
          nonEditableAliases: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "Read-only. The list of the group's non-editable alias email addresses that are outside of the account's primary domain or subdomains. These are functioning email addresses used by the group. This is a read-only property returned in the API's response for a group. If edited in a group's POST or PUT request, the edit is ignored.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1GroupsGroupKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          groupKey: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminDirectoryV1GroupsGroupKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          groupKey: Schema.String,
          adminCreated: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Read-only. Value is `true` if this group was created by an administrator rather than a user.',
            }),
          ),
          aliases: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "Read-only. The list of a group's alias email addresses. To add, update, or remove a group's aliases, use the `groups.aliases` methods. If edited in a group's POST or PUT request, the edit is ignored.",
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An extended description to help users determine the purpose of a group. For example, you can include information about who should join the group, the types of messages to send to the group, links to FAQs about the group, or related groups. Maximum length is `4,096` characters.',
            }),
          ),
          directMembersCount: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The number of users that are direct members of the group. If a group is a member (child) of this group (the parent), members of the child group are not counted in the `directMembersCount` property of the parent group.',
            }),
          ),
          email: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The group's email address. If your account has multiple domains, select the appropriate domain for the email address. The `email` must be unique. This property is required when creating a group. Group email addresses are subject to the same character usage rules as usernames, see the [help center](https://support.google.com/a/answer/9193374) for details.",
            }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'ETag of the resource.' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Read-only. The unique ID of a group. A group `id` can be used as a group request URI's `groupKey`.",
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('admin#directory#group')),
          ).annotate({
            description:
              'The type of the API resource. For Groups resources, the value is `admin#directory#group`.',
          }),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: "The group's display name." }),
          ),
          nonEditableAliases: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "Read-only. The list of the group's non-editable alias email addresses that are outside of the account's primary domain or subdomains. These are functioning email addresses used by the group. This is a read-only property returned in the API's response for a group. If edited in a group's POST or PUT request, the edit is ignored.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1GroupsGroupKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          groupKey: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminDirectoryV1GroupsGroupKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          groupKey: Schema.String,
          adminCreated: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Read-only. Value is `true` if this group was created by an administrator rather than a user.',
            }),
          ),
          aliases: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "Read-only. The list of a group's alias email addresses. To add, update, or remove a group's aliases, use the `groups.aliases` methods. If edited in a group's POST or PUT request, the edit is ignored.",
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An extended description to help users determine the purpose of a group. For example, you can include information about who should join the group, the types of messages to send to the group, links to FAQs about the group, or related groups. Maximum length is `4,096` characters.',
            }),
          ),
          directMembersCount: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The number of users that are direct members of the group. If a group is a member (child) of this group (the parent), members of the child group are not counted in the `directMembersCount` property of the parent group.',
            }),
          ),
          email: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The group's email address. If your account has multiple domains, select the appropriate domain for the email address. The `email` must be unique. This property is required when creating a group. Group email addresses are subject to the same character usage rules as usernames, see the [help center](https://support.google.com/a/answer/9193374) for details.",
            }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'ETag of the resource.' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Read-only. The unique ID of a group. A group `id` can be used as a group request URI's `groupKey`.",
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('admin#directory#group')),
          ).annotate({
            description:
              'The type of the API resource. For Groups resources, the value is `admin#directory#group`.',
          }),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: "The group's display name." }),
          ),
          nonEditableAliases: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "Read-only. The list of the group's non-editable alias email addresses that are outside of the account's primary domain or subdomains. These are functioning email addresses used by the group. This is a read-only property returned in the API's response for a group. If edited in a group's POST or PUT request, the edit is ignored.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1GroupsGroupKeyAliases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          groupKey: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AliasesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1GroupsGroupKeyAliases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          groupKey: Schema.String,
          alias: Schema.optionalKey(Schema.String),
          etag: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(Schema.String),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('admin#directory#alias')),
          ),
          primaryEmail: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AliasSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1GroupsGroupKeyAliasesAlias: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          groupKey: Schema.String,
          alias: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1GroupsGroupKeyHasMemberMemberKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          groupKey: Schema.String,
          memberKey: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MembersHasMemberSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1GroupsGroupKeyMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          groupKey: Schema.String,
          includeDerivedMembership: Schema.optionalKey(Schema.Boolean),
          maxResults: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          roles: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MembersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1GroupsGroupKeyMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          groupKey: Schema.String,
          delivery_settings: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Defines mail delivery preferences of member. This field is only supported by `insert`, `update`, and `get` methods.',
            }),
          ),
          email: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The member's email address. A member can be a user or another group. This property is required when adding a member to a group. The `email` must be unique and cannot be an alias of another group. If the email address is changed, the API automatically reflects the email address changes.",
            }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'ETag of the resource.' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The unique ID of the group member. A member `id` can be used as a member request URI's `memberKey`.",
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('admin#directory#member')),
          ).annotate({
            description:
              'The type of the API resource. For Members resources, the value is `admin#directory#member`.',
          }),
          role: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The member's role in a group. The API returns an error for cycles in group memberships. For example, if `group1` is a member of `group2`, `group2` cannot be a member of `group1`. For more information about a member's role, see the [administration help center](https://support.google.com/a/answer/167094).",
            }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({ description: 'Status of member (Immutable)' }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({ description: 'The type of group member.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MemberSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1GroupsGroupKeyMembersMemberKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          groupKey: Schema.String,
          memberKey: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MemberSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminDirectoryV1GroupsGroupKeyMembersMemberKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          groupKey: Schema.String,
          memberKey: Schema.String,
          delivery_settings: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Defines mail delivery preferences of member. This field is only supported by `insert`, `update`, and `get` methods.',
            }),
          ),
          email: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The member's email address. A member can be a user or another group. This property is required when adding a member to a group. The `email` must be unique and cannot be an alias of another group. If the email address is changed, the API automatically reflects the email address changes.",
            }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'ETag of the resource.' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The unique ID of the group member. A member `id` can be used as a member request URI's `memberKey`.",
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('admin#directory#member')),
          ).annotate({
            description:
              'The type of the API resource. For Members resources, the value is `admin#directory#member`.',
          }),
          role: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The member's role in a group. The API returns an error for cycles in group memberships. For example, if `group1` is a member of `group2`, `group2` cannot be a member of `group1`. For more information about a member's role, see the [administration help center](https://support.google.com/a/answer/167094).",
            }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({ description: 'Status of member (Immutable)' }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({ description: 'The type of group member.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MemberSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1GroupsGroupKeyMembersMemberKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          groupKey: Schema.String,
          memberKey: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminDirectoryV1GroupsGroupKeyMembersMemberKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          groupKey: Schema.String,
          memberKey: Schema.String,
          delivery_settings: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Defines mail delivery preferences of member. This field is only supported by `insert`, `update`, and `get` methods.',
            }),
          ),
          email: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The member's email address. A member can be a user or another group. This property is required when adding a member to a group. The `email` must be unique and cannot be an alias of another group. If the email address is changed, the API automatically reflects the email address changes.",
            }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'ETag of the resource.' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The unique ID of the group member. A member `id` can be used as a member request URI's `memberKey`.",
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('admin#directory#member')),
          ).annotate({
            description:
              'The type of the API resource. For Members resources, the value is `admin#directory#member`.',
          }),
          role: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The member's role in a group. The API returns an error for cycles in group memberships. For example, if `group1` is a member of `group2`, `group2` cannot be a member of `group1`. For more information about a member's role, see the [administration help center](https://support.google.com/a/answer/167094).",
            }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({ description: 'Status of member (Immutable)' }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({ description: 'The type of group member.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MemberSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1Users: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customFieldMask: Schema.optionalKey(Schema.String),
          customer: Schema.optionalKey(Schema.String),
          domain: Schema.optionalKey(Schema.String),
          event: Schema.optionalKey(
            Schema.Literals(['add', 'delete', 'makeAdmin', 'undelete', 'update']),
          ),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(500),
            ),
          ),
          orderBy: Schema.optionalKey(Schema.Literals(['email', 'familyName', 'givenName'])),
          pageToken: Schema.optionalKey(Schema.String),
          projection: Schema.optionalKey(Schema.Literals(['basic', 'custom', 'full'])),
          query: Schema.optionalKey(Schema.String),
          showDeleted: Schema.optionalKey(Schema.String),
          sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
          viewType: Schema.optionalKey(Schema.Literals(['admin_view', 'domain_public'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UsersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1Users: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resolveConflictAccount: Schema.optionalKey(Schema.Boolean),
          addresses: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                "The list of the user's addresses. The maximum allowed data size for this field is 10KB.",
            }),
          ),
          agreedToTerms: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Output only. This property is `true` if the user has completed an initial login and accepted the Terms of Service agreement.',
              readOnly: true,
            }),
          ),
          aliases: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: "Output only. The list of the user's alias email addresses.",
              readOnly: true,
            }),
          ),
          archived: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Indicates if user is archived.' }),
          ),
          changePasswordAtNextLogin: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Indicates if the user is forced to change their password at next login. This setting doesn't apply when [the user signs in via a third-party identity provider](https://support.google.com/a/answer/60224).",
            }),
          ),
          creationTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: "User's G Suite account creation time. (Read-only)",
              readOnly: true,
            }),
          ),
          customSchemas: Schema.optionalKey(
            Schema.Record(Schema.String, UserCustomPropertiesSchema).annotate({
              description:
                "Custom fields of the user. The key is a `schema_name` and its values are `'field_name': 'field_value'`.",
            }),
          ),
          customerId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Output only. The customer ID to [retrieve all account users](/admin-sdk/directory/v1/guides/manage-users.html#get_all_users). You can use the alias `my_customer` to represent your account's `customerId`. As a reseller administrator, you can use the resold customer account's `customerId`. To get a `customerId`, use the account's primary domain in the `domain` parameter of a [users.list](/admin-sdk/directory/v1/reference/users/list) request.",
              readOnly: true,
            }),
          ),
          deletionTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ readOnly: true }),
          ),
          emails: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                "The list of the user's email addresses. The maximum allowed data size for this field is 10KB. This excludes `publicKeyEncryptionCertificates`.",
            }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. ETag of the resource.',
              readOnly: true,
            }),
          ),
          externalIds: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'The list of external IDs for the user, such as an employee or network ID. The maximum allowed data size for this field is 2KB.',
            }),
          ),
          gender: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                "The user's gender. The maximum allowed data size for this field is 1KB.",
            }),
          ),
          hashFunction: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Stores the hash format of the `password` property. The following `hashFunction` values are allowed: * `MD5` - Accepts simple hex-encoded values. * `SHA-1` - Accepts simple hex-encoded values. * `crypt` - Compliant with the [C crypt library](https://en.wikipedia.org/wiki/Crypt_%28C%29). Supports the DES, MD5 (hash prefix `$1$`), SHA-256 (hash prefix `$5$`), and SHA-512 (hash prefix `$6$`) hash algorithms. If rounds are specified as part of the prefix, they must be 10,000 or fewer.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The unique ID for the user. A user `id` can be used as a user request URI's `userKey`.",
            }),
          ),
          ims: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                "The list of the user's Instant Messenger (IM) accounts. A user account can have multiple ims properties. But, only one of these ims properties can be the primary IM contact. The maximum allowed data size for this field is 2KB.",
            }),
          ),
          includeInGlobalAddressList: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Indicates if the user's profile is visible in the Google Workspace global address list when the contact sharing feature is enabled for the domain. For more information about excluding user profiles, see the [administration help center](https://support.google.com/a/answer/1285988).",
            }),
          ),
          ipWhitelisted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "If `true`, the user's IP address is subject to a deprecated IP address [`allowlist`](https://support.google.com/a/answer/60752) configuration.",
            }),
          ),
          isAdmin: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Output only. Indicates a user with super admininistrator privileges. The `isAdmin` property can only be edited in the [Make a user an administrator](/admin-sdk/directory/v1/guides/manage-users.html#make_admin) operation ( [makeAdmin](/admin-sdk/directory/v1/reference/users/makeAdmin.html) method). If edited in the user [insert](/admin-sdk/directory/v1/reference/users/insert.html) or [update](/admin-sdk/directory/v1/reference/users/update.html) methods, the edit is ignored by the API service.',
              readOnly: true,
            }),
          ),
          isDelegatedAdmin: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Output only. Indicates if the user is a delegated administrator. Delegated administrators are supported by the API but cannot create or undelete users, or make users administrators. These requests are ignored by the API service. Roles and privileges for administrators are assigned using the [Admin console](https://support.google.com/a/answer/33325).',
              readOnly: true,
            }),
          ),
          isEnforcedIn2Sv: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Output only. Is 2-step verification enforced (Read-only)',
              readOnly: true,
            }),
          ),
          isEnrolledIn2Sv: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Output only. Is enrolled in 2-step verification (Read-only)',
              readOnly: true,
            }),
          ),
          isMailboxSetup: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Output only. Indicates if the user's Google mailbox is created. This property is only applicable if the user has been assigned a Gmail license.",
              readOnly: true,
            }),
          ),
          keywords: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                "The list of the user's keywords. The maximum allowed data size for this field is 1KB.",
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('admin#directory#user')),
          ).annotate({
            description:
              'Output only. The type of the API resource. For Users resources, the value is `admin#directory#user`.',
            readOnly: true,
          }),
          languages: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                "The user's languages. The maximum allowed data size for this field is 1KB.",
            }),
          ),
          lastLoginTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: "User's last login time. (Read-only)", readOnly: true }),
          ),
          locations: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                "The user's locations. The maximum allowed data size for this field is 10KB.",
            }),
          ),
          name: Schema.optionalKey(
            UserNameSchema.annotate({
              description:
                'Holds the given and family names of the user, and the read-only `fullName` value. The maximum number of characters in the `givenName` and in the `familyName` values is 60. In addition, name values support unicode/UTF-8 characters, and can contain spaces, letters (a-z), numbers (0-9), dashes (-), forward slashes (/), and periods (.). For more information about character usage rules, see the [administration help center](https://support.google.com/a/answer/9193374). Maximum allowed data size for this field is 1KB.',
            }),
          ),
          nonEditableAliases: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "Output only. The list of the user's non-editable alias email addresses. These are typically outside the account's primary domain or sub-domain.",
              readOnly: true,
            }),
          ),
          notes: Schema.optionalKey(
            Schema.Unknown.annotate({ description: 'Notes for the user.' }),
          ),
          orgUnitPath: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The full path of the parent organization associated with the user. If the parent organization is the top-level, it is represented as a forward slash (`/`).',
            }),
          ),
          organizations: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'The list of organizations the user belongs to. The maximum allowed data size for this field is 10KB.',
            }),
          ),
          password: Schema.optionalKey(Schema.String.annotate({ description: "User's password" })),
          phones: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                "The list of the user's phone numbers. The maximum allowed data size for this field is 1KB.",
            }),
          ),
          posixAccounts: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'The list of [POSIX](https://www.opengroup.org/austin/papers/posix_faq.html) account information for the user.',
            }),
          ),
          primaryEmail: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The user's primary email address. This property is required in a request to create a user account. The `primaryEmail` must be unique and cannot be an alias of another user.",
            }),
          ),
          recoveryEmail: Schema.optionalKey(
            Schema.String.annotate({ description: 'Recovery email of the user.' }),
          ),
          recoveryPhone: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Recovery phone of the user. The phone number must be in the E.164 format, starting with the plus sign (+). Example: *+16506661212*.',
            }),
          ),
          relations: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                "The list of the user's relationships to other users. The maximum allowed data size for this field is 2KB.",
            }),
          ),
          sshPublicKeys: Schema.optionalKey(
            Schema.Unknown.annotate({ description: 'A list of SSH public keys.' }),
          ),
          suspended: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Indicates if user is suspended.' }),
          ),
          suspensionReason: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. Has the reason a user account is suspended either by the administrator or by Google at the time of suspension. The property is returned only if the `suspended` property is `true`.',
              readOnly: true,
            }),
          ),
          thumbnailPhotoEtag: Schema.optionalKey(
            Schema.String.annotate({
              description: "Output only. ETag of the user's photo (Read-only)",
              readOnly: true,
            }),
          ),
          thumbnailPhotoUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Output only. The URL of the user's profile photo. The URL might be temporary or private.",
              readOnly: true,
            }),
          ),
          websites: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                "The user's websites. The maximum allowed data size for this field is 2KB.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1UsersWatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          customFieldMask: Schema.optionalKey(Schema.String),
          customer: Schema.optionalKey(Schema.String),
          domain: Schema.optionalKey(Schema.String),
          event: Schema.optionalKey(
            Schema.Literals(['add', 'delete', 'makeAdmin', 'undelete', 'update']),
          ),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(500),
            ),
          ),
          orderBy: Schema.optionalKey(Schema.Literals(['email', 'familyName', 'givenName'])),
          pageToken: Schema.optionalKey(Schema.String),
          projection: Schema.optionalKey(Schema.Literals(['basic', 'custom', 'full'])),
          query: Schema.optionalKey(Schema.String),
          showDeleted: Schema.optionalKey(Schema.String),
          sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
          viewType: Schema.optionalKey(Schema.Literals(['admin_view', 'domain_public'])),
          address: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The address where notifications are delivered for this channel.',
            }),
          ),
          expiration: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Date and time of notification channel expiration, expressed as a Unix timestamp, in milliseconds. Optional.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A UUID or similar unique string that identifies this channel.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('api#channel')),
          ).annotate({
            description:
              'Identifies this as a notification channel used to watch for changes to a resource, which is `api#channel`.',
          }),
          params: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Additional parameters controlling delivery channel behavior. Optional. For example, `params.ttl` specifies the time-to-live in seconds for the notification channel, where the default is 2 hours and the maximum TTL is 2 days.',
            }),
          ),
          payload: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'A Boolean value to indicate whether payload is wanted. Optional.',
            }),
          ),
          resourceId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An opaque ID that identifies the resource being watched on this channel. Stable across different API versions.',
            }),
          ),
          resourceUri: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A version-specific identifier for the watched resource.',
            }),
          ),
          token: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An arbitrary string delivered to the target address with each notification delivered over this channel. Optional.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The type of delivery mechanism used for this channel.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChannelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1UsersUserKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userKey: Schema.String,
          customFieldMask: Schema.optionalKey(Schema.String),
          projection: Schema.optionalKey(Schema.Literals(['basic', 'custom', 'full'])),
          viewType: Schema.optionalKey(Schema.Literals(['admin_view', 'domain_public'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminDirectoryV1UsersUserKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userKey: Schema.String,
          addresses: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                "The list of the user's addresses. The maximum allowed data size for this field is 10KB.",
            }),
          ),
          agreedToTerms: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Output only. This property is `true` if the user has completed an initial login and accepted the Terms of Service agreement.',
              readOnly: true,
            }),
          ),
          aliases: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: "Output only. The list of the user's alias email addresses.",
              readOnly: true,
            }),
          ),
          archived: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Indicates if user is archived.' }),
          ),
          changePasswordAtNextLogin: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Indicates if the user is forced to change their password at next login. This setting doesn't apply when [the user signs in via a third-party identity provider](https://support.google.com/a/answer/60224).",
            }),
          ),
          creationTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: "User's G Suite account creation time. (Read-only)",
              readOnly: true,
            }),
          ),
          customSchemas: Schema.optionalKey(
            Schema.Record(Schema.String, UserCustomPropertiesSchema).annotate({
              description:
                "Custom fields of the user. The key is a `schema_name` and its values are `'field_name': 'field_value'`.",
            }),
          ),
          customerId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Output only. The customer ID to [retrieve all account users](/admin-sdk/directory/v1/guides/manage-users.html#get_all_users). You can use the alias `my_customer` to represent your account's `customerId`. As a reseller administrator, you can use the resold customer account's `customerId`. To get a `customerId`, use the account's primary domain in the `domain` parameter of a [users.list](/admin-sdk/directory/v1/reference/users/list) request.",
              readOnly: true,
            }),
          ),
          deletionTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ readOnly: true }),
          ),
          emails: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                "The list of the user's email addresses. The maximum allowed data size for this field is 10KB. This excludes `publicKeyEncryptionCertificates`.",
            }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. ETag of the resource.',
              readOnly: true,
            }),
          ),
          externalIds: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'The list of external IDs for the user, such as an employee or network ID. The maximum allowed data size for this field is 2KB.',
            }),
          ),
          gender: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                "The user's gender. The maximum allowed data size for this field is 1KB.",
            }),
          ),
          hashFunction: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Stores the hash format of the `password` property. The following `hashFunction` values are allowed: * `MD5` - Accepts simple hex-encoded values. * `SHA-1` - Accepts simple hex-encoded values. * `crypt` - Compliant with the [C crypt library](https://en.wikipedia.org/wiki/Crypt_%28C%29). Supports the DES, MD5 (hash prefix `$1$`), SHA-256 (hash prefix `$5$`), and SHA-512 (hash prefix `$6$`) hash algorithms. If rounds are specified as part of the prefix, they must be 10,000 or fewer.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The unique ID for the user. A user `id` can be used as a user request URI's `userKey`.",
            }),
          ),
          ims: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                "The list of the user's Instant Messenger (IM) accounts. A user account can have multiple ims properties. But, only one of these ims properties can be the primary IM contact. The maximum allowed data size for this field is 2KB.",
            }),
          ),
          includeInGlobalAddressList: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Indicates if the user's profile is visible in the Google Workspace global address list when the contact sharing feature is enabled for the domain. For more information about excluding user profiles, see the [administration help center](https://support.google.com/a/answer/1285988).",
            }),
          ),
          ipWhitelisted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "If `true`, the user's IP address is subject to a deprecated IP address [`allowlist`](https://support.google.com/a/answer/60752) configuration.",
            }),
          ),
          isAdmin: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Output only. Indicates a user with super admininistrator privileges. The `isAdmin` property can only be edited in the [Make a user an administrator](/admin-sdk/directory/v1/guides/manage-users.html#make_admin) operation ( [makeAdmin](/admin-sdk/directory/v1/reference/users/makeAdmin.html) method). If edited in the user [insert](/admin-sdk/directory/v1/reference/users/insert.html) or [update](/admin-sdk/directory/v1/reference/users/update.html) methods, the edit is ignored by the API service.',
              readOnly: true,
            }),
          ),
          isDelegatedAdmin: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Output only. Indicates if the user is a delegated administrator. Delegated administrators are supported by the API but cannot create or undelete users, or make users administrators. These requests are ignored by the API service. Roles and privileges for administrators are assigned using the [Admin console](https://support.google.com/a/answer/33325).',
              readOnly: true,
            }),
          ),
          isEnforcedIn2Sv: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Output only. Is 2-step verification enforced (Read-only)',
              readOnly: true,
            }),
          ),
          isEnrolledIn2Sv: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Output only. Is enrolled in 2-step verification (Read-only)',
              readOnly: true,
            }),
          ),
          isMailboxSetup: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Output only. Indicates if the user's Google mailbox is created. This property is only applicable if the user has been assigned a Gmail license.",
              readOnly: true,
            }),
          ),
          keywords: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                "The list of the user's keywords. The maximum allowed data size for this field is 1KB.",
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('admin#directory#user')),
          ).annotate({
            description:
              'Output only. The type of the API resource. For Users resources, the value is `admin#directory#user`.',
            readOnly: true,
          }),
          languages: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                "The user's languages. The maximum allowed data size for this field is 1KB.",
            }),
          ),
          lastLoginTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: "User's last login time. (Read-only)", readOnly: true }),
          ),
          locations: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                "The user's locations. The maximum allowed data size for this field is 10KB.",
            }),
          ),
          name: Schema.optionalKey(
            UserNameSchema.annotate({
              description:
                'Holds the given and family names of the user, and the read-only `fullName` value. The maximum number of characters in the `givenName` and in the `familyName` values is 60. In addition, name values support unicode/UTF-8 characters, and can contain spaces, letters (a-z), numbers (0-9), dashes (-), forward slashes (/), and periods (.). For more information about character usage rules, see the [administration help center](https://support.google.com/a/answer/9193374). Maximum allowed data size for this field is 1KB.',
            }),
          ),
          nonEditableAliases: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "Output only. The list of the user's non-editable alias email addresses. These are typically outside the account's primary domain or sub-domain.",
              readOnly: true,
            }),
          ),
          notes: Schema.optionalKey(
            Schema.Unknown.annotate({ description: 'Notes for the user.' }),
          ),
          orgUnitPath: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The full path of the parent organization associated with the user. If the parent organization is the top-level, it is represented as a forward slash (`/`).',
            }),
          ),
          organizations: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'The list of organizations the user belongs to. The maximum allowed data size for this field is 10KB.',
            }),
          ),
          password: Schema.optionalKey(Schema.String.annotate({ description: "User's password" })),
          phones: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                "The list of the user's phone numbers. The maximum allowed data size for this field is 1KB.",
            }),
          ),
          posixAccounts: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'The list of [POSIX](https://www.opengroup.org/austin/papers/posix_faq.html) account information for the user.',
            }),
          ),
          primaryEmail: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The user's primary email address. This property is required in a request to create a user account. The `primaryEmail` must be unique and cannot be an alias of another user.",
            }),
          ),
          recoveryEmail: Schema.optionalKey(
            Schema.String.annotate({ description: 'Recovery email of the user.' }),
          ),
          recoveryPhone: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Recovery phone of the user. The phone number must be in the E.164 format, starting with the plus sign (+). Example: *+16506661212*.',
            }),
          ),
          relations: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                "The list of the user's relationships to other users. The maximum allowed data size for this field is 2KB.",
            }),
          ),
          sshPublicKeys: Schema.optionalKey(
            Schema.Unknown.annotate({ description: 'A list of SSH public keys.' }),
          ),
          suspended: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Indicates if user is suspended.' }),
          ),
          suspensionReason: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. Has the reason a user account is suspended either by the administrator or by Google at the time of suspension. The property is returned only if the `suspended` property is `true`.',
              readOnly: true,
            }),
          ),
          thumbnailPhotoEtag: Schema.optionalKey(
            Schema.String.annotate({
              description: "Output only. ETag of the user's photo (Read-only)",
              readOnly: true,
            }),
          ),
          thumbnailPhotoUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Output only. The URL of the user's profile photo. The URL might be temporary or private.",
              readOnly: true,
            }),
          ),
          websites: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                "The user's websites. The maximum allowed data size for this field is 2KB.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1UsersUserKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userKey: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminDirectoryV1UsersUserKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userKey: Schema.String,
          addresses: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                "The list of the user's addresses. The maximum allowed data size for this field is 10KB.",
            }),
          ),
          agreedToTerms: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Output only. This property is `true` if the user has completed an initial login and accepted the Terms of Service agreement.',
              readOnly: true,
            }),
          ),
          aliases: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: "Output only. The list of the user's alias email addresses.",
              readOnly: true,
            }),
          ),
          archived: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Indicates if user is archived.' }),
          ),
          changePasswordAtNextLogin: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Indicates if the user is forced to change their password at next login. This setting doesn't apply when [the user signs in via a third-party identity provider](https://support.google.com/a/answer/60224).",
            }),
          ),
          creationTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: "User's G Suite account creation time. (Read-only)",
              readOnly: true,
            }),
          ),
          customSchemas: Schema.optionalKey(
            Schema.Record(Schema.String, UserCustomPropertiesSchema).annotate({
              description:
                "Custom fields of the user. The key is a `schema_name` and its values are `'field_name': 'field_value'`.",
            }),
          ),
          customerId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Output only. The customer ID to [retrieve all account users](/admin-sdk/directory/v1/guides/manage-users.html#get_all_users). You can use the alias `my_customer` to represent your account's `customerId`. As a reseller administrator, you can use the resold customer account's `customerId`. To get a `customerId`, use the account's primary domain in the `domain` parameter of a [users.list](/admin-sdk/directory/v1/reference/users/list) request.",
              readOnly: true,
            }),
          ),
          deletionTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ readOnly: true }),
          ),
          emails: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                "The list of the user's email addresses. The maximum allowed data size for this field is 10KB. This excludes `publicKeyEncryptionCertificates`.",
            }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. ETag of the resource.',
              readOnly: true,
            }),
          ),
          externalIds: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'The list of external IDs for the user, such as an employee or network ID. The maximum allowed data size for this field is 2KB.',
            }),
          ),
          gender: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                "The user's gender. The maximum allowed data size for this field is 1KB.",
            }),
          ),
          hashFunction: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Stores the hash format of the `password` property. The following `hashFunction` values are allowed: * `MD5` - Accepts simple hex-encoded values. * `SHA-1` - Accepts simple hex-encoded values. * `crypt` - Compliant with the [C crypt library](https://en.wikipedia.org/wiki/Crypt_%28C%29). Supports the DES, MD5 (hash prefix `$1$`), SHA-256 (hash prefix `$5$`), and SHA-512 (hash prefix `$6$`) hash algorithms. If rounds are specified as part of the prefix, they must be 10,000 or fewer.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The unique ID for the user. A user `id` can be used as a user request URI's `userKey`.",
            }),
          ),
          ims: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                "The list of the user's Instant Messenger (IM) accounts. A user account can have multiple ims properties. But, only one of these ims properties can be the primary IM contact. The maximum allowed data size for this field is 2KB.",
            }),
          ),
          includeInGlobalAddressList: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Indicates if the user's profile is visible in the Google Workspace global address list when the contact sharing feature is enabled for the domain. For more information about excluding user profiles, see the [administration help center](https://support.google.com/a/answer/1285988).",
            }),
          ),
          ipWhitelisted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "If `true`, the user's IP address is subject to a deprecated IP address [`allowlist`](https://support.google.com/a/answer/60752) configuration.",
            }),
          ),
          isAdmin: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Output only. Indicates a user with super admininistrator privileges. The `isAdmin` property can only be edited in the [Make a user an administrator](/admin-sdk/directory/v1/guides/manage-users.html#make_admin) operation ( [makeAdmin](/admin-sdk/directory/v1/reference/users/makeAdmin.html) method). If edited in the user [insert](/admin-sdk/directory/v1/reference/users/insert.html) or [update](/admin-sdk/directory/v1/reference/users/update.html) methods, the edit is ignored by the API service.',
              readOnly: true,
            }),
          ),
          isDelegatedAdmin: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Output only. Indicates if the user is a delegated administrator. Delegated administrators are supported by the API but cannot create or undelete users, or make users administrators. These requests are ignored by the API service. Roles and privileges for administrators are assigned using the [Admin console](https://support.google.com/a/answer/33325).',
              readOnly: true,
            }),
          ),
          isEnforcedIn2Sv: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Output only. Is 2-step verification enforced (Read-only)',
              readOnly: true,
            }),
          ),
          isEnrolledIn2Sv: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Output only. Is enrolled in 2-step verification (Read-only)',
              readOnly: true,
            }),
          ),
          isMailboxSetup: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Output only. Indicates if the user's Google mailbox is created. This property is only applicable if the user has been assigned a Gmail license.",
              readOnly: true,
            }),
          ),
          keywords: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                "The list of the user's keywords. The maximum allowed data size for this field is 1KB.",
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('admin#directory#user')),
          ).annotate({
            description:
              'Output only. The type of the API resource. For Users resources, the value is `admin#directory#user`.',
            readOnly: true,
          }),
          languages: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                "The user's languages. The maximum allowed data size for this field is 1KB.",
            }),
          ),
          lastLoginTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: "User's last login time. (Read-only)", readOnly: true }),
          ),
          locations: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                "The user's locations. The maximum allowed data size for this field is 10KB.",
            }),
          ),
          name: Schema.optionalKey(
            UserNameSchema.annotate({
              description:
                'Holds the given and family names of the user, and the read-only `fullName` value. The maximum number of characters in the `givenName` and in the `familyName` values is 60. In addition, name values support unicode/UTF-8 characters, and can contain spaces, letters (a-z), numbers (0-9), dashes (-), forward slashes (/), and periods (.). For more information about character usage rules, see the [administration help center](https://support.google.com/a/answer/9193374). Maximum allowed data size for this field is 1KB.',
            }),
          ),
          nonEditableAliases: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "Output only. The list of the user's non-editable alias email addresses. These are typically outside the account's primary domain or sub-domain.",
              readOnly: true,
            }),
          ),
          notes: Schema.optionalKey(
            Schema.Unknown.annotate({ description: 'Notes for the user.' }),
          ),
          orgUnitPath: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The full path of the parent organization associated with the user. If the parent organization is the top-level, it is represented as a forward slash (`/`).',
            }),
          ),
          organizations: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'The list of organizations the user belongs to. The maximum allowed data size for this field is 10KB.',
            }),
          ),
          password: Schema.optionalKey(Schema.String.annotate({ description: "User's password" })),
          phones: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                "The list of the user's phone numbers. The maximum allowed data size for this field is 1KB.",
            }),
          ),
          posixAccounts: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'The list of [POSIX](https://www.opengroup.org/austin/papers/posix_faq.html) account information for the user.',
            }),
          ),
          primaryEmail: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The user's primary email address. This property is required in a request to create a user account. The `primaryEmail` must be unique and cannot be an alias of another user.",
            }),
          ),
          recoveryEmail: Schema.optionalKey(
            Schema.String.annotate({ description: 'Recovery email of the user.' }),
          ),
          recoveryPhone: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Recovery phone of the user. The phone number must be in the E.164 format, starting with the plus sign (+). Example: *+16506661212*.',
            }),
          ),
          relations: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                "The list of the user's relationships to other users. The maximum allowed data size for this field is 2KB.",
            }),
          ),
          sshPublicKeys: Schema.optionalKey(
            Schema.Unknown.annotate({ description: 'A list of SSH public keys.' }),
          ),
          suspended: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Indicates if user is suspended.' }),
          ),
          suspensionReason: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. Has the reason a user account is suspended either by the administrator or by Google at the time of suspension. The property is returned only if the `suspended` property is `true`.',
              readOnly: true,
            }),
          ),
          thumbnailPhotoEtag: Schema.optionalKey(
            Schema.String.annotate({
              description: "Output only. ETag of the user's photo (Read-only)",
              readOnly: true,
            }),
          ),
          thumbnailPhotoUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Output only. The URL of the user's profile photo. The URL might be temporary or private.",
              readOnly: true,
            }),
          ),
          websites: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                "The user's websites. The maximum allowed data size for this field is 2KB.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1UsersUserKeyAliases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userKey: Schema.String,
          event: Schema.optionalKey(Schema.Literals(['add', 'delete'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AliasesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1UsersUserKeyAliases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userKey: Schema.String,
          alias: Schema.optionalKey(Schema.String),
          etag: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(Schema.String),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('admin#directory#alias')),
          ),
          primaryEmail: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AliasSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1UsersUserKeyAliasesWatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userKey: Schema.String,
          event: Schema.optionalKey(Schema.Literals(['add', 'delete'])),
          address: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The address where notifications are delivered for this channel.',
            }),
          ),
          expiration: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Date and time of notification channel expiration, expressed as a Unix timestamp, in milliseconds. Optional.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A UUID or similar unique string that identifies this channel.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('api#channel')),
          ).annotate({
            description:
              'Identifies this as a notification channel used to watch for changes to a resource, which is `api#channel`.',
          }),
          params: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Additional parameters controlling delivery channel behavior. Optional. For example, `params.ttl` specifies the time-to-live in seconds for the notification channel, where the default is 2 hours and the maximum TTL is 2 days.',
            }),
          ),
          payload: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'A Boolean value to indicate whether payload is wanted. Optional.',
            }),
          ),
          resourceId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An opaque ID that identifies the resource being watched on this channel. Stable across different API versions.',
            }),
          ),
          resourceUri: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A version-specific identifier for the watched resource.',
            }),
          ),
          token: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An arbitrary string delivered to the target address with each notification delivered over this channel. Optional.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The type of delivery mechanism used for this channel.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChannelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1UsersUserKeyAliasesAlias: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userKey: Schema.String,
          alias: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1UsersUserKeyAsps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userKey: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AspsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1UsersUserKeyAspsCodeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userKey: Schema.String,
          codeId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AspSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1UsersUserKeyAspsCodeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userKey: Schema.String,
          codeId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1UsersUserKeyMakeAdmin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userKey: Schema.String,
          status: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates the administrator status of the user.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1UsersUserKeyPhotosThumbnail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userKey: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserPhotoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminDirectoryV1UsersUserKeyPhotosThumbnail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userKey: Schema.String,
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'ETag of the resource.' }),
          ),
          height: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Height of the photo in pixels.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID the API uses to uniquely identify the user.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('admin#directory#user#photo')),
          ).annotate({
            description:
              'The type of the API resource. For Photo resources, this is `admin#directory#user#photo`.',
          }),
          mimeType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The MIME type of the photo. Allowed values are `JPEG`, `PNG`, `GIF`, `BMP`, `TIFF`, and web-safe base64 encoding.',
            }),
          ),
          photoData: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The user photo's upload data in [web-safe Base64](https://en.wikipedia.org/wiki/Base64#URL_applications) format in bytes. This means: * The slash (/) character is replaced with the underscore (_) character. * The plus sign (+) character is replaced with the hyphen (-) character. * The equals sign (=) character is replaced with the asterisk (*). * For padding, the period (.) character is used instead of the RFC-4648 baseURL definition which uses the equals sign (=) for padding. This is done to simplify URL-parsing. * Whatever the size of the photo being uploaded, the API downsizes it to 96x96 pixels.",
            }),
          ),
          primaryEmail: Schema.optionalKey(
            Schema.String.annotate({ description: "The user's primary email address." }),
          ),
          width: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Width of the photo in pixels.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserPhotoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1UsersUserKeyPhotosThumbnail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userKey: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminDirectoryV1UsersUserKeyPhotosThumbnail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userKey: Schema.String,
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'ETag of the resource.' }),
          ),
          height: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Height of the photo in pixels.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID the API uses to uniquely identify the user.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('admin#directory#user#photo')),
          ).annotate({
            description:
              'The type of the API resource. For Photo resources, this is `admin#directory#user#photo`.',
          }),
          mimeType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The MIME type of the photo. Allowed values are `JPEG`, `PNG`, `GIF`, `BMP`, `TIFF`, and web-safe base64 encoding.',
            }),
          ),
          photoData: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The user photo's upload data in [web-safe Base64](https://en.wikipedia.org/wiki/Base64#URL_applications) format in bytes. This means: * The slash (/) character is replaced with the underscore (_) character. * The plus sign (+) character is replaced with the hyphen (-) character. * The equals sign (=) character is replaced with the asterisk (*). * For padding, the period (.) character is used instead of the RFC-4648 baseURL definition which uses the equals sign (=) for padding. This is done to simplify URL-parsing. * Whatever the size of the photo being uploaded, the API downsizes it to 96x96 pixels.",
            }),
          ),
          primaryEmail: Schema.optionalKey(
            Schema.String.annotate({ description: "The user's primary email address." }),
          ),
          width: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Width of the photo in pixels.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserPhotoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1UsersUserKeySignOut: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userKey: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1UsersUserKeyTokens: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userKey: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TokensSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1UsersUserKeyTokensClientId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userKey: Schema.String,
          clientId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TokenSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1UsersUserKeyTokensClientId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userKey: Schema.String,
          clientId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1UsersUserKeyTwoStepVerificationTurnOff: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userKey: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1UsersUserKeyUndelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userKey: Schema.String,
          orgUnitPath: Schema.optionalKey(
            Schema.String.annotate({ description: 'OrgUnit of User' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1UsersUserKeyVerificationCodes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userKey: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VerificationCodesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1UsersUserKeyVerificationCodesGenerate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userKey: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1UsersUserKeyVerificationCodesInvalidate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userKey: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1Name: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PrintServerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminDirectoryV1Name: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminDirectoryV1Name: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          updateMask: Schema.optionalKey(Schema.String),
          createTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. Time when the print server was created.',
              readOnly: true,
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Editable. Description of the print server (as shown in the Admin console).',
            }),
          ),
          displayName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Editable. Display name of the print server (as shown in the Admin console).',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Immutable. ID of the print server. Leave empty when creating.',
            }),
          ),
          orgUnitId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "ID of the organization unit (OU) that owns this print server. This value can only be set when the print server is initially created. If it's not populated, the print server is placed under the root OU. The `org_unit_id` can be retrieved using the [Directory API](/admin-sdk/directory/reference/rest/v1/orgunits).",
            }),
          ),
          uri: Schema.optionalKey(
            Schema.String.annotate({ description: 'Editable. Print server URI.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PrintServerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1ParentChromePrintServers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          filter: Schema.optionalKey(Schema.String),
          orderBy: Schema.optionalKey(Schema.String),
          orgUnitId: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListPrintServersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1ParentChromePrintServers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          createTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. Time when the print server was created.',
              readOnly: true,
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Editable. Description of the print server (as shown in the Admin console).',
            }),
          ),
          displayName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Editable. Display name of the print server (as shown in the Admin console).',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Immutable. ID of the print server. Leave empty when creating.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Immutable. Resource name of the print server. Leave empty when creating. Format: `customers/{customer.id}/printServers/{print_server.id}`',
            }),
          ),
          orgUnitId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "ID of the organization unit (OU) that owns this print server. This value can only be set when the print server is initially created. If it's not populated, the print server is placed under the root OU. The `org_unit_id` can be retrieved using the [Directory API](/admin-sdk/directory/reference/rest/v1/orgunits).",
            }),
          ),
          uri: Schema.optionalKey(
            Schema.String.annotate({ description: 'Editable. Print server URI.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PrintServerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1ParentChromePrintServersBatchCreatePrintServers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          requests: Schema.optionalKey(
            Schema.Array(CreatePrintServerRequestSchema).annotate({
              description:
                'Required. A list of `PrintServer` resources to be created (max `50` per batch).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchCreatePrintServersResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1ParentChromePrintServersBatchDeletePrintServers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          printServerIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'A list of print server IDs that should be deleted (max `100` per batch).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchDeletePrintServersResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1ParentChromePrinters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          filter: Schema.optionalKey(Schema.String),
          orderBy: Schema.optionalKey(Schema.String),
          orgUnitId: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListPrintersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1ParentChromePrinters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          auxiliaryMessages: Schema.optionalKey(
            Schema.Array(AuxiliaryMessageSchema).annotate({
              description:
                'Output only. Auxiliary messages about issues with the printer configuration if any.',
              readOnly: true,
            }),
          ),
          createTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. Time when printer was created.',
              readOnly: true,
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Editable. Description of printer.' }),
          ),
          displayName: Schema.optionalKey(
            Schema.String.annotate({ description: 'Editable. Name of printer.' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Id of the printer. (During printer creation leave empty)',
            }),
          ),
          makeAndModel: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Editable. Make and model of printer. e.g. Lexmark MS610de Value must be in format as seen in ListPrinterModels response.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The resource name of the Printer object, in the format customers/{customer-id}/printers/{printer-id} (During printer creation leave empty)',
            }),
          ),
          orgUnitId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Organization Unit that owns this printer (Only can be set during Printer creation)',
            }),
          ),
          uri: Schema.optionalKey(
            Schema.String.annotate({ description: 'Editable. Printer URI.' }),
          ),
          useDriverlessConfig: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Editable. flag to use driverless configuration or not. If it's set to be true, make_and_model can be ignored",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PrinterSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1ParentChromePrintersBatchCreatePrinters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          requests: Schema.optionalKey(
            Schema.Array(CreatePrinterRequestSchema).annotate({
              description: 'A list of Printers to be created. Max 50 at a time.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchCreatePrintersResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1ParentChromePrintersBatchDeletePrinters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          printerIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A list of Printer.id that should be deleted. Max 100 at a time.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchDeletePrintersResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDirectoryV1ParentChromePrintersListPrinterModels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          filter: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListPrinterModelsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDirectoryV1ChannelsStop: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          address: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The address where notifications are delivered for this channel.',
            }),
          ),
          expiration: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Date and time of notification channel expiration, expressed as a Unix timestamp, in milliseconds. Optional.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A UUID or similar unique string that identifies this channel.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('api#channel')),
          ).annotate({
            description:
              'Identifies this as a notification channel used to watch for changes to a resource, which is `api#channel`.',
          }),
          params: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Additional parameters controlling delivery channel behavior. Optional. For example, `params.ttl` specifies the time-to-live in seconds for the notification channel, where the default is 2 hours and the maximum TTL is 2 days.',
            }),
          ),
          payload: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'A Boolean value to indicate whether payload is wanted. Optional.',
            }),
          ),
          resourceId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An opaque ID that identifies the resource being watched on this channel. Stable across different API versions.',
            }),
          ),
          resourceUri: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A version-specific identifier for the watched resource.',
            }),
          ),
          token: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An arbitrary string delivered to the target address with each notification delivered over this channel. Optional.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The type of delivery mechanism used for this channel.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
