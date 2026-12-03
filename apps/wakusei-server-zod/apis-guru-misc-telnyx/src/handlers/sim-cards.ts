import { os } from '@orpc/server'
import * as z from 'zod'
import {
  MobileOperatorNetworkPreferencesRequestSchema,
  PaginationMetaSchema,
  SIMCardNetworkPreferenceWithOTAUpdatesSchema,
  SIMCardPublicIPSchema,
  SIMCardRegistrationCodeValidationsSchema,
  SIMCardSchema,
  SimpleSIMCardSchema,
  WirelessConnectivityLogSchema,
} from '../components'

export const getSimCards = os
  .route({
    method: 'GET',
    path: '/sim_cards',
    tags: ['SIM Cards'],
    summary: 'Get all SIM cards',
    description: 'Get all SIM cards belonging to the user that match the given filters.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      'page[number]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      'page[size]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(20)
        .exactOptional(),
      include_sim_card_group: z
        .stringbool()
        .default(false)
        .meta({ examples: [true] })
        .exactOptional(),
      'filter[sim_card_group_id]': z
        .uuid()
        .meta({ examples: ['47a1c2b0-cc7b-4ab1-bb98-b33fb0fc61b9'] })
        .exactOptional(),
      'filter[tags]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ examples: [['personal', 'customers', 'active-customers']] })
        .exactOptional(),
      'filter[iccid]': z
        .string()
        .meta({ examples: ['89310410106543789301'] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(SimpleSIMCardSchema).exactOptional(),
      meta: PaginationMetaSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSimCardsActionsValidateRegistrationCodes = os
  .route({
    method: 'POST',
    path: '/sim_cards/actions/validate_registration_codes',
    tags: ['SIM Cards'],
    summary: 'Validate SIM cards registration codes',
    description: 'It validates whether SIM card registration codes are valid or not.',
    successDescription: 'Successful',
  })
  .input(
    z
      .object({ registration_codes: z.array(z.string()).exactOptional() })
      .meta({
        description: 'The object containing the Array of SIM card registration codes.',
        examples: [{ registration_codes: ['123456780', '1231231230'] }],
      }),
  )
  .output(SIMCardRegistrationCodeValidationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSimCardsId = os
  .route({
    method: 'GET',
    path: '/sim_cards/{id}',
    tags: ['SIM Cards'],
    summary: 'Get SIM card',
    description: 'Returns the details regarding a specific SIM card.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
      include_sim_card_group: z
        .stringbool()
        .default(false)
        .meta({ examples: [true] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: SIMCardSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSimCardsId = os
  .route({
    method: 'DELETE',
    path: '/sim_cards/{id}',
    tags: ['SIM Cards'],
    summary: 'Deletes a SIM card',
    description:
      "The SIM card will be decommissioned, removed from your account and you will stop being charged.<br />The SIM card won't be able to connect to the network after the deletion is completed, thus making it impossible to consume data.<br/>\nTransitioning to the disabled state may take a period of time.</br>\nUntil the transition is completed, the SIM card status will be disabling <code>disabling</code>.<br />In order to re-enable the SIM card, you will need to re-register it.",
    successDescription: 'Successful response',
  })
  .input(z.object({ id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }) }))
  .output(z.object({ data: SIMCardSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSimCardsId = os
  .route({
    method: 'PATCH',
    path: '/sim_cards/{id}',
    tags: ['SIM Cards'],
    summary: 'Update a SIM card',
    description: "Updates a SIM card's group and tags",
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
      created_at: z
        .string()
        .meta({
          description: 'ISO 8601 formatted date-time indicating when the resource was created.',
          examples: ['2018-02-02T22:25:27.521Z'],
          readOnly: true,
        })
        .exactOptional(),
      iccid: z
        .string()
        .meta({
          description:
            "The ICCID is the identifier of the specific SIM card/chip. Each SIM is internationally identified by its integrated circuit card identifier (ICCID). ICCIDs are stored in the SIM card's memory and are also engraved or printed on the SIM card body during a process called personalization.\n",
          examples: ['89310410106543789301'],
          readOnly: true,
        })
        .exactOptional(),
      imsi: z
        .string()
        .meta({
          description:
            'SIM cards are identified on their individual operator networks by a unique International Mobile Subscriber Identity (IMSI). <br/>\nMobile network operators connect mobile phone calls and communicate with their market SIM cards using their IMSIs. The IMSI is stored in the Subscriber  Identity Module (SIM) inside the device and is sent by the device to the appropriate network. It is used to acquire the details of the device in the Home  Location Register (HLR) or the Visitor Location Register (VLR).\n',
          examples: [81932214823362980],
          readOnly: true,
        })
        .exactOptional(),
      ipv4: z
        .string()
        .meta({
          description:
            "The SIM's address in the currently connected network. This IPv4 address is usually obtained dynamically, so it may vary according to the location or new connections.\n",
          examples: ['192.168.0.0'],
          readOnly: true,
        })
        .exactOptional(),
      ipv6: z
        .string()
        .meta({
          description:
            "The SIM's address in the currently connected network. This IPv6 address is usually obtained dynamically, so it may vary according to the location or new connections.\n",
          examples: ['2001:cdba:0000:0000:0000:0000:3257:9652'],
          readOnly: true,
        })
        .exactOptional(),
      msisdn: z
        .string()
        .meta({
          description:
            "Mobile Station International Subscriber Directory Number (MSISDN) is a number used to identify a mobile phone number internationally. <br/>\nMSISDN is defined by the E.164 numbering plan. It includes a country code and a National Destination Code which identifies the subscriber's operator.\n",
          examples: ['+13109976224'],
          readOnly: true,
        })
        .exactOptional(),
      record_type: z
        .string()
        .meta({ examples: ['sim_card'], readOnly: true })
        .exactOptional(),
      sim_card_group_id: z
        .uuid()
        .meta({
          description:
            "The group SIMCardGroup identification. This attribute can be <code>null</code> when it's present in an associated resource.",
          examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
        })
        .exactOptional(),
      status: z
        .enum([
          'registering',
          'enabling',
          'enabled',
          'disabling',
          'disabled',
          'data_limit_exceeded',
        ])
        .meta({
          description:
            'The current status of the SIM card. It will be one of the following: <br/>\n<ul>\n <li><code>registering</code> - the card is being registered</li>\n <li><code>enabling</code> - the card is being enabled</li>\n <li><code>enabled</code> - the card is enabled and ready for use</li>\n <li><code>disabling</code> - the card is being disabled</li>\n <li><code>disabled</code> - the card has been disabled and cannot be used</li>\n <li><code>data_limit_exceeded</code> - the card has exceeded its data consumption limit</li>\n</ul>\nTransitioning between the enabled and disabled states may take a period of time.\n',
          examples: ['enabled'],
          readOnly: true,
        })
        .exactOptional(),
      tags: z
        .array(z.string())
        .meta({
          description: 'Searchable tags associated with the SIM card',
          examples: [['personal', 'customers', 'active-customers']],
        })
        .exactOptional(),
      updated_at: z
        .string()
        .meta({
          description: 'ISO 8601 formatted date-time indicating when the resource was updated.',
          examples: ['2018-02-02T22:25:27.521Z'],
          readOnly: true,
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: SIMCardSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSimCardsIdActionsDisable = os
  .route({
    method: 'POST',
    path: '/sim_cards/{id}/actions/disable',
    tags: ['SIM Cards'],
    summary: 'Request a SIM card disable',
    description:
      "The SIM card won't be able to connect to the network after the disabling is completed, thus making it impossible to consume data.<br/>\nTransitioning to the disabled state may take a period of time.</br>\nUntil the transition is completed, the SIM card status will be <code>disabling</code>.\n",
    successStatus: 202,
    successDescription: 'Successful response',
  })
  .input(z.object({ id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }) }))
  .output(z.object({ data: SimpleSIMCardSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSimCardsIdActionsEnable = os
  .route({
    method: 'POST',
    path: '/sim_cards/{id}/actions/enable',
    tags: ['SIM Cards'],
    summary: 'Request a SIM card enable',
    description:
      'The SIM card will be able to connect to the network once the enabling is complete, thus making it possible to consume data.<br/>\nTo enable a SIM card, it must be associated with SIM card group.<br/>\nTransitioning to the enabled state may take a period of time. Until the transition is completed, the SIM card status will be <code>enabling</code>.\n',
    successStatus: 202,
    successDescription: 'Successful response',
  })
  .input(z.object({ id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }) }))
  .output(z.object({ data: SimpleSIMCardSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSimCardsIdActionsSetStandby = os
  .route({
    method: 'POST',
    path: '/sim_cards/{id}/actions/set_standby',
    tags: ['SIM Cards'],
    summary: 'Request setting a SIM card to standby',
    description:
      'The SIM card will be able to connect to the network once the process to set it to standby has been completed, thus making it possible to consume data.<br/>\nTo set a SIM card to standby, it must be associated with SIM card group.<br/>\nTransitioning to the standby state may take a period of time. Until the transition is completed, the SIM card status will be <code>setting_standby</code>.\n',
    successStatus: 202,
    successDescription: 'Successful response',
  })
  .input(z.object({ id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }) }))
  .output(z.object({ data: SimpleSIMCardSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSimCardsSimCardIdNetworkPreferences = os
  .route({
    method: 'GET',
    path: '/sim_cards/{sim_card_id}/network_preferences',
    tags: ['SIM Cards'],
    summary: 'Get network preferences',
    description: 'It returns the network preferences currently applied in the SIM card.\n',
    successDescription: 'A successful network preferences definition response.',
  })
  .input(
    z.object({
      sim_card_id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
      include_ota_updates: z
        .stringbool()
        .default(false)
        .meta({ examples: [true] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: SIMCardNetworkPreferenceWithOTAUpdatesSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSimCardsSimCardIdNetworkPreferences = os
  .route({
    method: 'PUT',
    path: '/sim_cards/{sim_card_id}/network_preferences',
    tags: ['SIM Cards'],
    summary: 'Set network preferences',
    description:
      'This API allows setting or updating a SIM card network preference. <br/><br/>\nEvery SIM card has default network preferences defined on Telnyx. These preferences will determine how a SIMCard will connect to the network by considering a list of preferable operators.<br/><br/>\nThere can be multiple scenarios where an operator can be preferred over another, for example, when a specific mobile operator can provide better network latency or better pricing.\n',
    successStatus: 202,
    successDescription:
      "A successful network preferences definition response. <br/><br/>\nThe sent mobile_operator_networks_preferences parameter won't be applied to the main resource right away - this is an asynchronous operation. While interacting with this API, you will face the following scenarios:\n\n  * The first request for this API will return an empty mobile_operator_networks_preferences with an in-progress OTA update resource in the ota_updates node containing the exact sent parameters to indicate the operation progress. The value will be applied to the principal object when the OTA update finishes its processing, thus indicating the SIM card network preference current state. \n  * The subsequent requests will contain the current state, that is what's applied to the SIM card settings, and return the related OTA update in the ota_updates node.\n  \nThe returned OTA updated (present in the ota_updates node) will, by default, be the resource related to the operation, not all of them.",
  })
  .input(
    z.object({
      sim_card_id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
      mobile_operator_networks_preferences: z
        .array(MobileOperatorNetworkPreferencesRequestSchema)
        .meta({
          description:
            'A list of mobile operator networks and the priority that should be applied when the SIM is connecting to the network.',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: SIMCardNetworkPreferenceWithOTAUpdatesSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSimCardsSimCardIdNetworkPreferences = os
  .route({
    method: 'DELETE',
    path: '/sim_cards/{sim_card_id}/network_preferences',
    tags: ['SIM Cards'],
    summary: 'DELETE network preferences',
    description:
      'This API asynchronously removes the custom-defined network preferences settings. After this operation is done the Telnyx default settings, the same applied for an unaltered SIM card, will be in place.\n',
    successStatus: 202,
    successDescription:
      "A successful network preferences deletion response. <br/><br/>\nThe delete won't be done right away - this is an asynchronous operation. The request will return the resource with an in-progress OTA update resource (in the ota_updates node) representing the delete operation. Similarly to the PUT API, the resource will only be deleted when the OTA updated is successfully completed.",
  })
  .input(
    z.object({
      sim_card_id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
    }),
  )
  .output(z.object({ data: SIMCardNetworkPreferenceWithOTAUpdatesSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSimCardsSimCardIdPublicIp = os
  .route({
    method: 'GET',
    path: '/sim_cards/{sim_card_id}/public_ip',
    tags: ['SIM Cards'],
    summary: 'Get SIM card public IP definition',
    description: 'It returns the public IP requested for a SIM card.\n',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      sim_card_id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
    }),
  )
  .output(z.object({ data: SIMCardPublicIPSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSimCardsSimCardIdPublicIp = os
  .route({
    method: 'POST',
    path: '/sim_cards/{sim_card_id}/public_ip',
    tags: ['SIM Cards'],
    summary: 'Set SIM card public IP',
    description:
      'This API will asynchronously map a random public IP to a SIM card, making it reachable on the public internet. <br/><br/>\n The request will return the resource as "provisioning" right away, and it\'ll eventually get "provisioned", meaning it completed the setup. <br/><br/>\n Setting up a public IP will generate charges, and we won\'t be able to provide the IP if the account doesn\'t have a balance. In that case, this operation will succeed, but its status will change to failed eventually, and the resource will be updated with the associated status. The IP resource will need to be deleted and re-created with our DELETE and POST APIs in this scenario.',
    successStatus: 202,
    successDescription:
      "A successful response on an asynchronous operation. The content in this response represents the current status of the public IP. But, it'll change during the operation processing.",
  })
  .input(
    z.object({
      sim_card_id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
    }),
  )
  .output(z.object({ data: SIMCardPublicIPSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSimCardsSimCardIdPublicIp = os
  .route({
    method: 'DELETE',
    path: '/sim_cards/{sim_card_id}/public_ip',
    tags: ['SIM Cards'],
    summary: 'Delete SIM card public IP',
    description: 'This API asynchronously removes an existing public IP from a SIM card.\n',
    successDescription:
      'A successful and synchronous decommission of a public IP. This response happens when no further processing is required. Therefore, a new public IP can be requested right away.',
  })
  .input(
    z.object({
      sim_card_id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
    }),
  )
  .output(z.object({ data: SIMCardPublicIPSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSimCardsSimCardIdWirelessConnectivityLogs = os
  .route({
    method: 'GET',
    path: '/sim_cards/{sim_card_id}/wireless_connectivity_logs',
    tags: ['SIM Cards'],
    summary: 'List wireless connectivity logs',
    description:
      'This API allows listing a paginated collection of Wireless Connectivity Logs associated with a SIM Card, for troubleshooting purposes.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      sim_card_id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
      'page[number]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      'page[size]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(20)
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(WirelessConnectivityLogSchema).exactOptional(),
      meta: PaginationMetaSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
