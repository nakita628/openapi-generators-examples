import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const simCardsRouter = t.router({
  getSimCards: t.procedure
    .input(
      z.object({
        'page[number]': z.int().min(1).default(1).exactOptional(),
        'page[size]': z.int().min(1).max(250).default(20).exactOptional(),
        include_sim_card_group: z
          .boolean()
          .default(false)
          .meta({ examples: [true] })
          .exactOptional(),
        'filter[sim_card_group_id]': z
          .uuid()
          .meta({ examples: ['47a1c2b0-cc7b-4ab1-bb98-b33fb0fc61b9'] })
          .exactOptional(),
        'filter[tags]': z
          .array(z.string())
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimCardsActionsValidateRegistrationCodes: t.procedure
    .input(
      z
        .object({ registration_codes: z.array(z.string()).exactOptional() })
        .meta({
          description: 'The object containing the Array of SIM card registration codes.',
          examples: [{ registration_codes: ['123456780', '1231231230'] }],
        }),
    )
    .output(SIMCardRegistrationCodeValidationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSimCardsId: t.procedure
    .input(
      z.object({
        id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        include_sim_card_group: z
          .boolean()
          .default(false)
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: SIMCardSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSimCardsId: t.procedure
    .input(z.object({ id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }) }))
    .output(z.object({ data: SIMCardSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSimCardsId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimCardsIdActionsDisable: t.procedure
    .input(z.object({ id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }) }))
    .output(z.object({ data: SimpleSIMCardSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimCardsIdActionsEnable: t.procedure
    .input(z.object({ id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }) }))
    .output(z.object({ data: SimpleSIMCardSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimCardsIdActionsSetStandby: t.procedure
    .input(z.object({ id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }) }))
    .output(z.object({ data: SimpleSIMCardSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSimCardsSimCardIdNetworkPreferences: t.procedure
    .input(
      z.object({
        sim_card_id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        include_ota_updates: z
          .boolean()
          .default(false)
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: SIMCardNetworkPreferenceWithOTAUpdatesSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSimCardsSimCardIdNetworkPreferences: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSimCardsSimCardIdNetworkPreferences: t.procedure
    .input(
      z.object({
        sim_card_id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
      }),
    )
    .output(z.object({ data: SIMCardNetworkPreferenceWithOTAUpdatesSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSimCardsSimCardIdPublicIp: t.procedure
    .input(
      z.object({
        sim_card_id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
      }),
    )
    .output(z.object({ data: SIMCardPublicIPSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimCardsSimCardIdPublicIp: t.procedure
    .input(
      z.object({
        sim_card_id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
      }),
    )
    .output(z.object({ data: SIMCardPublicIPSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSimCardsSimCardIdPublicIp: t.procedure
    .input(
      z.object({
        sim_card_id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
      }),
    )
    .output(z.object({ data: SIMCardPublicIPSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSimCardsSimCardIdWirelessConnectivityLogs: t.procedure
    .input(
      z.object({
        'page[number]': z.int().min(1).default(1).exactOptional(),
        'page[size]': z.int().min(1).max(250).default(20).exactOptional(),
        sim_card_id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
      }),
    )
    .output(
      z.object({
        data: z.array(WirelessConnectivityLogSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
