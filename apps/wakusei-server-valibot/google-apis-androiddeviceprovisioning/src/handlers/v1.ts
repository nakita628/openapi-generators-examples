import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ClaimDeviceResponseSchema,
  CompanySchema,
  ConfigurationSchema,
  CustomerListConfigurationsResponseSchema,
  CustomerListCustomersResponseSchema,
  CustomerListDevicesResponseSchema,
  CustomerListDpcsResponseSchema,
  DeviceIdentifierSchema,
  DeviceMetadataSchema,
  DeviceReferenceSchema,
  DeviceSchema,
  EmptySchema,
  FindDevicesByDeviceIdentifierResponseSchema,
  FindDevicesByOwnerResponseSchema,
  ListCustomersResponseSchema,
  ListVendorCustomersResponseSchema,
  ListVendorsResponseSchema,
  OperationSchema,
  PartnerClaimSchema,
  PartnerUnclaimSchema,
  UpdateMetadataArgumentsSchema,
} from '../components'

export const getV1Customers = os
  .route({
    method: 'GET',
    path: '/v1/customers',
    tags: ['customers'],
    description: "Lists the user's customer accounts.",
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
  .output(CustomerListCustomersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1PartnersMetadataOwnerIdDevicesDeviceIdMetadata = os
  .route({
    method: 'POST',
    path: '/v1/partners/{metadataOwnerId}/devices/{deviceId}/metadata',
    tags: ['partners'],
    description: 'Updates reseller metadata associated with the device. Android devices only.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      metadataOwnerId: v.string(),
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
      deviceMetadata: v.optional(DeviceMetadataSchema),
    }),
  )
  .output(DeviceMetadataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1PartnersPartnerIdCustomers = os
  .route({
    method: 'GET',
    path: '/v1/partners/{partnerId}/customers',
    tags: ['partners'],
    description:
      'Lists the customers that are enrolled to the reseller identified by the `partnerId` argument. This list includes customers that the reseller created and customers that enrolled themselves using the portal.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      partnerId: v.string(),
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
  .output(ListCustomersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1PartnersPartnerIdDevicesClaim = os
  .route({
    method: 'POST',
    path: '/v1/partners/{partnerId}/devices:claim',
    tags: ['partners'],
    description:
      'Claims a device for a customer and adds it to zero-touch enrollment. If the device is already claimed by another customer, the call returns an error.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      partnerId: v.string(),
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
      customerId: v.optional(
        v.pipe(
          v.string(),
          v.description('The ID of the customer for whom the device is being claimed.'),
        ),
      ),
      deviceIdentifier: v.optional(DeviceIdentifierSchema),
      deviceMetadata: v.optional(DeviceMetadataSchema),
      googleWorkspaceCustomerId: v.optional(
        v.pipe(v.string(), v.description('The Google Workspace customer ID.')),
      ),
      preProvisioningToken: v.optional(
        v.pipe(
          v.string(),
          v.description('Optional. Must and can only be set for Chrome OS devices.'),
        ),
      ),
      sectionType: v.optional(
        v.pipe(
          v.picklist([
            'SECTION_TYPE_UNSPECIFIED',
            'SECTION_TYPE_SIM_LOCK',
            'SECTION_TYPE_ZERO_TOUCH',
          ]),
          v.description("Required. The section type of the device's provisioning record."),
        ),
      ),
      simlockProfileId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Optional. Must and can only be set when DeviceProvisioningSectionType is SECTION_TYPE_SIM_LOCK. The unique identifier of the SimLock profile.',
          ),
        ),
      ),
    }),
  )
  .output(ClaimDeviceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1PartnersPartnerIdDevicesClaimAsync = os
  .route({
    method: 'POST',
    path: '/v1/partners/{partnerId}/devices:claimAsync',
    tags: ['partners'],
    description:
      'Claims a batch of devices for a customer asynchronously. Adds the devices to zero-touch enrollment. To learn more, read [Long‑running batch operations](/zero-touch/guides/how-it-works#operations).',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      partnerId: v.string(),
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
      claims: v.optional(
        v.pipe(v.array(PartnerClaimSchema), v.description('Required. A list of device claims.')),
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1PartnersPartnerIdDevicesFindByIdentifier = os
  .route({
    method: 'POST',
    path: '/v1/partners/{partnerId}/devices:findByIdentifier',
    tags: ['partners'],
    description: 'Finds devices by hardware identifiers, such as IMEI.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      partnerId: v.string(),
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
      deviceIdentifier: v.optional(DeviceIdentifierSchema),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Required. The maximum number of devices to show in a page of results. Must be between 1 and 100 inclusive.',
          ),
        ),
      ),
      pageToken: v.optional(
        v.pipe(v.string(), v.description('A token specifying which result page to return.')),
      ),
    }),
  )
  .output(FindDevicesByDeviceIdentifierResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1PartnersPartnerIdDevicesFindByOwner = os
  .route({
    method: 'POST',
    path: '/v1/partners/{partnerId}/devices:findByOwner',
    tags: ['partners'],
    description:
      "Finds devices claimed for customers. The results only contain devices registered to the reseller that's identified by the `partnerId` argument. The customer's devices purchased from other resellers don't appear in the results.",
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      partnerId: v.string(),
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
      customerId: v.optional(
        v.pipe(v.array(v.string()), v.description('The list of customer IDs to search for.')),
      ),
      googleWorkspaceCustomerId: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('The list of IDs of Google Workspace accounts to search for.'),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Required. The maximum number of devices to show in a page of results. Must be between 1 and 100 inclusive.',
          ),
        ),
      ),
      pageToken: v.optional(
        v.pipe(v.string(), v.description('A token specifying which result page to return.')),
      ),
      sectionType: v.optional(
        v.pipe(
          v.picklist([
            'SECTION_TYPE_UNSPECIFIED',
            'SECTION_TYPE_SIM_LOCK',
            'SECTION_TYPE_ZERO_TOUCH',
          ]),
          v.description("Required. The section type of the device's provisioning record."),
        ),
      ),
    }),
  )
  .output(FindDevicesByOwnerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1PartnersPartnerIdDevicesUnclaim = os
  .route({
    method: 'POST',
    path: '/v1/partners/{partnerId}/devices:unclaim',
    tags: ['partners'],
    description: 'Unclaims a device from a customer and removes it from zero-touch enrollment.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      partnerId: v.string(),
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
      deviceId: v.optional(
        v.pipe(v.string(), v.description('Required. The device ID returned by `ClaimDevice`.')),
      ),
      deviceIdentifier: v.optional(DeviceIdentifierSchema),
      sectionType: v.optional(
        v.pipe(
          v.picklist([
            'SECTION_TYPE_UNSPECIFIED',
            'SECTION_TYPE_SIM_LOCK',
            'SECTION_TYPE_ZERO_TOUCH',
          ]),
          v.description("Required. The section type of the device's provisioning record."),
        ),
      ),
      vacationModeDays: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The duration of the vacation unlock starting from when the request is processed. (1 day is treated as 24 hours)',
          ),
        ),
      ),
      vacationModeExpireTime: v.optional(
        v.pipe(v.string(), v.description('The expiration time of the vacation unlock.')),
      ),
    }),
  )
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1PartnersPartnerIdDevicesUnclaimAsync = os
  .route({
    method: 'POST',
    path: '/v1/partners/{partnerId}/devices:unclaimAsync',
    tags: ['partners'],
    description:
      'Unclaims a batch of devices for a customer asynchronously. Removes the devices from zero-touch enrollment. To learn more, read [Long‑running batch operations](/zero-touch/guides/how-it-works#operations).',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      partnerId: v.string(),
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
      unclaims: v.optional(
        v.pipe(
          v.array(PartnerUnclaimSchema),
          v.description('Required. The list of devices to unclaim.'),
        ),
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1PartnersPartnerIdDevicesUpdateMetadataAsync = os
  .route({
    method: 'POST',
    path: '/v1/partners/{partnerId}/devices:updateMetadataAsync',
    tags: ['partners'],
    description:
      'Updates the reseller metadata attached to a batch of devices. This method updates devices asynchronously and returns an `Operation` that can be used to track progress. Read [Long‑running batch operations](/zero-touch/guides/how-it-works#operations). Android Devices only.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      partnerId: v.string(),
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
      updates: v.optional(
        v.pipe(
          v.array(UpdateMetadataArgumentsSchema),
          v.description('Required. The list of metadata updates.'),
        ),
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Name = os
  .route({
    method: 'GET',
    path: '/v1/{name}',
    tags: ['partners'],
    description: 'Gets a device.',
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
  .output(DeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1Name = os
  .route({
    method: 'DELETE',
    path: '/v1/{name}',
    tags: ['customers'],
    description:
      'Deletes an unused configuration. The API call fails if the customer has devices with the configuration applied.',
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
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1Name = os
  .route({
    method: 'PATCH',
    path: '/v1/{name}',
    tags: ['customers'],
    description: "Updates a configuration's field values.",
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
      companyName: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Required. The name of the organization. Zero-touch enrollment shows this organization name to device users during device provisioning.',
          ),
        ),
      ),
      configurationId: v.optional(
        v.pipe(
          v.string(),
          v.description('Output only. The ID of the configuration. Assigned by the server.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      configurationName: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Required. A short name that describes the configuration's purpose. For example, _Sales team_ or _Temporary employees_. The zero-touch enrollment portal displays this name to IT admins.",
          ),
        ),
      ),
      contactEmail: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Required. The email address that device users can contact to get help. Zero-touch enrollment shows this email address to device users before device provisioning. The value is validated on input.',
          ),
        ),
      ),
      contactPhone: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Required. The telephone number that device users can call, using another device, to get help. Zero-touch enrollment shows this number to device users before device provisioning. Accepts numerals, spaces, the plus sign, hyphens, and parentheses.',
          ),
        ),
      ),
      customMessage: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A message, containing one or two sentences, to help device users get help or give them more details about what’s happening to their device. Zero-touch enrollment shows this message before the device is provisioned.',
          ),
        ),
      ),
      dpcExtras: v.optional(
        v.pipe(
          v.string(),
          v.description('The JSON-formatted EMM provisioning extras that are passed to the DPC.'),
        ),
      ),
      dpcResourcePath: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Required. The resource name of the selected DPC (device policy controller) in the format `customers/[CUSTOMER_ID]/dpcs/*`. To list the supported DPCs, call `customers.dpcs.list`.',
          ),
        ),
      ),
      isDefault: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "Required. Whether this is the default configuration that zero-touch enrollment applies to any new devices the organization purchases in the future. Only one customer configuration can be the default. Setting this value to `true`, changes the previous default configuration's `isDefault` value to `false`.",
          ),
        ),
      ),
    }),
  )
  .output(ConfigurationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ParentConfigurations = os
  .route({
    method: 'GET',
    path: '/v1/{parent}/configurations',
    tags: ['customers'],
    description: "Lists a customer's configurations.",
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
    }),
  )
  .output(CustomerListConfigurationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ParentConfigurations = os
  .route({
    method: 'POST',
    path: '/v1/{parent}/configurations',
    tags: ['customers'],
    description:
      'Creates a new configuration. Once created, a customer can apply the configuration to devices.',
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
      companyName: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Required. The name of the organization. Zero-touch enrollment shows this organization name to device users during device provisioning.',
          ),
        ),
      ),
      configurationId: v.optional(
        v.pipe(
          v.string(),
          v.description('Output only. The ID of the configuration. Assigned by the server.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      configurationName: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Required. A short name that describes the configuration's purpose. For example, _Sales team_ or _Temporary employees_. The zero-touch enrollment portal displays this name to IT admins.",
          ),
        ),
      ),
      contactEmail: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Required. The email address that device users can contact to get help. Zero-touch enrollment shows this email address to device users before device provisioning. The value is validated on input.',
          ),
        ),
      ),
      contactPhone: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Required. The telephone number that device users can call, using another device, to get help. Zero-touch enrollment shows this number to device users before device provisioning. Accepts numerals, spaces, the plus sign, hyphens, and parentheses.',
          ),
        ),
      ),
      customMessage: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A message, containing one or two sentences, to help device users get help or give them more details about what’s happening to their device. Zero-touch enrollment shows this message before the device is provisioned.',
          ),
        ),
      ),
      dpcExtras: v.optional(
        v.pipe(
          v.string(),
          v.description('The JSON-formatted EMM provisioning extras that are passed to the DPC.'),
        ),
      ),
      dpcResourcePath: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Required. The resource name of the selected DPC (device policy controller) in the format `customers/[CUSTOMER_ID]/dpcs/*`. To list the supported DPCs, call `customers.dpcs.list`.',
          ),
        ),
      ),
      isDefault: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "Required. Whether this is the default configuration that zero-touch enrollment applies to any new devices the organization purchases in the future. Only one customer configuration can be the default. Setting this value to `true`, changes the previous default configuration's `isDefault` value to `false`.",
          ),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Output only. The API resource name in the format `customers/[CUSTOMER_ID]/configurations/[CONFIGURATION_ID]`. Assigned by the server.',
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
    }),
  )
  .output(ConfigurationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ParentCustomers = os
  .route({
    method: 'GET',
    path: '/v1/{parent}/customers',
    tags: ['partners'],
    description: 'Lists the customers of the vendor.',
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
  .output(ListVendorCustomersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ParentCustomers = os
  .route({
    method: 'POST',
    path: '/v1/{parent}/customers',
    tags: ['partners'],
    description:
      'Creates a customer for zero-touch enrollment. After the method returns successfully, admin and owner roles can manage devices and EMM configs by calling API methods or using their zero-touch enrollment portal. The customer receives an email that welcomes them to zero-touch enrollment and explains how to sign into the portal.',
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
      customer: v.optional(CompanySchema),
    }),
  )
  .output(CompanySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ParentDevices = os
  .route({
    method: 'GET',
    path: '/v1/{parent}/devices',
    tags: ['customers'],
    description: "Lists a customer's devices.",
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
      pageSize: v.optional(v.string()),
      pageToken: v.optional(v.string()),
    }),
  )
  .output(CustomerListDevicesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ParentDevicesApplyConfiguration = os
  .route({
    method: 'POST',
    path: '/v1/{parent}/devices:applyConfiguration',
    tags: ['customers'],
    description:
      'Applies a Configuration to the device to register the device for zero-touch enrollment. After applying a configuration to a device, the device automatically provisions itself on first boot, or next factory reset.',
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
      configuration: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Required. The configuration applied to the device in the format `customers/[CUSTOMER_ID]/configurations/[CONFIGURATION_ID]`.',
          ),
        ),
      ),
      device: v.optional(DeviceReferenceSchema),
    }),
  )
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ParentDevicesRemoveConfiguration = os
  .route({
    method: 'POST',
    path: '/v1/{parent}/devices:removeConfiguration',
    tags: ['customers'],
    description: 'Removes a configuration from device.',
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
      device: v.optional(DeviceReferenceSchema),
    }),
  )
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ParentDevicesUnclaim = os
  .route({
    method: 'POST',
    path: '/v1/{parent}/devices:unclaim',
    tags: ['customers'],
    description:
      'Unclaims a device from a customer and removes it from zero-touch enrollment. After removing a device, a customer must contact their reseller to register the device into zero-touch enrollment again.',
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
      device: v.optional(DeviceReferenceSchema),
    }),
  )
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ParentDpcs = os
  .route({
    method: 'GET',
    path: '/v1/{parent}/dpcs',
    tags: ['customers'],
    description: 'Lists the DPCs (device policy controllers) that support zero-touch enrollment.',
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
    }),
  )
  .output(CustomerListDpcsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ParentVendors = os
  .route({
    method: 'GET',
    path: '/v1/{parent}/vendors',
    tags: ['partners'],
    description: 'Lists the vendors of the partner.',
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
  .output(ListVendorsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
