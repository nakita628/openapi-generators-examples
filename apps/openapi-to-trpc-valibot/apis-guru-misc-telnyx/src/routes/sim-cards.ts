import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        'page[number]': v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        'page[size]': v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
          20,
        ),
        include_sim_card_group: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({ examples: [true] }),
        ),
        'filter[sim_card_group_id]': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['47a1c2b0-cc7b-4ab1-bb98-b33fb0fc61b9'] }),
          ),
        ),
        'filter[tags]': v.optional(
          v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['personal', 'customers', 'active-customers']] }),
          ),
        ),
        'filter[iccid]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['89310410106543789301'] })),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(SimpleSIMCardSchema), meta: PaginationMetaSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimCardsActionsValidateRegistrationCodes: t.procedure
    .input(
      v.pipe(
        v.partial(v.object({ registration_codes: v.array(v.string()) })),
        v.description('The object containing the Array of SIM card registration codes.'),
        v.metadata({ examples: [{ registration_codes: ['123456780', '1231231230'] }] }),
      ),
    )
    .output(SIMCardRegistrationCodeValidationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSimCardsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        ),
        include_sim_card_group: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({ examples: [true] }),
        ),
      }),
    )
    .output(v.partial(v.object({ data: SIMCardSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSimCardsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ data: SIMCardSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSimCardsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        ),
        created_at: v.optional(
          v.pipe(
            v.string(),
            v.description('ISO 8601 formatted date-time indicating when the resource was created.'),
            v.metadata({ examples: ['2018-02-02T22:25:27.521Z'], readOnly: true }),
          ),
        ),
        iccid: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The ICCID is the identifier of the specific SIM card/chip. Each SIM is internationally identified by its integrated circuit card identifier (ICCID). ICCIDs are stored in the SIM card's memory and are also engraved or printed on the SIM card body during a process called personalization.\n",
            ),
            v.metadata({ examples: ['89310410106543789301'], readOnly: true }),
          ),
        ),
        imsi: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'SIM cards are identified on their individual operator networks by a unique International Mobile Subscriber Identity (IMSI). <br/>\nMobile network operators connect mobile phone calls and communicate with their market SIM cards using their IMSIs. The IMSI is stored in the Subscriber  Identity Module (SIM) inside the device and is sent by the device to the appropriate network. It is used to acquire the details of the device in the Home  Location Register (HLR) or the Visitor Location Register (VLR).\n',
            ),
            v.metadata({ examples: [81932214823362980], readOnly: true }),
          ),
        ),
        ipv4: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The SIM's address in the currently connected network. This IPv4 address is usually obtained dynamically, so it may vary according to the location or new connections.\n",
            ),
            v.metadata({ examples: ['192.168.0.0'], readOnly: true }),
          ),
        ),
        ipv6: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The SIM's address in the currently connected network. This IPv6 address is usually obtained dynamically, so it may vary according to the location or new connections.\n",
            ),
            v.metadata({ examples: ['2001:cdba:0000:0000:0000:0000:3257:9652'], readOnly: true }),
          ),
        ),
        msisdn: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Mobile Station International Subscriber Directory Number (MSISDN) is a number used to identify a mobile phone number internationally. <br/>\nMSISDN is defined by the E.164 numbering plan. It includes a country code and a National Destination Code which identifies the subscriber's operator.\n",
            ),
            v.metadata({ examples: ['+13109976224'], readOnly: true }),
          ),
        ),
        record_type: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['sim_card'], readOnly: true })),
        ),
        sim_card_group_id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              "The group SIMCardGroup identification. This attribute can be <code>null</code> when it's present in an associated resource.",
            ),
            v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist([
              'registering',
              'enabling',
              'enabled',
              'disabling',
              'disabled',
              'data_limit_exceeded',
            ]),
            v.description(
              'The current status of the SIM card. It will be one of the following: <br/>\n<ul>\n <li><code>registering</code> - the card is being registered</li>\n <li><code>enabling</code> - the card is being enabled</li>\n <li><code>enabled</code> - the card is enabled and ready for use</li>\n <li><code>disabling</code> - the card is being disabled</li>\n <li><code>disabled</code> - the card has been disabled and cannot be used</li>\n <li><code>data_limit_exceeded</code> - the card has exceeded its data consumption limit</li>\n</ul>\nTransitioning between the enabled and disabled states may take a period of time.\n',
            ),
            v.metadata({ examples: ['enabled'], readOnly: true }),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Searchable tags associated with the SIM card'),
            v.metadata({ examples: [['personal', 'customers', 'active-customers']] }),
          ),
        ),
        updated_at: v.optional(
          v.pipe(
            v.string(),
            v.description('ISO 8601 formatted date-time indicating when the resource was updated.'),
            v.metadata({ examples: ['2018-02-02T22:25:27.521Z'], readOnly: true }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: SIMCardSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimCardsIdActionsDisable: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ data: SimpleSIMCardSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimCardsIdActionsEnable: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ data: SimpleSIMCardSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimCardsIdActionsSetStandby: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ data: SimpleSIMCardSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSimCardsSimCardIdNetworkPreferences: t.procedure
    .input(
      v.object({
        sim_card_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        ),
        include_ota_updates: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({ examples: [true] }),
        ),
      }),
    )
    .output(v.partial(v.object({ data: SIMCardNetworkPreferenceWithOTAUpdatesSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSimCardsSimCardIdNetworkPreferences: t.procedure
    .input(
      v.object({
        sim_card_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        ),
        mobile_operator_networks_preferences: v.optional(
          v.pipe(
            v.array(MobileOperatorNetworkPreferencesRequestSchema),
            v.description(
              'A list of mobile operator networks and the priority that should be applied when the SIM is connecting to the network.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: SIMCardNetworkPreferenceWithOTAUpdatesSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSimCardsSimCardIdNetworkPreferences: t.procedure
    .input(
      v.object({
        sim_card_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ data: SIMCardNetworkPreferenceWithOTAUpdatesSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSimCardsSimCardIdPublicIp: t.procedure
    .input(
      v.object({
        sim_card_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ data: SIMCardPublicIPSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimCardsSimCardIdPublicIp: t.procedure
    .input(
      v.object({
        sim_card_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ data: SIMCardPublicIPSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSimCardsSimCardIdPublicIp: t.procedure
    .input(
      v.object({
        sim_card_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ data: SIMCardPublicIPSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSimCardsSimCardIdWirelessConnectivityLogs: t.procedure
    .input(
      v.object({
        'page[number]': v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        'page[size]': v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
          20,
        ),
        sim_card_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({ data: v.array(WirelessConnectivityLogSchema), meta: PaginationMetaSchema }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
