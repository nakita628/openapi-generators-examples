import * as v from 'valibot'

export const AULocalAccountIdentificationSchema = v.strictObject({
  accountNumber: v.pipe(
    v.pipe(v.string(), v.minCodePoints(5), v.maxCodePoints(9)),
    v.description('The bank account number, without separators or whitespace.'),
  ),
  bsbCode: v.pipe(
    v.pipe(v.string(), v.codePoints(6)),
    v.description(
      'The 6-digit [Bank State Branch (BSB) code](https://en.wikipedia.org/wiki/Bank_state_branch), without separators or whitespace.',
    ),
  ),
  type: v.pipe(v.optional(v.literal('auLocal'), 'auLocal'), v.description('**auLocal**')),
})

export type AULocalAccountIdentificationSchema = v.InferOutput<
  typeof AULocalAccountIdentificationSchema
>

export const AdditionalBankIdentificationSchema = v.partial(
  v.strictObject({
    code: v.pipe(v.string(), v.description('The value of the additional bank identification.')),
    type: v.pipe(
      v.picklist(['auBsbCode', 'caRoutingNumber', 'gbSortCode', 'usRoutingNumber']),
      v.description(
        'The type of additional bank identification, depending on the country.\n\nPossible values:\n\n * **auBsbCode**: The 6-digit [Australian Bank State Branch (BSB) code](https://en.wikipedia.org/wiki/Bank_state_branch), without separators or spaces.\n * **caRoutingNumber**: The 9-digit [Canadian routing number](https://en.wikipedia.org/wiki/Routing_number_(Canada)), in EFT format, without separators or spaces.\n * **gbSortCode**: The 6-digit [UK sort code](https://en.wikipedia.org/wiki/Sort_code), without separators or spaces\n * **usRoutingNumber**: The 9-digit [routing number](https://en.wikipedia.org/wiki/ABA_routing_transit_number), without separators or spaces.',
      ),
    ),
  }),
)

export type AdditionalBankIdentificationSchema = v.InferOutput<
  typeof AdditionalBankIdentificationSchema
>

export const AddressSchema = v.strictObject({
  city: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(3)),
      v.description(
        'The name of the city.\n\nSupported characters: **[a-z] [A-Z] [0-9] . - — / # , ’ ° ( ) : ; [ ] & \\ |** and Space.\n\n> Required when the `category` is **card**.\n',
      ),
    ),
  ),
  country: v.pipe(
    v.string(),
    v.description(
      'The two-character ISO 3166-1 alpha-2 country code. For example, **US**, **NL**, or **GB**.',
    ),
  ),
  line1: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The first line of the street address.\n\nSupported characters: **[a-z] [A-Z] [0-9] . - — / # , ’ ° ( ) : ; [ ] & \\ |** and Space.\n\n> Required when the `category` is **card**.\n',
      ),
    ),
  ),
  line2: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The second line of the street address.\n\nSupported characters: **[a-z] [A-Z] [0-9] . - — / # , ’ ° ( ) : ; [ ] & \\ |** and Space.\n\n> Required when the `category` is **card**.\n',
      ),
    ),
  ),
  postalCode: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(3)),
      v.description(
        'The postal code.\nMaximum length:\n* 5 digits for an address in the US.\n* 10 characters for an address in all other countries.\n\nSupported characters: **[a-z] [A-Z] [0-9]** and Space.\n\n> Required for addresses in the US.\n',
      ),
    ),
  ),
  stateOrProvince: v.optional(
    v.pipe(
      v.string(),
      v.description(
        '   The two-letter ISO 3166-2 state or province code. For example, **CA** in the US or **ON** in Canada.\n\n   > Required for the US and Canada.\n',
      ),
    ),
  ),
})

export type AddressSchema = v.InferOutput<typeof AddressSchema>

export const LegSchema = v.partial(
  v.strictObject({
    arrivalAirportCode: v.pipe(
      v.string(),
      v.description(
        'The IATA 3-letter airport code of the destination airport. This field is required if the airline data includes leg details.',
      ),
    ),
    basicFareCode: v.pipe(v.string(), v.description('The basic fare code for this leg.')),
    carrierCode: v.pipe(
      v.string(),
      v.description('IATA code of the carrier operating the flight.'),
    ),
    departureAirportCode: v.pipe(
      v.string(),
      v.description(
        'The IATA three-letter airport code of the departure airport. This field is required if the airline data includes leg details',
      ),
    ),
    departureDate: v.pipe(v.string(), v.description('The flight departure date.')),
    flightNumber: v.pipe(v.string(), v.description('The flight identifier.')),
  }),
)

export type LegSchema = v.InferOutput<typeof LegSchema>

export const AirlineSchema = v.partial(
  v.strictObject({
    legs: v.pipe(
      v.array(LegSchema),
      v.description('Details about the flight legs for this ticket.'),
    ),
    ticketNumber: v.pipe(v.string(), v.description("The ticket's unique identifier")),
  }),
)

export type AirlineSchema = v.InferOutput<typeof AirlineSchema>

export const AmountSchema = v.object({
  currency: v.pipe(
    v.string(),
    v.description(
      'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes) of the amount.',
    ),
  ),
  value: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description(
      'The numeric value of the amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes#minor-units).',
    ),
  ),
})

export type AmountSchema = v.InferOutput<typeof AmountSchema>

export const AmountAdjustmentSchema = v.partial(
  v.strictObject({
    amount: v.pipe(AmountSchema, v.description('The adjustment amount.')),
    amountAdjustmentType: v.pipe(
      v.picklist(['atmMarkup', 'authHoldReserve', 'exchange', 'forexMarkup']),
      v.description(
        'The type of markup that is applied to an authorised payment.\n\nPossible values: **exchange**, **forexMarkup**, **authHoldReserve**, **atmMarkup**.',
      ),
    ),
    basepoints: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The basepoints associated with the applied markup.'),
    ),
  }),
)

export type AmountAdjustmentSchema = v.InferOutput<typeof AmountAdjustmentSchema>

export const ApproveTransfersRequestSchema = v.partial(
  v.strictObject({
    transferIds: v.pipe(
      v.array(v.string()),
      v.description('Contains the unique identifiers of the transfers that you want to approve.'),
    ),
  }),
)

export type ApproveTransfersRequestSchema = v.InferOutput<typeof ApproveTransfersRequestSchema>

export const BRLocalAccountIdentificationSchema = v.strictObject({
  accountNumber: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(10)),
    v.description('The bank account number, without separators or whitespace.'),
  ),
  bankCode: v.pipe(
    v.pipe(v.string(), v.codePoints(3)),
    v.description('The 3-digit bank code, with leading zeros.'),
  ),
  branchNumber: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4)),
    v.description('The bank account branch number, without separators or whitespace.'),
  ),
  ispb: v.optional(
    v.pipe(
      v.pipe(v.string(), v.codePoints(8)),
      v.description('The 8-digit ISPB, with leading zeros.'),
    ),
  ),
  type: v.pipe(v.optional(v.literal('brLocal'), 'brLocal'), v.description('**brLocal**')),
})

export type BRLocalAccountIdentificationSchema = v.InferOutput<
  typeof BRLocalAccountIdentificationSchema
>

export const BalanceMutationSchema = v.partial(
  v.strictObject({
    balance: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        "The amount in the payment's currency that is debited or credited on the balance accounting register.",
      ),
    ),
    currency: v.pipe(
      v.string(),
      v.description(
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
      ),
    ),
    received: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        "The amount in the payment's currency that is debited or credited on the received accounting register.",
      ),
    ),
    reserved: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        "The amount in the payment's currency that is debited or credited on the reserved accounting register.",
      ),
    ),
  }),
)

export type BalanceMutationSchema = v.InferOutput<typeof BalanceMutationSchema>

export const PartyIdentificationSchema = v.strictObject({
  address: v.optional(
    v.pipe(AddressSchema, v.description('The address of the bank account or card owner.')),
  ),
  dateOfBirth: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description(
        'The date of birth of the individual in [ISO-8601](https://www.w3.org/TR/NOTE-datetime) format. For example, **YYYY-MM-DD**.\n\nAllowed only when `type` is **individual**.',
      ),
    ),
  ),
  email: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(254)),
      v.description(
        'The email address of the organization or individual. Maximum length: 254 characters.',
      ),
    ),
  ),
  firstName: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The first name of the individual.\n\nSupported characters: [a-z] [A-Z] - . / — and space.\n\nThis parameter is:\n- Allowed only when `type` is **individual**.\n- Required when `category` is **card**.',
      ),
    ),
  ),
  fullName: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The full name of the entity that owns the bank account or card.\n\nSupported characters: [a-z] [A-Z] [0-9] , . ; : - — / \\ + & ! ? @ ( ) " \' and space.\n\nRequired when `category` is **bank**.',
      ),
    ),
  ),
  lastName: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The last name of the individual.\n\nSupported characters: [a-z] [A-Z] - . / — and space.\n\nThis parameter is:\n- Allowed only when `type` is **individual**.\n- Required when `category` is **card**.',
      ),
    ),
  ),
  reference: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(150)),
      v.description(
        "A unique reference to identify the party or counterparty involved in the transfer. For example, your client's unique wallet or payee ID.\n\nRequired when you include `cardIdentification.storedPaymentMethodId`.",
      ),
    ),
  ),
  type: v.pipe(
    v.optional(v.picklist(['individual', 'organization', 'unknown']), 'unknown'),
    v.description(
      'The type of entity that owns the bank account or card.\n\nPossible values: **individual**, **organization**, or **unknown**.\n\nRequired when `category` is **card**. In this case, the value must be **individual**.',
    ),
  ),
  url: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('The URL of the organization or individual. Maximum length: 255 characters.'),
    ),
  ),
})

export type PartyIdentificationSchema = v.InferOutput<typeof PartyIdentificationSchema>

export const CALocalAccountIdentificationSchema = v.strictObject({
  accountNumber: v.pipe(
    v.pipe(v.string(), v.minCodePoints(5), v.maxCodePoints(12)),
    v.description('The 5- to 12-digit bank account number, without separators or whitespace.'),
  ),
  accountType: v.pipe(
    v.optional(v.picklist(['checking', 'savings']), 'checking'),
    v.description(
      'The bank account type.\n\nPossible values: **checking** or **savings**. Defaults to **checking**.',
    ),
  ),
  institutionNumber: v.pipe(
    v.pipe(v.string(), v.codePoints(3)),
    v.description('The 3-digit institution number, without separators or whitespace.'),
  ),
  transitNumber: v.pipe(
    v.pipe(v.string(), v.codePoints(5)),
    v.description('The 5-digit transit number, without separators or whitespace.'),
  ),
  type: v.pipe(v.optional(v.literal('caLocal'), 'caLocal'), v.description('**caLocal**')),
})

export type CALocalAccountIdentificationSchema = v.InferOutput<
  typeof CALocalAccountIdentificationSchema
>

export const CZLocalAccountIdentificationSchema = v.strictObject({
  accountNumber: v.pipe(
    v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(17)),
    v.description(
      'The 2- to 16-digit bank account number (Číslo účtu) in the following format:\n\n- The optional prefix (předčíslí).\n\n- The required second part (základní část) which must be at least two non-zero digits.\n\nExamples:\n\n- **19-123457** (with prefix)\n\n- **123457** (without prefix)\n\n- **000019-0000123457** (with prefix, normalized)\n\n- **000000-0000123457** (without prefix, normalized)',
    ),
  ),
  bankCode: v.pipe(
    v.pipe(v.string(), v.codePoints(4)),
    v.description('The 4-digit bank code (Kód banky), without separators or whitespace.'),
  ),
  type: v.pipe(v.optional(v.literal('czLocal'), 'czLocal'), v.description('**czLocal**')),
})

export type CZLocalAccountIdentificationSchema = v.InferOutput<
  typeof CZLocalAccountIdentificationSchema
>

export const DKLocalAccountIdentificationSchema = v.strictObject({
  accountNumber: v.pipe(
    v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(10)),
    v.description(
      'The 4-10 digits bank account number (Kontonummer) (without separators or whitespace).',
    ),
  ),
  bankCode: v.pipe(
    v.pipe(v.string(), v.codePoints(4)),
    v.description(
      'The 4-digit bank code (Registreringsnummer) (without separators or whitespace).',
    ),
  ),
  type: v.pipe(v.optional(v.literal('dkLocal'), 'dkLocal'), v.description('**dkLocal**')),
})

export type DKLocalAccountIdentificationSchema = v.InferOutput<
  typeof DKLocalAccountIdentificationSchema
>

export const HKLocalAccountIdentificationSchema = v.strictObject({
  accountNumber: v.pipe(
    v.pipe(v.string(), v.minCodePoints(9), v.maxCodePoints(17)),
    v.description(
      'The 9- to 17-digit bank account number, without separators or whitespace. Starts with the 3-digit branch code.',
    ),
  ),
  clearingCode: v.pipe(
    v.pipe(v.string(), v.codePoints(3)),
    v.description('The 3-digit clearing code, without separators or whitespace.'),
  ),
  type: v.pipe(v.optional(v.literal('hkLocal'), 'hkLocal'), v.description('**hkLocal**')),
})

export type HKLocalAccountIdentificationSchema = v.InferOutput<
  typeof HKLocalAccountIdentificationSchema
>

export const HULocalAccountIdentificationSchema = v.strictObject({
  accountNumber: v.pipe(
    v.pipe(v.string(), v.codePoints(24)),
    v.description('The 24-digit bank account number, without separators or whitespace.'),
  ),
  type: v.pipe(v.optional(v.literal('huLocal'), 'huLocal'), v.description('**huLocal**')),
})

export type HULocalAccountIdentificationSchema = v.InferOutput<
  typeof HULocalAccountIdentificationSchema
>

export const IbanAccountIdentificationSchema = v.strictObject({
  bic: v.optional(
    v.pipe(v.string(), v.description("The bank's 8- or 11-character BIC or SWIFT code.")),
  ),
  iban: v.pipe(
    v.string(),
    v.description(
      'The international bank account number as defined in the [ISO-13616](https://www.iso.org/standard/81090.html) standard.',
    ),
  ),
  type: v.pipe(v.optional(v.literal('iban'), 'iban'), v.description('**iban**')),
})

export type IbanAccountIdentificationSchema = v.InferOutput<typeof IbanAccountIdentificationSchema>

export const NOLocalAccountIdentificationSchema = v.strictObject({
  accountNumber: v.pipe(
    v.pipe(v.string(), v.codePoints(11)),
    v.description('The 11-digit bank account number, without separators or whitespace.'),
  ),
  type: v.pipe(v.optional(v.literal('noLocal'), 'noLocal'), v.description('**noLocal**')),
})

export type NOLocalAccountIdentificationSchema = v.InferOutput<
  typeof NOLocalAccountIdentificationSchema
>

export const NZLocalAccountIdentificationSchema = v.strictObject({
  accountNumber: v.pipe(
    v.pipe(v.string(), v.minCodePoints(15), v.maxCodePoints(16)),
    v.description(
      'The 15-16 digit bank account number. The first 2 digits are the bank number, the next 4 digits are the branch number, the next 7 digits are the account number, and the final 2-3 digits are the suffix.',
    ),
  ),
  type: v.pipe(v.optional(v.literal('nzLocal'), 'nzLocal'), v.description('**nzLocal**')),
})

export type NZLocalAccountIdentificationSchema = v.InferOutput<
  typeof NZLocalAccountIdentificationSchema
>

export const NumberAndBicAccountIdentificationSchema = v.strictObject({
  accountNumber: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(34)),
    v.description(
      'The bank account number, without separators or whitespace. The length and format depends on the bank or country.',
    ),
  ),
  additionalBankIdentification: v.optional(
    v.pipe(
      AdditionalBankIdentificationSchema,
      v.description(
        'Additional identification codes of the bank. Some banks may require these identifiers for cross-border transfers.',
      ),
    ),
  ),
  bic: v.pipe(
    v.pipe(v.string(), v.minCodePoints(8), v.maxCodePoints(11)),
    v.description("The bank's 8- or 11-character BIC or SWIFT code."),
  ),
  type: v.pipe(
    v.optional(v.literal('numberAndBic'), 'numberAndBic'),
    v.description('**numberAndBic**'),
  ),
})

export type NumberAndBicAccountIdentificationSchema = v.InferOutput<
  typeof NumberAndBicAccountIdentificationSchema
>

export const PLLocalAccountIdentificationSchema = v.strictObject({
  accountNumber: v.pipe(
    v.pipe(v.string(), v.codePoints(26)),
    v.description(
      'The 26-digit bank account number ([Numer rachunku](https://pl.wikipedia.org/wiki/Numer_Rachunku_Bankowego)), without separators or whitespace.',
    ),
  ),
  type: v.pipe(v.optional(v.literal('plLocal'), 'plLocal'), v.description('**plLocal**')),
})

export type PLLocalAccountIdentificationSchema = v.InferOutput<
  typeof PLLocalAccountIdentificationSchema
>

export const SELocalAccountIdentificationSchema = v.strictObject({
  accountNumber: v.pipe(
    v.pipe(v.string(), v.minCodePoints(7), v.maxCodePoints(10)),
    v.description(
      'The 7- to 10-digit bank account number ([Bankkontonummer](https://sv.wikipedia.org/wiki/Bankkonto)), without the clearing number, separators, or whitespace.',
    ),
  ),
  clearingNumber: v.pipe(
    v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(5)),
    v.description(
      'The 4- to 5-digit clearing number ([Clearingnummer](https://sv.wikipedia.org/wiki/Clearingnummer)), without separators or whitespace.',
    ),
  ),
  type: v.pipe(v.optional(v.literal('seLocal'), 'seLocal'), v.description('**seLocal**')),
})

export type SELocalAccountIdentificationSchema = v.InferOutput<
  typeof SELocalAccountIdentificationSchema
>

export const SGLocalAccountIdentificationSchema = v.strictObject({
  accountNumber: v.pipe(
    v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(19)),
    v.description('The 4- to 19-digit bank account number, without separators or whitespace.'),
  ),
  bic: v.pipe(
    v.pipe(v.string(), v.minCodePoints(8), v.maxCodePoints(11)),
    v.description("The bank's 8- or 11-character BIC or SWIFT code."),
  ),
  type: v.pipe(v.optional(v.literal('sgLocal'), 'sgLocal'), v.description('**sgLocal**')),
})

export type SGLocalAccountIdentificationSchema = v.InferOutput<
  typeof SGLocalAccountIdentificationSchema
>

export const UKLocalAccountIdentificationSchema = v.strictObject({
  accountNumber: v.pipe(
    v.pipe(v.string(), v.codePoints(8)),
    v.description('The 8-digit bank account number, without separators or whitespace.'),
  ),
  sortCode: v.pipe(
    v.pipe(v.string(), v.codePoints(6)),
    v.description(
      'The 6-digit [sort code](https://en.wikipedia.org/wiki/Sort_code), without separators or whitespace.',
    ),
  ),
  type: v.pipe(v.optional(v.literal('ukLocal'), 'ukLocal'), v.description('**ukLocal**')),
})

export type UKLocalAccountIdentificationSchema = v.InferOutput<
  typeof UKLocalAccountIdentificationSchema
>

export const USLocalAccountIdentificationSchema = v.strictObject({
  accountNumber: v.pipe(
    v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(18)),
    v.description('The bank account number, without separators or whitespace.'),
  ),
  accountType: v.pipe(
    v.optional(v.picklist(['checking', 'savings']), 'checking'),
    v.description(
      'The bank account type.\n\nPossible values: **checking** or **savings**. Defaults to **checking**.',
    ),
  ),
  routingNumber: v.pipe(
    v.pipe(v.string(), v.codePoints(9)),
    v.description(
      'The 9-digit [routing number](https://en.wikipedia.org/wiki/ABA_routing_transit_number), without separators or whitespace.',
    ),
  ),
  type: v.pipe(v.optional(v.literal('usLocal'), 'usLocal'), v.description('**usLocal**')),
})

export type USLocalAccountIdentificationSchema = v.InferOutput<
  typeof USLocalAccountIdentificationSchema
>

export const BankAccountV3Schema = v.strictObject({
  accountHolder: v.pipe(
    PartyIdentificationSchema,
    v.description('Information about the owner of the bank account.'),
  ),
  accountIdentification: v.pipe(
    v.union([
      v.intersect([AULocalAccountIdentificationSchema, v.object({ type: v.literal('auLocal') })]),
      v.intersect([BRLocalAccountIdentificationSchema, v.object({ type: v.literal('brLocal') })]),
      v.intersect([CALocalAccountIdentificationSchema, v.object({ type: v.literal('caLocal') })]),
      v.intersect([CZLocalAccountIdentificationSchema, v.object({ type: v.literal('czLocal') })]),
      v.intersect([DKLocalAccountIdentificationSchema, v.object({ type: v.literal('dkLocal') })]),
      v.intersect([HKLocalAccountIdentificationSchema, v.object({ type: v.literal('hkLocal') })]),
      v.intersect([HULocalAccountIdentificationSchema, v.object({ type: v.literal('huLocal') })]),
      v.intersect([IbanAccountIdentificationSchema, v.object({ type: v.literal('iban') })]),
      v.intersect([NOLocalAccountIdentificationSchema, v.object({ type: v.literal('noLocal') })]),
      v.intersect([NZLocalAccountIdentificationSchema, v.object({ type: v.literal('nzLocal') })]),
      v.intersect([
        NumberAndBicAccountIdentificationSchema,
        v.object({ type: v.literal('numberAndBic') }),
      ]),
      v.intersect([PLLocalAccountIdentificationSchema, v.object({ type: v.literal('plLocal') })]),
      v.intersect([SELocalAccountIdentificationSchema, v.object({ type: v.literal('seLocal') })]),
      v.intersect([SGLocalAccountIdentificationSchema, v.object({ type: v.literal('sgLocal') })]),
      v.intersect([UKLocalAccountIdentificationSchema, v.object({ type: v.literal('ukLocal') })]),
      v.intersect([USLocalAccountIdentificationSchema, v.object({ type: v.literal('usLocal') })]),
    ]),
    v.description(
      'Contains the bank account details. The fields required in this object depend on the country of the bank account and the currency of the transfer.',
    ),
  ),
  storedPaymentMethodId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The unique token that identifies the stored bank account details of the counterparty for a payout.',
      ),
    ),
  ),
})

export type BankAccountV3Schema = v.InferOutput<typeof BankAccountV3Schema>

export const BankCategoryDataSchema = v.strictObject({
  priority: v.optional(
    v.pipe(
      v.picklist(['crossBorder', 'fast', 'instant', 'internal', 'regular', 'wire']),
      v.description(
        'The priority for the bank transfer. This sets the speed at which the transfer is sent and the fees that you have to pay. Required for transfers with `category` **bank**.\n\nPossible values:\n\n* **regular**: For normal, low-value transactions.\n\n* **fast**: A faster way to transfer funds, but the fees are higher. Recommended for high-priority, low-value transactions.\n\n* **wire**: The fastest way to transfer funds, but this has the highest fees. Recommended for high-priority, high-value transactions.\n\n* **instant**: For instant funds transfers within the United States and in [SEPA locations](https://www.ecb.europa.eu/paym/integration/retail/sepa/html/index.en.html).\n\n* **crossBorder**: For high-value transfers to a recipient in a different country.\n\n* **internal**: For transfers to an Adyen-issued business bank account (by bank account number/IBAN).',
      ),
    ),
  ),
  type: v.pipe(v.optional(v.literal('bank'), 'bank'), v.description('**bank**')),
})

export type BankCategoryDataSchema = v.InferOutput<typeof BankCategoryDataSchema>

export const CancelTransfersRequestSchema = v.partial(
  v.strictObject({
    transferIds: v.pipe(
      v.array(v.string()),
      v.description('Contains the unique identifiers of the transfers that you want to cancel.'),
    ),
  }),
)

export type CancelTransfersRequestSchema = v.InferOutput<typeof CancelTransfersRequestSchema>

export const CapitalBalanceSchema = v.strictObject({
  currency: v.pipe(
    v.string(),
    v.description(
      'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
    ),
  ),
  fee: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('Fee amount.'),
  ),
  principal: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('Principal amount.'),
  ),
  total: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('Total amount. A sum of principal amount and fee amount.'),
  ),
})

export type CapitalBalanceSchema = v.InferOutput<typeof CapitalBalanceSchema>

export const GrantCounterpartySchema = v.partial(
  v.strictObject({
    accountHolderId: v.pipe(
      v.string(),
      v.description('The identifier of the receiving account holder.'),
    ),
    balanceAccountId: v.pipe(
      v.string(),
      v.description(
        'The identifier of the balance account that belongs to the receiving account holder.',
      ),
    ),
    transferInstrumentId: v.pipe(
      v.string(),
      v.description(
        'The identifier of the transfer instrument that belongs to the legal entity of the account holder.',
      ),
    ),
  }),
)

export type GrantCounterpartySchema = v.InferOutput<typeof GrantCounterpartySchema>

export const FeeSchema = v.object({
  amount: v.pipe(AmountSchema, v.description('Contains the fee amount.')),
})

export type FeeSchema = v.InferOutput<typeof FeeSchema>

export const RepaymentTermSchema = v.strictObject({
  estimatedDays: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('The estimated term for repaying the grant, in days.'),
  ),
  maximumDays: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'The maximum term for repaying the grant, in days. Only applies when `contractType` is **loan**.',
      ),
    ),
  ),
})

export type RepaymentTermSchema = v.InferOutput<typeof RepaymentTermSchema>

export const ThresholdRepaymentSchema = v.strictObject({
  amount: v.pipe(AmountSchema, v.description('The amount to be repaid on a 30-day basis.')),
})

export type ThresholdRepaymentSchema = v.InferOutput<typeof ThresholdRepaymentSchema>

export const RepaymentSchema = v.strictObject({
  basisPoints: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      'The repayment that is deducted daily from incoming net volume, in [basis points](https://www.investopedia.com/terms/b/basispoint.asp).',
    ),
  ),
  term: v.optional(
    v.pipe(
      RepaymentTermSchema,
      v.description('An object containing the details of the configuration for repayment term.'),
    ),
  ),
  threshold: v.optional(
    v.pipe(
      ThresholdRepaymentSchema,
      v.description('An object containing the details of the 30-day repayment threshold.'),
    ),
  ),
})

export type RepaymentSchema = v.InferOutput<typeof RepaymentSchema>

export const CapitalGrantSchema = v.strictObject({
  amount: v.optional(
    v.pipe(
      AmountSchema,
      v.description(
        'An object containing the amount of the grant, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
      ),
    ),
  ),
  balances: v.pipe(
    CapitalBalanceSchema,
    v.description('An object containing the details of the existing grant.'),
  ),
  counterparty: v.optional(
    v.pipe(
      GrantCounterpartySchema,
      v.description('An object containing the details of the receiving party of the grant.'),
    ),
  ),
  fee: v.optional(
    v.pipe(
      FeeSchema,
      v.description(
        'An object containing the fee currency and value, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
      ),
    ),
  ),
  grantAccountId: v.pipe(
    v.string(),
    v.description('The identifier of the grant account used for the grant.'),
  ),
  grantOfferId: v.pipe(
    v.string(),
    v.description(
      'The identifier of the grant offer that has been selected and from which the grant details will be used.',
    ),
  ),
  id: v.pipe(v.string(), v.description('The identifier of the grant reference.')),
  repayment: v.optional(
    v.pipe(
      RepaymentSchema,
      v.description('An object containing the details of the 30-day repayment threshold.'),
    ),
  ),
  status: v.pipe(
    v.picklist(['Pending', 'Active', 'Repaid', 'Failed', 'WrittenOff', 'Revoked']),
    v.description(
      'The current status of the grant. Possible values: **Pending**, **Active**, **Repaid**, **WrittenOff**, **Failed**, **Revoked**.',
    ),
  ),
})

export type CapitalGrantSchema = v.InferOutput<typeof CapitalGrantSchema>

export const GrantInfoCounterpartySchema = v.partial(
  v.strictObject({
    balanceAccountId: v.pipe(
      v.string(),
      v.description(
        'The identifier of the balance account that belongs to the receiving account holder.',
      ),
    ),
    transferInstrumentId: v.pipe(
      v.string(),
      v.description(
        'The identifier of the transfer instrument that belongs to the legal entity of the account holder.',
      ),
    ),
  }),
)

export type GrantInfoCounterpartySchema = v.InferOutput<typeof GrantInfoCounterpartySchema>

export const CapitalGrantInfoSchema = v.strictObject({
  counterparty: v.optional(
    v.pipe(
      GrantInfoCounterpartySchema,
      v.description('An object containing the details of the receiving party of the grant.'),
    ),
  ),
  grantAccountId: v.pipe(
    v.string(),
    v.description('The identifier of the grant account used for the grant.'),
  ),
  grantOfferId: v.pipe(
    v.string(),
    v.description(
      'The identifier of the grant offer that has been selected and from which the grant details will be used.',
    ),
  ),
})

export type CapitalGrantInfoSchema = v.InferOutput<typeof CapitalGrantInfoSchema>

export const CapitalGrantsSchema = v.strictObject({
  grants: v.pipe(v.array(CapitalGrantSchema), v.description('The unique identifier of the grant.')),
})

export type CapitalGrantsSchema = v.InferOutput<typeof CapitalGrantsSchema>

export const CardIdentificationSchema = v.partial(
  v.strictObject({
    expiryMonth: v.pipe(
      v.pipe(v.string(), v.codePoints(2)),
      v.description(
        'The expiry month of the card.\n\nFormat: two digits. Add a leading zero for single-digit months. For example:\n* 03 = March\n* 11 = November',
      ),
    ),
    expiryYear: v.pipe(
      v.pipe(v.string(), v.codePoints(4)),
      v.description('The expiry year of the card.\n\nFormat: four digits. For example: 2020'),
    ),
    issueNumber: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2)),
      v.description('The issue number of the card. Applies only to some UK debit cards.'),
    ),
    number: v.pipe(
      v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(19)),
      v.description(
        'The card number without any separators.\n\nFor security, the response only includes the last four digits of the card number.',
      ),
    ),
    startMonth: v.pipe(
      v.pipe(v.string(), v.codePoints(2)),
      v.description(
        'The month when the card was issued. Applies only to some UK debit cards.\n\nFormat: two digits. Add a leading zero for single-digit months. For example:\n* 03 = March\n* 11 = November',
      ),
    ),
    startYear: v.pipe(
      v.pipe(v.string(), v.codePoints(4)),
      v.description(
        'The year when the card was issued. Applies only to some UK debit cards.\n\nFormat: four digits. For example: 2020',
      ),
    ),
    storedPaymentMethodId: v.pipe(
      v.string(),
      v.description(
        'The unique [token](/payouts/payout-service/pay-out-to-cards/manage-card-information#save-card-details) created to identify the counterparty.\n\n',
      ),
    ),
  }),
)

export type CardIdentificationSchema = v.InferOutput<typeof CardIdentificationSchema>

export const CardSchema = v.strictObject({
  cardHolder: v.pipe(
    PartyIdentificationSchema,
    v.description('Contains information about the cardholder.'),
  ),
  cardIdentification: v.pipe(
    CardIdentificationSchema,
    v.description('Contains the identification details of the card.'),
  ),
})

export type CardSchema = v.InferOutput<typeof CardSchema>

export const ConfirmationTrackingDataSchema = v.strictObject({
  status: v.pipe(
    v.picklist(['credited', 'accepted']),
    v.description(
      "The status of the transfer.\n\nPossible values:\n\n - **credited**: the funds are credited to your user's transfer instrument or bank account.- **accepted**: the request is accepted by the integration.",
    ),
  ),
  type: v.pipe(
    v.optional(v.literal('confirmation'), 'confirmation'),
    v.description(
      "The type of the tracking event.\n\nPossible values:\n\n - **confirmation**: the transfer passed Adyen's internal review.",
    ),
  ),
})

export type ConfirmationTrackingDataSchema = v.InferOutput<typeof ConfirmationTrackingDataSchema>

export const CounterpartyInfoV3Schema = v.partial(
  v.strictObject({
    balanceAccountId: v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the counterparty [balance account](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/balanceAccounts#responses-200-id).',
      ),
    ),
    bankAccount: v.pipe(
      BankAccountV3Schema,
      v.description('Contains information about the counterparty bank account.'),
    ),
    card: v.pipe(CardSchema, v.description('Contains information about the counterparty card.')),
    transferInstrumentId: v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the counterparty [transfer instrument](https://docs.adyen.com/api-explorer/legalentity/latest/post/transferInstruments#responses-200-id).',
      ),
    ),
  }),
)

export type CounterpartyInfoV3Schema = v.InferOutput<typeof CounterpartyInfoV3Schema>

export const NameLocationSchema = v.partial(
  v.strictObject({
    city: v.pipe(v.string(), v.description('The city where the merchant is located.')),
    country: v.pipe(
      v.string(),
      v.description(
        'The country where the merchant is located in [three-letter country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) format.',
      ),
    ),
    countryOfOrigin: v.pipe(
      v.string(),
      v.description(
        'The home country in [three-digit country code](https://en.wikipedia.org/wiki/ISO_3166-1_numeric) format, used for government-controlled merchants such as embassies.',
      ),
    ),
    name: v.pipe(v.string(), v.description("The name of the merchant's shop or service.")),
    rawData: v.pipe(v.string(), v.description('The raw data.')),
    state: v.pipe(v.string(), v.description('The state where the merchant is located.')),
  }),
)

export type NameLocationSchema = v.InferOutput<typeof NameLocationSchema>

export const MerchantDataSchema = v.partial(
  v.strictObject({
    acquirerId: v.pipe(
      v.string(),
      v.description("The unique identifier of the merchant's acquirer."),
    ),
    mcc: v.pipe(v.string(), v.description('The merchant category code.')),
    merchantId: v.pipe(v.string(), v.description('The unique identifier of the merchant.')),
    nameLocation: v.pipe(
      NameLocationSchema,
      v.description('Contains the name and location of the merchant.'),
    ),
    postalCode: v.pipe(v.string(), v.description('The postal code of the merchant.')),
  }),
)

export type MerchantDataSchema = v.InferOutput<typeof MerchantDataSchema>

export const CounterpartyV3Schema = v.partial(
  v.strictObject({
    balanceAccountId: v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the counterparty [balance account](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/balanceAccounts#responses-200-id).',
      ),
    ),
    bankAccount: v.pipe(
      BankAccountV3Schema,
      v.description('Contains information about the counterparty bank account.'),
    ),
    card: v.pipe(CardSchema, v.description('Contains information about the counterparty card.')),
    merchant: v.pipe(MerchantDataSchema, v.description('Contains information about the merchant.')),
    transferInstrumentId: v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the counterparty [transfer instrument](https://docs.adyen.com/api-explorer/legalentity/latest/post/transferInstruments#responses-200-id).',
      ),
    ),
  }),
)

export type CounterpartyV3Schema = v.InferOutput<typeof CounterpartyV3Schema>

export const DirectDebitInformationSchema = v.partial(
  v.strictObject({
    dateOfSignature: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date when the direct debit mandate was accepted by your user, in [ISO-8601](https://www.w3.org/TR/NOTE-datetime) format.',
      ),
    ),
    dueDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description("The date when the funds are deducted from your user's balance account."),
    ),
    mandateId: v.pipe(
      v.string(),
      v.description('Your unique identifier for the direct debit mandate.'),
    ),
    sequenceType: v.pipe(
      v.string(),
      v.description(
        "Identifies the direct debit transfer's type.\nPossible values: **OneOff**, **First**, **Recurring**, **Final**.",
      ),
    ),
  }),
)

export type DirectDebitInformationSchema = v.InferOutput<typeof DirectDebitInformationSchema>

export const EstimationTrackingDataSchema = v.strictObject({
  estimatedArrivalTime: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The estimated time the beneficiary should have access to the funds.'),
  ),
  type: v.pipe(
    v.optional(v.literal('estimation'), 'estimation'),
    v.description(
      'The type of tracking event. \n\nPossible values: \n\n- **estimation**: the estimated date and time of when the funds will be credited has been determined.',
    ),
  ),
})

export type EstimationTrackingDataSchema = v.InferOutput<typeof EstimationTrackingDataSchema>

export const ExecutionDateSchema = v.partial(
  v.strictObject({
    date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description(
        'The date when the transfer will be processed. This date must be:\n* Within 30 days of the current date.\n* In the [ISO 8601 format](https://www.iso.org/iso-8601-date-and-time-format.html) **YYYY-MM-DD**. For example: 2025-01-31',
      ),
    ),
    timezone: v.pipe(
      v.string(),
      v.description(
        'The timezone that applies to the execution date. Use a timezone identifier from the [tz database](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones).\n\nExample: **America/Los_Angeles**.\n Default value: **Europe/Amsterdam**.',
      ),
    ),
  }),
)

export type ExecutionDateSchema = v.InferOutput<typeof ExecutionDateSchema>

export const ExternalReasonSchema = v.partial(
  v.strictObject({
    code: v.pipe(v.string(), v.description('The reason code.')),
    description: v.pipe(v.string(), v.description('The description of the reason code.')),
    namespace: v.pipe(v.string(), v.description('The namespace for the reason code.')),
  }),
)

export type ExternalReasonSchema = v.InferOutput<typeof ExternalReasonSchema>

export const LinkSchema = v.partial(
  v.strictObject({ href: v.pipe(v.string(), v.description('The link to the resource.')) }),
)

export type LinkSchema = v.InferOutput<typeof LinkSchema>

export const LinksSchema = v.partial(
  v.strictObject({
    next: v.pipe(LinkSchema, v.description('Contains a link to the next page.')),
    prev: v.pipe(LinkSchema, v.description('Contains a link to the previous page.')),
  }),
)

export type LinksSchema = v.InferOutput<typeof LinksSchema>

export const ResourceReferenceSchema = v.partial(
  v.strictObject({
    description: v.pipe(v.string(), v.description('The description of the resource.')),
    id: v.pipe(v.string(), v.description('The unique identifier of the resource.')),
    reference: v.pipe(v.string(), v.description('The reference for the resource.')),
  }),
)

export type ResourceReferenceSchema = v.InferOutput<typeof ResourceReferenceSchema>

export const InternalCategoryDataSchema = v.strictObject({
  modificationMerchantReference: v.optional(
    v.pipe(v.string(), v.description("The capture's merchant reference included in the transfer.")),
  ),
  modificationPspReference: v.optional(
    v.pipe(v.string(), v.description('The capture reference included in the transfer.')),
  ),
  type: v.pipe(v.optional(v.literal('internal'), 'internal'), v.description('**internal**')),
})

export type InternalCategoryDataSchema = v.InferOutput<typeof InternalCategoryDataSchema>

export const RelayedAuthorisationDataSchema = v.partial(
  v.strictObject({
    metadata: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Contains key-value pairs of your references and descriptions, for example, `customId`:`your-own-custom-field-12345`.',
      ),
    ),
    reference: v.pipe(
      v.string(),
      v.description('Your reference for the relayed authorisation data.'),
    ),
  }),
)

export type RelayedAuthorisationDataSchema = v.InferOutput<typeof RelayedAuthorisationDataSchema>

export const ThreeDSecureSchema = v.partial(
  v.strictObject({
    acsTransactionId: v.pipe(
      v.string(),
      v.description('The transaction identifier for the Access Control Server'),
    ),
  }),
)

export type ThreeDSecureSchema = v.InferOutput<typeof ThreeDSecureSchema>

export const TransferNotificationValidationFactSchema = v.partial(
  v.strictObject({
    result: v.pipe(v.string(), v.description('The evaluation result of the validation fact.')),
    type: v.pipe(v.string(), v.description('The type of the validation fact.')),
  }),
)

export type TransferNotificationValidationFactSchema = v.InferOutput<
  typeof TransferNotificationValidationFactSchema
>

export const IssuedCardSchema = v.strictObject({
  authorisationType: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The authorisation type. For example, **defaultAuthorisation**, **preAuthorisation**, **finalAuthorisation**',
      ),
    ),
  ),
  networkVariant: v.optional(
    v.pipe(
      v.picklist(['maestro_us', 'mastercard', 'visa']),
      v.description(
        'The card variant associated with the payment network used to route or process the transaction. For single-network cards, this matches the `brandVariant`. For US dual-network cards routed over an alternate network, this value reflects the specific tier or sub-type under that processing network.',
      ),
    ),
  ),
  panEntryMode: v.optional(
    v.pipe(
      v.picklist(['chip', 'cof', 'contactless', 'ecommerce', 'magstripe', 'manual', 'token']),
      v.description(
        'Indicates the method used for entering the PAN to initiate a transaction.\n\nPossible values: **manual**, **chip**, **magstripe**, **contactless**, **cof**, **ecommerce**, **token**.',
      ),
    ),
  ),
  processingType: v.optional(
    v.pipe(
      v.picklist([
        'atmWithdraw',
        'balanceInquiry',
        'ecommerce',
        'moto',
        'pos',
        'purchaseWithCashback',
        'recurring',
        'token',
      ]),
      v.description(
        'Contains information about how the payment was processed.\n\nPossible values: **atmWithdraw**, **balanceInquiry**, **ecommerce**, **moto**, **pos**, **purchaseWithCashback**, **recurring**, **token**.',
      ),
    ),
  ),
  relayedAuthorisationData: v.optional(
    v.pipe(
      RelayedAuthorisationDataSchema,
      v.description(
        'If you are using relayed authorisation, this object contains information from the relayed authorisation response from your server.',
      ),
    ),
  ),
  schemeTraceId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The identifier of the original payment. This ID is provided by the scheme and can be alphanumeric or numeric, depending on the scheme. The `schemeTraceID` should refer to an original `schemeUniqueTransactionID` provided in an earlier payment (not necessarily processed by Adyen). A `schemeTraceId` is typically available for authorization adjustments or recurring payments.',
      ),
    ),
  ),
  schemeUniqueTransactionId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The unique identifier created by the scheme. This ID can be alphanumeric or numeric depending on the scheme.',
      ),
    ),
  ),
  threeDSecure: v.optional(
    v.pipe(
      ThreeDSecureSchema,
      v.description('The data of the result from the 3DS authentication.'),
    ),
  ),
  type: v.pipe(v.optional(v.literal('issuedCard'), 'issuedCard'), v.description('**issuedCard**')),
  validationFacts: v.optional(
    v.pipe(
      v.array(TransferNotificationValidationFactSchema),
      v.description(
        'The evaluation of the validation facts. See [validation checks](https://docs.adyen.com/issuing/validation-checks) for more information.',
      ),
    ),
  ),
})

export type IssuedCardSchema = v.InferOutput<typeof IssuedCardSchema>

export const PlatformPaymentSchema = v.strictObject({
  modificationMerchantReference: v.optional(
    v.pipe(v.string(), v.description("The capture's merchant reference included in the transfer.")),
  ),
  modificationPspReference: v.optional(
    v.pipe(v.string(), v.description('The capture reference included in the transfer.')),
  ),
  paymentMerchantReference: v.optional(
    v.pipe(v.string(), v.description("The payment's merchant reference included in the transfer.")),
  ),
  platformPaymentType: v.optional(
    v.pipe(
      v.picklist([
        'AcquiringFees',
        'AdyenCommission',
        'AdyenFees',
        'AdyenMarkup',
        'BalanceAccount',
        'ChargebackRemainder',
        'Commission',
        'DCCMarkup',
        'DCCPlatformCommission',
        'Default',
        'Interchange',
        'PaymentFee',
        'Remainder',
        'SchemeFee',
        'Surcharge',
        'Tip',
        'TopUp',
        'VAT',
      ]),
      v.description(
        "Specifies the nature of the transfer. This parameter helps categorize transfers so you can reconcile transactions at a later time, using the Balance Platform Accounting Report for [marketplaces](https://docs.adyen.com/marketplaces/reports-and-fees/balance-platform-accounting-report/) or [platforms](https://docs.adyen.com/platforms/reports-and-fees/balance-platform-accounting-report/).\n\nPossible values:\n\n* **AcquiringFees**: The acquiring fee (the aggregated amount of interchange and scheme fee) incurred on a transaction.\n\n* **AdyenCommission**: The transaction fee due to Adyen under [blended rates](https://www.adyen.com/knowledge-hub/guides/payments-training-guide/get-the-best-from-your-card-processing).\n\n* **AdyenFees**: All transaction fees due to Adyen. This is the aggregated amount of Adyen's commission and markup.\n\n* **AdyenMarkup**: The transaction fee due to Adyen under [Interchange++ pricing](https://www.adyen.com/pricing).\n\n* **BalanceAccount**: The amount booked to your user after the deduction of the relevant fees.\n\n* **Commission**: Your platform's or marketplace's commission on a transaction.\n\n* **DCCPlatformCommission**: **deprecated** The Dynamic Currency Conversion (DCC) fee on a transaction.\n\n* **DCCMarkup**: The Dynamic Currency Conversion (DCC) fee on a transaction.\n\n* **Interchange**: The interchange fee (fee paid to the issuer) incurred on a transaction.\n\n* **PaymentFee**: The aggregated amount of all transaction fees.\n\n* **Remainder**: The leftover amount after currency conversion.\n\n* **SchemeFee**: The scheme fee incurred on a transaction.\n\n* **Surcharge**: The surcharge paid by the customer on a transaction.\n\n* **Tip**: The tip paid by the customer.\n\n* **TopUp**: An incoming transfer to top up your user's balance account.\n\n* **VAT**: The value-added tax charged on the payment.",
      ),
    ),
  ),
  pspPaymentReference: v.optional(
    v.pipe(v.string(), v.description('The payment reference included in the transfer.')),
  ),
  type: v.pipe(
    v.optional(v.literal('platformPayment'), 'platformPayment'),
    v.description('**platformPayment**'),
  ),
})

export type PlatformPaymentSchema = v.InferOutput<typeof PlatformPaymentSchema>

export const TransferNotificationMerchantDataSchema = v.partial(
  v.strictObject({
    acquirerId: v.pipe(
      v.string(),
      v.description("The unique identifier of the merchant's acquirer."),
    ),
    city: v.pipe(v.string(), v.description('The city where the merchant is located.')),
    country: v.pipe(v.string(), v.description('The country where the merchant is located.')),
    countryCode: v.pipe(
      v.string(),
      v.description(
        "The two-character country code of the merchant's location, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.",
      ),
    ),
    mcc: v.pipe(v.string(), v.description('The merchant category code.')),
    merchantId: v.pipe(v.string(), v.description('The unique identifier of the merchant.')),
    name: v.pipe(v.string(), v.description("The name of the merchant's shop or service.")),
    postalCode: v.pipe(v.string(), v.description('The postal code of the merchant.')),
  }),
)

export type TransferNotificationMerchantDataSchema = v.InferOutput<
  typeof TransferNotificationMerchantDataSchema
>

export const TransferNotificationCounterPartySchema = v.partial(
  v.strictObject({
    balanceAccountId: v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the counterparty [balance account](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/balanceAccounts#responses-200-id).',
      ),
    ),
    bankAccount: v.pipe(
      BankAccountV3Schema,
      v.description('Contains information about the counterparty bank account.'),
    ),
    card: v.pipe(CardSchema, v.description('Contains information about the counterparty card.')),
    merchant: v.pipe(
      TransferNotificationMerchantDataSchema,
      v.description('Contains information about the merchant.'),
    ),
    transferInstrumentId: v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the counterparty [transfer instrument](https://docs.adyen.com/api-explorer/legalentity/latest/post/transferInstruments#responses-200-id).',
      ),
    ),
  }),
)

export type TransferNotificationCounterPartySchema = v.InferOutput<
  typeof TransferNotificationCounterPartySchema
>

export const InterchangeDataSchema = v.strictObject({
  interchangeAmount: v.optional(
    v.pipe(AmountSchema, v.description('The currency and value of the adjusted interchange fee.')),
  ),
  interchangeRateIndicator: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'A 3-character alphanumeric code assigned by Visa that identifies the specific interchange reimbursement program a transaction qualified for. The code is assigned based on the card type, entry mode, and security data provided.',
      ),
    ),
  ),
  type: v.pipe(
    v.optional(v.literal('interchangeData'), 'interchangeData'),
    v.description(
      'The type of events data. \n\nPossible values: \n\n - **interchangeData**: information about the interchange fee applied to a transaction.',
    ),
  ),
})

export type InterchangeDataSchema = v.InferOutput<typeof InterchangeDataSchema>

export const IssuingTransactionDataSchema = v.strictObject({
  captureCycleId: v.optional(
    v.pipe(v.string(), v.description('captureCycleId associated with transfer event.')),
  ),
  type: v.pipe(
    v.optional(v.literal('issuingTransactionData'), 'issuingTransactionData'),
    v.description(
      'The type of events data. \n\nPossible values: \n\n - **issuingTransactionData**: issuing transaction data',
    ),
  ),
})

export type IssuingTransactionDataSchema = v.InferOutput<typeof IssuingTransactionDataSchema>

export const LodgingSchema = v.partial(
  v.strictObject({
    checkInDate: v.pipe(v.string(), v.description('The check-in date.')),
    numberOfNights: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The total number of nights the room is booked for.'),
    ),
  }),
)

export type LodgingSchema = v.InferOutput<typeof LodgingSchema>

export const MerchantPurchaseDataSchema = v.strictObject({
  airline: v.optional(v.pipe(AirlineSchema, v.description('Airline information.'))),
  lodging: v.optional(v.pipe(v.array(LodgingSchema), v.description('Lodging information.'))),
  type: v.pipe(
    v.optional(v.literal('merchantPurchaseData'), 'merchantPurchaseData'),
    v.description(
      'The type of events data. \n\nPossible values: \n\n - **merchantPurchaseData**: merchant purchase data',
    ),
  ),
})

export type MerchantPurchaseDataSchema = v.InferOutput<typeof MerchantPurchaseDataSchema>

export const ModificationSchema = v.partial(
  v.strictObject({
    direction: v.pipe(v.string(), v.description('The direction of the money movement.')),
    id: v.pipe(v.string(), v.description('Our reference for the modification.')),
    reference: v.pipe(
      v.string(),
      v.description('Your reference for the modification, used internally within your platform.'),
    ),
    status: v.pipe(
      v.picklist([
        'approvalPending',
        'atmWithdrawal',
        'atmWithdrawalReversalPending',
        'atmWithdrawalReversed',
        'authAdjustmentAuthorised',
        'authAdjustmentError',
        'authAdjustmentRefused',
        'authorised',
        'bankTransfer',
        'bankTransferPending',
        'booked',
        'bookingPending',
        'cancelled',
        'capturePending',
        'captureReversalPending',
        'captureReversed',
        'captured',
        'capturedExternally',
        'chargeback',
        'chargebackExternally',
        'chargebackPending',
        'chargebackReversalPending',
        'chargebackReversed',
        'credited',
        'depositCorrection',
        'depositCorrectionPending',
        'dispute',
        'disputeClosed',
        'disputeExpired',
        'disputeNeedsReview',
        'error',
        'expired',
        'failed',
        'fee',
        'feePending',
        'interchangeAdjusted',
        'internalTransfer',
        'internalTransferPending',
        'invoiceDeduction',
        'invoiceDeductionPending',
        'manualCorrectionPending',
        'manuallyCorrected',
        'matchedStatement',
        'matchedStatementPending',
        'merchantPayin',
        'merchantPayinPending',
        'merchantPayinReversed',
        'merchantPayinReversedPending',
        'miscCost',
        'miscCostPending',
        'paymentCost',
        'paymentCostPending',
        'pending',
        'pendingApproval',
        'pendingExecution',
        'received',
        'refundPending',
        'refundReversalPending',
        'refundReversed',
        'refunded',
        'refundedExternally',
        'refused',
        'rejected',
        'reserveAdjustment',
        'reserveAdjustmentPending',
        'returned',
        'reversalReceived',
        'reversed',
        'secondChargeback',
        'secondChargebackPending',
        'undefined',
      ]),
      v.description('The status of the transfer event.'),
    ),
    type: v.pipe(v.string(), v.description('The type of transfer modification.')),
  }),
)

export type ModificationSchema = v.InferOutput<typeof ModificationSchema>

export const UKFpsTracingDataSchema = v.strictObject({
  fpid: v.pipe(
    v.string(),
    v.description(
      'The FPS trace number. This is a unique identifier assigned to transfers processed by [FPS](https://www.bankofengland.co.uk/payment-systems/services/faster-payments-service).',
    ),
  ),
  type: v.pipe(v.optional(v.literal('ukFps'), 'ukFps'), v.description('**ukFps**')),
})

export type UKFpsTracingDataSchema = v.InferOutput<typeof UKFpsTracingDataSchema>

export const USAchTracingDataSchema = v.strictObject({
  traceNumber: v.pipe(
    v.string(),
    v.description(
      'The ACH trace number. This is a unique 15-digit identifier assigned to transfers processed by [ACH](https://fiscal.treasury.gov/payments-from-government/automated-clearing-house-ach).',
    ),
  ),
  type: v.pipe(v.optional(v.literal('usAch'), 'usAch'), v.description('**usAch**')),
})

export type USAchTracingDataSchema = v.InferOutput<typeof USAchTracingDataSchema>

export const InternalReviewTrackingDataSchema = v.strictObject({
  reason: v.optional(
    v.pipe(
      v.literal('refusedForRegulatoryReasons'),
      v.description(
        "The reason why the transfer failed Adyen's internal review. \n\nPossible values:\n\n- **refusedForRegulatoryReasons**: the transfer does not comply with Adyen's risk policy. For more information, [contact the Support Team](https://www.adyen.help/hc/en-us/requests/new). ",
      ),
    ),
  ),
  status: v.pipe(
    v.picklist(['pending', 'failed']),
    v.description(
      "The status of the transfer.\n\nPossible values:\n\n - **pending**: the transfer is under internal review by Adyen.\n\n- **failed**: the transfer failed Adyen's internal review. For details, see `reason`.\n\n",
    ),
  ),
  type: v.pipe(
    v.optional(v.literal('internalReview'), 'internalReview'),
    v.description(
      "The type of tracking event. \n\nPossible values: \n\n - **internalReview**: the transfer was flagged because it does not comply with Adyen's risk policy.",
    ),
  ),
})

export type InternalReviewTrackingDataSchema = v.InferOutput<
  typeof InternalReviewTrackingDataSchema
>

export const TransferEventSchema = v.partial(
  v.strictObject({
    amount: v.pipe(
      AmountSchema,
      v.description(
        'The original journal amount. Only applicable for [issuing](https://docs.adyen.com/issuing/) integrations.',
      ),
    ),
    amountAdjustments: v.pipe(
      v.array(AmountAdjustmentSchema),
      v.description(
        'The amount adjustments in this transfer. Only applicable for [issuing](https://docs.adyen.com/issuing/) integrations.',
      ),
    ),
    arn: v.pipe(
      v.string(),
      v.description(
        'Scheme unique arn identifier useful for tracing captures, chargebacks, refunds, etc.',
      ),
    ),
    bookingDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date when the transfer request was sent.'),
    ),
    estimatedArrivalTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The estimated time when the beneficiary should have access to the funds.'),
    ),
    eventsData: v.pipe(
      v.array(
        v.union([
          v.intersect([InterchangeDataSchema, v.object({ type: v.literal('interchangeData') })]),
          v.intersect([
            IssuingTransactionDataSchema,
            v.object({ type: v.literal('issuingTransactionData') }),
          ]),
          v.intersect([
            MerchantPurchaseDataSchema,
            v.object({ type: v.literal('merchantPurchaseData') }),
          ]),
        ]),
      ),
      v.description('A list of event data.'),
    ),
    externalReason: v.pipe(
      ExternalReasonSchema,
      v.description('The external reason for the transfer status.'),
    ),
    id: v.pipe(v.string(), v.description('The unique identifier of the transfer event.')),
    modification: v.pipe(
      ModificationSchema,
      v.description(
        'The payment modification. Only applicable for [returned internal transfers](https://docs.adyen.com/platforms/internal-fund-transfers/internal-transfer-webhooks/#returned-internal-transfer).',
      ),
    ),
    mutations: v.pipe(
      v.array(BalanceMutationSchema),
      v.description('The list of balance mutations per event.'),
    ),
    originalAmount: v.pipe(
      AmountSchema,
      v.description(
        'The amount in the original currency. Only applicable for [issuing](https://docs.adyen.com/issuing/) integrations. ',
      ),
    ),
    reason: v.pipe(
      v.picklist([
        'accountHierarchyNotActive',
        'amountLimitExceeded',
        'approvalExpired',
        'approved',
        'avsDeclined',
        'balanceAccountTemporarilyBlockedByTransactionRule',
        'blockCard',
        'callReferral',
        'cancelled',
        'captureCard',
        'cardExpired',
        'cardholderAuthenticationRequired',
        'cashbackAmountExceedsLimit',
        'cavvDeclined',
        'contactlessFallback',
        'contactlessLimitReached',
        'counterpartyAccountBlocked',
        'counterpartyAccountClosed',
        'counterpartyAccountNotFound',
        'counterpartyAddressRequired',
        'counterpartyBankTimedOut',
        'counterpartyBankUnavailable',
        'cryptographicFailure',
        'cvcDeclined',
        'declined',
        'declinedByBapValidation',
        'declinedByTransactionRule',
        'declinedNonGeneric',
        'directDebitNotSupported',
        'doNotHonor',
        'domesticDebitTransactionNotAllowed',
        'duplicateTransmissionDetected',
        'error',
        'formatError',
        'fraud',
        'fraudCancelled',
        'honorWithId',
        'internalTimeout',
        'invalidAccount',
        'invalidAmount',
        'invalidAuthorizationLifeCycle',
        'invalidCard',
        'invalidExpiryDate',
        'invalidFromAccount',
        'invalidIssuer',
        'invalidMerchant',
        'invalidPin',
        'invalidToAccount',
        'invalidTransaction',
        'issuerSuspectedFraud',
        'lostCard',
        'mobilePinRequired',
        'noCheckingAccount',
        'noSavingsAccount',
        'not3dAuthenticated',
        'notEnoughBalance',
        'notSubmitted',
        'notSupported',
        'partiallyApproved',
        'pending',
        'pendingApproval',
        'pendingExecution',
        'pinNotChanged',
        'pinRequired',
        'pinTriesExceeded',
        'pinValidationNotPossible',
        'purchaseAmountOnlyNoCashBack',
        'refusedByCounterpartyBank',
        'refusedByCustomer',
        'restrictedCard',
        'revocationOfAuth',
        'routeNotFound',
        'scaAuthenticationRequired',
        'scaFailed',
        'schemeAdvice',
        'securityViolation',
        'shopperCancelled',
        'stolenCard',
        'threedsDynamicLinkingMismatch',
        'transactionNotPermitted',
        'transferInstrumentDoesNotExist',
        'unableToRouteTransaction',
        'unknown',
        'withdrawalAmountExceeded',
        'withdrawalCountExceeded',
      ]),
      v.description('The reason for the transfer status.'),
    ),
    status: v.pipe(
      v.picklist([
        'approvalPending',
        'atmWithdrawal',
        'atmWithdrawalReversalPending',
        'atmWithdrawalReversed',
        'authAdjustmentAuthorised',
        'authAdjustmentError',
        'authAdjustmentRefused',
        'authorised',
        'bankTransfer',
        'bankTransferPending',
        'booked',
        'bookingPending',
        'cancelled',
        'capturePending',
        'captureReversalPending',
        'captureReversed',
        'captured',
        'capturedExternally',
        'chargeback',
        'chargebackExternally',
        'chargebackPending',
        'chargebackReversalPending',
        'chargebackReversed',
        'credited',
        'depositCorrection',
        'depositCorrectionPending',
        'dispute',
        'disputeClosed',
        'disputeExpired',
        'disputeNeedsReview',
        'error',
        'expired',
        'failed',
        'fee',
        'feePending',
        'interchangeAdjusted',
        'internalTransfer',
        'internalTransferPending',
        'invoiceDeduction',
        'invoiceDeductionPending',
        'manualCorrectionPending',
        'manuallyCorrected',
        'matchedStatement',
        'matchedStatementPending',
        'merchantPayin',
        'merchantPayinPending',
        'merchantPayinReversed',
        'merchantPayinReversedPending',
        'miscCost',
        'miscCostPending',
        'paymentCost',
        'paymentCostPending',
        'pending',
        'pendingApproval',
        'pendingExecution',
        'received',
        'refundPending',
        'refundReversalPending',
        'refundReversed',
        'refunded',
        'refundedExternally',
        'refused',
        'rejected',
        'reserveAdjustment',
        'reserveAdjustmentPending',
        'returned',
        'reversalReceived',
        'reversed',
        'secondChargeback',
        'secondChargebackPending',
        'undefined',
      ]),
      v.description('The status of the transfer event.'),
    ),
    tracingData: v.pipe(
      v.union([
        v.intersect([UKFpsTracingDataSchema, v.object({ type: v.literal('ukFps') })]),
        v.intersect([USAchTracingDataSchema, v.object({ type: v.literal('usAch') })]),
      ]),
      v.description('Additional tracing information for the tracing event.'),
    ),
    trackingData: v.pipe(
      v.union([
        v.intersect([
          ConfirmationTrackingDataSchema,
          v.object({ type: v.literal('confirmation') }),
        ]),
        v.intersect([EstimationTrackingDataSchema, v.object({ type: v.literal('estimation') })]),
        v.intersect([
          InternalReviewTrackingDataSchema,
          v.object({ type: v.literal('internalReview') }),
        ]),
      ]),
      v.description('Additional information for the tracking event.'),
    ),
    transactionId: v.pipe(
      v.string(),
      v.description(
        'The id of the transaction that is related to this accounting event. Only sent for events of type **accounting** where the balance changes.',
      ),
    ),
    type: v.pipe(
      v.picklist(['accounting', 'tracing', 'tracking']),
      v.description(
        'The type of the transfer event. Possible values: **accounting**, **tracing**, **tracking**.',
      ),
    ),
    updateDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date when the tracking status was updated.'),
    ),
    valueDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date when the funds are expected to be deducted from or credited to the balance account. This date can be in either the past or future.',
      ),
    ),
  }),
)

export type TransferEventSchema = v.InferOutput<typeof TransferEventSchema>

export const NetworkReasonSchema = v.partial(
  v.strictObject({
    code: v.pipe(
      v.string(),
      v.description('The network-specific reason code. Use `namespace` to identify the code set.'),
    ),
    description: v.pipe(
      v.string(),
      v.description('A human-readable description of the reason code.'),
    ),
    namespace: v.pipe(
      v.picklist([
        'iso8583ResponseCode',
        'ukFpsRejectionCode',
        'ukFpsReturnReasonCode',
        'usAchCorrectionReasonCode',
        'usAchReturnReasonCode',
      ]),
      v.description(
        'The category of codes that `code` belongs to. The `namespace` identifies the payment network and the type of reason\n\nPossible values:\n*  **ukFpsRejectionCode** : Reason code for a rejected Faster Payments transfer.\n*  **ukFpsReturnReasonCode** : Reason code for a returned Faster Payments transfer.\n*  **usAchReturnReasonCode** : Reason code for a returned ACH transfer.\n*  **usAchCorrectionReasonCode** : Reason code for an ACH Notification of Change.\n*  **iso8583ResponseCode** : ISO 8583 response code for a card transfer.\n\n',
      ),
    ),
  }),
)

export type NetworkReasonSchema = v.InferOutput<typeof NetworkReasonSchema>

export const PaymentInstrumentSchema = v.partial(
  v.strictObject({
    description: v.pipe(v.string(), v.description('The description of the resource.')),
    id: v.pipe(v.string(), v.description('The unique identifier of the resource.')),
    reference: v.pipe(v.string(), v.description('The reference for the resource.')),
    tokenType: v.pipe(
      v.string(),
      v.description('The type of wallet that the network token is associated with.'),
    ),
  }),
)

export type PaymentInstrumentSchema = v.InferOutput<typeof PaymentInstrumentSchema>

export const TransferReviewSchema = v.partial(
  v.strictObject({
    numberOfApprovalsRequired: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Shows the number of [approvals](https://docs.adyen.com/api-explorer/transfers/latest/post/transfers/approve) required to process the transfer.',
      ),
    ),
    scaOnApproval: v.pipe(
      v.picklist(['completed', 'notApplicable', 'required']),
      v.description(
        'Shows the status of the Strong Customer Authentication (SCA) process.\n\nPossible values: **required**, **notApplicable**.',
      ),
    ),
  }),
)

export type TransferReviewSchema = v.InferOutput<typeof TransferReviewSchema>

export const TransactionRuleReferenceSchema = v.partial(
  v.strictObject({
    description: v.pipe(v.string(), v.description('The description of the resource.')),
    id: v.pipe(v.string(), v.description('The unique identifier of the resource.')),
    outcomeType: v.pipe(v.string(), v.description('The outcome type of the rule.')),
    reference: v.pipe(v.string(), v.description('The reference for the resource.')),
    score: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'The transaction score determined by the rule. Returned only when `outcomeType` is **scoreBased**.',
      ),
    ),
  }),
)

export type TransactionRuleReferenceSchema = v.InferOutput<typeof TransactionRuleReferenceSchema>

export const TransactionRuleSourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.string(), v.description('ID of the resource, when applicable.')),
    type: v.pipe(
      v.string(),
      v.description(
        'Indicates the type of resource for which the transaction rule is defined.\n\nPossible values:\n\n * **PaymentInstrumentGroup**\n\n* **PaymentInstrument**\n\n* **BalancePlatform**\n\n* **EntityUsageConfiguration**\n\n* **PlatformRule**: The transaction rule is a platform-wide rule imposed by Adyen.',
      ),
    ),
  }),
)

export type TransactionRuleSourceSchema = v.InferOutput<typeof TransactionRuleSourceSchema>

export const TransactionEventViolationSchema = v.partial(
  v.strictObject({
    reason: v.pipe(
      v.string(),
      v.description('An explanation about why the transaction rule failed.'),
    ),
    transactionRule: v.pipe(
      TransactionRuleReferenceSchema,
      v.description('Contains information about the transaction rule.'),
    ),
    transactionRuleSource: v.pipe(
      TransactionRuleSourceSchema,
      v.description(
        'Contains information about the resource to which the transaction rule applies.',
      ),
    ),
  }),
)

export type TransactionEventViolationSchema = v.InferOutput<typeof TransactionEventViolationSchema>

export const TransactionRulesResultSchema = v.partial(
  v.strictObject({
    advice: v.pipe(v.string(), v.description('The advice given by the Risk analysis.')),
    allHardBlockRulesPassed: v.pipe(
      v.boolean(),
      v.description(
        'Indicates whether the transaction passed the evaluation for all hardblock rules',
      ),
    ),
    score: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The score of the Risk analysis.'),
    ),
    triggeredTransactionRules: v.pipe(
      v.array(TransactionEventViolationSchema),
      v.description('Array containing all the transaction rules that the transaction triggered.'),
    ),
  }),
)

export type TransactionRulesResultSchema = v.InferOutput<typeof TransactionRulesResultSchema>

export const FundingInstrumentSchema = v.partial(
  v.strictObject({
    cardIdentification: v.pipe(
      CardIdentificationSchema,
      v.description(
        'Card details used for the transfer, such as the Primary Account Number (PAN) or stored payment method ID. Required if `sourceOfFunds` is **DEBIT**. Provide either:\n - `storedPaymentMethodId` or \n - `expiryMonth`, `expiryYear`, and `number`.',
      ),
    ),
    networkPaymentReference: v.pipe(
      v.string(),
      v.description(
        'The unique reference assigned by the card network for the pay-in transaction.',
      ),
    ),
    reference: v.pipe(
      v.string(),
      v.description(
        'Your internal reference that identifies this funding instrument. Required if `sourceOfFunds` is **DEPOSIT_ACCOUNT**.',
      ),
    ),
    sourceOfFunds: v.pipe(
      v.picklist(['DEBIT', 'DEPOSIT_ACCOUNT']),
      v.description(
        'Indicates where the funds used for the transfer originated. Possible values are:\n- **DEBIT** for card-to-card transfers.\n- **DEPOSIT_ACCOUNT** for wallet-to-card transfers.',
      ),
    ),
  }),
)

export type FundingInstrumentSchema = v.InferOutput<typeof FundingInstrumentSchema>

export const UltimatePartyIdentificationSchema = v.strictObject({
  address: v.optional(
    v.pipe(AddressSchema, v.description('The address of the bank account or card owner.')),
  ),
  dateOfBirth: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description(
        'The date of birth of the individual in [ISO-8601](https://www.w3.org/TR/NOTE-datetime) format. For example, **YYYY-MM-DD**.\n\nAllowed only when `type` is **individual**.',
      ),
    ),
  ),
  email: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(254)),
      v.description(
        'The email address of the organization or individual. Maximum length: 254 characters.',
      ),
    ),
  ),
  firstName: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The first name of the individual.\n\nSupported characters: [a-z] [A-Z] - . / — and space.\n\nThis parameter is:\n- Allowed only when `type` is **individual**.\n- Required when `category` is **card**.',
      ),
    ),
  ),
  fullName: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The full name of the entity that owns the bank account or card.\n\nSupported characters: [a-z] [A-Z] [0-9] , . ; : - — / \\ + & ! ? @ ( ) " \' and space.\n\nRequired when `category` is **bank**.',
      ),
    ),
  ),
  fundingInstrument: v.optional(
    v.pipe(
      FundingInstrumentSchema,
      v.description('Details of the card or token used to fund the pay-in transaction.'),
    ),
  ),
  lastName: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The last name of the individual.\n\nSupported characters: [a-z] [A-Z] - . / — and space.\n\nThis parameter is:\n- Allowed only when `type` is **individual**.\n- Required when `category` is **card**.',
      ),
    ),
  ),
  reference: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(150)),
      v.description(
        "A unique reference to identify the party or counterparty involved in the transfer. For example, your client's unique wallet or payee ID.\n\nRequired when you include `cardIdentification.storedPaymentMethodId`.",
      ),
    ),
  ),
  type: v.pipe(
    v.optional(v.picklist(['individual', 'organization', 'unknown']), 'unknown'),
    v.description(
      'The type of entity that owns the bank account or card.\n\nPossible values: **individual**, **organization**, or **unknown**.\n\nRequired when `category` is **card**. In this case, the value must be **individual**.',
    ),
  ),
  url: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('The URL of the organization or individual. Maximum length: 255 characters.'),
    ),
  ),
})

export type UltimatePartyIdentificationSchema = v.InferOutput<
  typeof UltimatePartyIdentificationSchema
>

export const TransferDataSchema = v.strictObject({
  accountHolder: v.optional(
    v.pipe(
      ResourceReferenceSchema,
      v.description(
        'The account holder associated with the balance account involved in the transfer.',
      ),
    ),
  ),
  amount: v.pipe(AmountSchema, v.description('The amount of the transfer.')),
  balanceAccount: v.optional(
    v.pipe(
      ResourceReferenceSchema,
      v.description('Contains information about the balance account involved in the transfer.'),
    ),
  ),
  balancePlatform: v.optional(
    v.pipe(v.string(), v.description('The unique identifier of the balance platform.')),
  ),
  balances: v.optional(
    v.pipe(
      v.array(BalanceMutationSchema),
      v.description('The list of the latest balance statuses in the transfer.'),
    ),
  ),
  category: v.pipe(
    v.picklist([
      'bank',
      'card',
      'grants',
      'interest',
      'internal',
      'issuedCard',
      'platformPayment',
      'topUp',
    ]),
    v.description(
      'The category of the transfer.\n\nPossible values:\n\n - **bank**: A transfer involving a [transfer instrument](https://docs.adyen.com/api-explorer/legalentity/latest/post/transferInstruments#responses-200-id) or a bank account.\n\n- **card**: A transfer involving a third-party card.\n\n- **grants**: A transfer related to a capital grant, such as a disbursement or a repayment.\n\n- **interest**: A transfer that settles accrued [interest](https://docs.adyen.com/business-accounts/earn-returns) on a business account.\n\n- **internal**: A transfer between [balance accounts](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/balanceAccounts#responses-200-id) within your platform.\n\n- **issuedCard**: A transfer initiated by an Adyen-issued card.\n\n- **platformPayment**: Funds movements related to payments that are acquired for your users.\n\n- **topUp**: An incoming transfer initiated by your user to top up their balance account.',
    ),
  ),
  categoryData: v.optional(
    v.pipe(
      v.union([
        v.intersect([BankCategoryDataSchema, v.object({ type: v.literal('bank') })]),
        v.intersect([InternalCategoryDataSchema, v.object({ type: v.literal('internal') })]),
        v.intersect([IssuedCardSchema, v.object({ type: v.literal('issuedCard') })]),
        v.intersect([PlatformPaymentSchema, v.object({ type: v.literal('platformPayment') })]),
      ]),
      v.description('The relevant data according to the transfer category.'),
    ),
  ),
  counterparty: v.optional(
    v.pipe(
      TransferNotificationCounterPartySchema,
      v.description('The other party in the transfer.'),
    ),
  ),
  createdAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date and time when the transfer was created, in ISO 8601 extended format. For example, **2020-12-18T10:15:30+01:00**.',
      ),
    ),
  ),
  creationDate: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date and time when the event was triggered, in ISO 8601 extended format. For example, **2020-12-18T10:15:30+01:00**.',
      ),
      v.metadata({ deprecated: true }),
    ),
  ),
  description: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Your description for the transfer. It is used by most banks as the transfer description. We recommend sending a maximum of 140 characters, otherwise the description may be truncated.\n\nSupported characters: **[a-z] [A-Z] [0-9] / - ?** **: ( ) . , ' + Space**\n\nSupported characters for **regular** and **fast** transfers to a US counterparty: **[a-z] [A-Z] [0-9] & $ % # @** **~ = + - _ ' \" ! ?**",
      ),
    ),
  ),
  directDebitInformation: v.optional(
    v.pipe(DirectDebitInformationSchema, v.description('The details of the direct debit.')),
  ),
  direction: v.optional(
    v.pipe(
      v.picklist(['incoming', 'outgoing']),
      v.description(
        'The direction of the transfer.\n\nPossible values: **incoming**, **outgoing**.',
      ),
    ),
  ),
  eventId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the latest transfer event. Included only when the `category` is **issuedCard**.',
      ),
    ),
  ),
  events: v.optional(
    v.pipe(
      v.array(TransferEventSchema),
      v.description('The list of events leading up to the current status of the transfer.'),
    ),
  ),
  executionDate: v.optional(
    v.pipe(
      ExecutionDateSchema,
      v.description(
        'Contains information about the date when the transfer will be processed. The execution date must be within 30 days of the current date.\n\nUntil the execution date:\n- The `status` of the transfer remains as **received**.\n- The `reason` of the transfer remains as **pending**.\n\n',
      ),
    ),
  ),
  externalReason: v.optional(
    v.pipe(ExternalReasonSchema, v.description('The external reason of this transfer.')),
  ),
  id: v.optional(v.pipe(v.string(), v.description('The ID of the resource.'))),
  networkReason: v.optional(
    v.pipe(
      NetworkReasonSchema,
      v.description(
        'Contains information that explains why the transfer was rejected or returned by the network.',
      ),
    ),
  ),
  paymentInstrument: v.optional(
    v.pipe(
      PaymentInstrumentSchema,
      v.description('Contains information about the payment instrument used in the transfer.'),
    ),
  ),
  reason: v.optional(
    v.pipe(
      v.picklist([
        'accountHierarchyNotActive',
        'amountLimitExceeded',
        'approvalExpired',
        'approved',
        'avsDeclined',
        'balanceAccountTemporarilyBlockedByTransactionRule',
        'blockCard',
        'callReferral',
        'cancelled',
        'captureCard',
        'cardExpired',
        'cardholderAuthenticationRequired',
        'cashbackAmountExceedsLimit',
        'cavvDeclined',
        'contactlessFallback',
        'contactlessLimitReached',
        'counterpartyAccountBlocked',
        'counterpartyAccountClosed',
        'counterpartyAccountNotFound',
        'counterpartyAddressRequired',
        'counterpartyBankTimedOut',
        'counterpartyBankUnavailable',
        'cryptographicFailure',
        'cvcDeclined',
        'declined',
        'declinedByBapValidation',
        'declinedByTransactionRule',
        'declinedNonGeneric',
        'directDebitNotSupported',
        'doNotHonor',
        'domesticDebitTransactionNotAllowed',
        'duplicateTransmissionDetected',
        'error',
        'formatError',
        'fraud',
        'fraudCancelled',
        'honorWithId',
        'internalTimeout',
        'invalidAccount',
        'invalidAmount',
        'invalidAuthorizationLifeCycle',
        'invalidCard',
        'invalidExpiryDate',
        'invalidFromAccount',
        'invalidIssuer',
        'invalidMerchant',
        'invalidPin',
        'invalidToAccount',
        'invalidTransaction',
        'issuerSuspectedFraud',
        'lostCard',
        'mobilePinRequired',
        'noCheckingAccount',
        'noSavingsAccount',
        'not3dAuthenticated',
        'notEnoughBalance',
        'notSubmitted',
        'notSupported',
        'partiallyApproved',
        'pending',
        'pendingApproval',
        'pendingExecution',
        'pinNotChanged',
        'pinRequired',
        'pinTriesExceeded',
        'pinValidationNotPossible',
        'purchaseAmountOnlyNoCashBack',
        'refusedByCounterpartyBank',
        'refusedByCustomer',
        'restrictedCard',
        'revocationOfAuth',
        'routeNotFound',
        'scaAuthenticationRequired',
        'scaFailed',
        'schemeAdvice',
        'securityViolation',
        'shopperCancelled',
        'stolenCard',
        'threedsDynamicLinkingMismatch',
        'transactionNotPermitted',
        'transferInstrumentDoesNotExist',
        'unableToRouteTransaction',
        'unknown',
        'withdrawalAmountExceeded',
        'withdrawalCountExceeded',
      ]),
      v.description('Additional information about the status of the transfer.'),
    ),
  ),
  reference: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(80)),
      v.description(
        "Your reference for the transfer, used internally within your platform. If you don't provide this in the request, Adyen generates a unique reference.",
      ),
    ),
  ),
  referenceForBeneficiary: v.optional(
    v.pipe(
      v.string(),
      v.description(
        ' A reference that is sent to the recipient. This reference is also sent in all webhooks related to the transfer, so you can use it to track statuses for both the source and recipient of funds.\n\n Supported characters: **a-z**, **A-Z**, **0-9**.The maximum length depends on the `category`.\n\n - **internal**: 80 characters\n\n- **bank**: 35 characters when transferring to an IBAN, 15 characters for others.',
      ),
    ),
  ),
  review: v.optional(
    v.pipe(
      TransferReviewSchema,
      v.description('Contains status updates related to additional reviews.'),
    ),
  ),
  sequenceNumber: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'The sequence number of the transfer webhook. The numbers start from 1 and increase with each new webhook for a specific transfer.\n\nThe sequence number can help you restore the correct sequence of events even if they arrive out of order.',
      ),
    ),
  ),
  status: v.pipe(
    v.picklist([
      'approvalPending',
      'atmWithdrawal',
      'atmWithdrawalReversalPending',
      'atmWithdrawalReversed',
      'authAdjustmentAuthorised',
      'authAdjustmentError',
      'authAdjustmentRefused',
      'authorised',
      'bankTransfer',
      'bankTransferPending',
      'booked',
      'bookingPending',
      'cancelled',
      'capturePending',
      'captureReversalPending',
      'captureReversed',
      'captured',
      'capturedExternally',
      'chargeback',
      'chargebackExternally',
      'chargebackPending',
      'chargebackReversalPending',
      'chargebackReversed',
      'credited',
      'depositCorrection',
      'depositCorrectionPending',
      'dispute',
      'disputeClosed',
      'disputeExpired',
      'disputeNeedsReview',
      'error',
      'expired',
      'failed',
      'fee',
      'feePending',
      'interchangeAdjusted',
      'internalTransfer',
      'internalTransferPending',
      'invoiceDeduction',
      'invoiceDeductionPending',
      'manualCorrectionPending',
      'manuallyCorrected',
      'matchedStatement',
      'matchedStatementPending',
      'merchantPayin',
      'merchantPayinPending',
      'merchantPayinReversed',
      'merchantPayinReversedPending',
      'miscCost',
      'miscCostPending',
      'paymentCost',
      'paymentCostPending',
      'pending',
      'pendingApproval',
      'pendingExecution',
      'received',
      'refundPending',
      'refundReversalPending',
      'refundReversed',
      'refunded',
      'refundedExternally',
      'refused',
      'rejected',
      'reserveAdjustment',
      'reserveAdjustmentPending',
      'returned',
      'reversalReceived',
      'reversed',
      'secondChargeback',
      'secondChargebackPending',
      'undefined',
    ]),
    v.description(
      "The result of the transfer.\n\nFor example:\n\n- **received**: an outgoing transfer request is created.\n- **refused**: the transfer request is rejected by Adyen for one of the following reasons:\n  - Transfer limit exceeded.\n  - Transaction rule requirements violated.\n- **authorised**: the transfer request is authorized and the funds are reserved.\n- **booked**: the funds are deducted from your user's balance account.\n - **failed**: the transfer is rejected by the counterparty's bank.\n- **returned**: the transfer is returned by the counterparty's bank.",
    ),
  ),
  tracing: v.optional(
    v.pipe(
      v.union([
        v.intersect([UKFpsTracingDataSchema, v.object({ type: v.literal('ukFps') })]),
        v.intersect([USAchTracingDataSchema, v.object({ type: v.literal('usAch') })]),
      ]),
      v.description(
        'Contains information for tracing the transfer after Adyen forwards it to the network.',
      ),
    ),
  ),
  tracking: v.optional(
    v.pipe(
      v.union([
        v.intersect([
          ConfirmationTrackingDataSchema,
          v.object({ type: v.literal('confirmation') }),
        ]),
        v.intersect([EstimationTrackingDataSchema, v.object({ type: v.literal('estimation') })]),
        v.intersect([
          InternalReviewTrackingDataSchema,
          v.object({ type: v.literal('internalReview') }),
        ]),
      ]),
      v.description('The latest tracking information of the transfer.'),
    ),
  ),
  transactionRulesResult: v.optional(
    v.pipe(
      TransactionRulesResultSchema,
      v.description('Contains the results of the evaluation of the transaction rules.'),
    ),
  ),
  type: v.optional(
    v.pipe(
      v.picklist([
        'payment',
        'capture',
        'captureReversal',
        'refund',
        'refundReversal',
        'chargeback',
        'chargebackCorrection',
        'chargebackReversal',
        'chargebackReversalCorrection',
        'secondChargeback',
        'secondChargebackCorrection',
        'atmWithdrawal',
        'atmWithdrawalReversal',
        'internalTransfer',
        'internalDirectDebit',
        'manualCorrection',
        'invoiceDeduction',
        'depositCorrection',
        'reserveAdjustment',
        'bankTransfer',
        'bankDirectDebit',
        'cardTransfer',
        'miscCost',
        'paymentCost',
        'fee',
        'leftover',
        'grant',
        'capitalFundsCollection',
        'cashOutInstruction',
        'cashoutFee',
        'cashoutRepayment',
        'cashoutFunding',
        'repayment',
        'installment',
        'installmentReversal',
        'balanceAdjustment',
        'balanceRollover',
        'balanceMigration',
        'interestPayout',
        'fxSell',
        'fxBuy',
      ]),
      v.description(
        'The type of transfer or transaction. For example, **refund**, **payment**, **internalTransfer**, **bankTransfer**.',
      ),
    ),
  ),
  ultimateParty: v.optional(
    v.pipe(
      UltimatePartyIdentificationSchema,
      v.description('The ultimate sender of the funds of the transfer (ultimate debtor).'),
    ),
  ),
  updatedAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date and time when the event was triggered, in ISO 8601 extended format. For example, **2020-12-18T10:15:30+01:00**.',
      ),
    ),
  ),
})

export type TransferDataSchema = v.InferOutput<typeof TransferDataSchema>

export const FindTransfersResponseSchema = v.partial(
  v.strictObject({
    _links: v.pipe(
      LinksSchema,
      v.description('Contains links to the next and previous page whenever applicable.'),
    ),
    data: v.pipe(
      v.array(TransferDataSchema),
      v.description('Contains the transfers that match the query parameters.'),
    ),
  }),
)

export type FindTransfersResponseSchema = v.InferOutput<typeof FindTransfersResponseSchema>

export const InvalidFieldSchema = v.object({
  message: v.pipe(v.string(), v.description('Description of the validation error.')),
  name: v.pipe(v.string(), v.description('The field that has an invalid value.')),
  value: v.pipe(v.string(), v.description('The invalid value.')),
})

export type InvalidFieldSchema = v.InferOutput<typeof InvalidFieldSchema>

export const JSONObjectSchema = v.object({})

export type JSONObjectSchema = v.InferOutput<typeof JSONObjectSchema>

export const RestServiceErrorSchema = v.strictObject({
  detail: v.pipe(
    v.string(),
    v.description('A human-readable explanation specific to this occurrence of the problem.'),
  ),
  errorCode: v.pipe(v.string(), v.description('A code that identifies the problem type.')),
  instance: v.optional(
    v.pipe(
      v.string(),
      v.description('A unique URI that identifies the specific occurrence of the problem.'),
    ),
  ),
  invalidFields: v.optional(
    v.pipe(
      v.array(InvalidFieldSchema),
      v.description('Detailed explanation of each validation error, when applicable.'),
    ),
  ),
  requestId: v.optional(
    v.pipe(
      v.string(),
      v.description('A unique reference for the request, essentially the same as `pspReference`.'),
    ),
  ),
  response: v.optional(v.pipe(JSONObjectSchema, v.description('JSON response payload.'))),
  status: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('The HTTP status code.'),
  ),
  title: v.pipe(v.string(), v.description('A short, human-readable summary of the problem type.')),
  type: v.pipe(
    v.string(),
    v.description(
      'A URI that identifies the problem type, pointing to human-readable documentation on this problem type.',
    ),
  ),
})

export type RestServiceErrorSchema = v.InferOutput<typeof RestServiceErrorSchema>

export const ReturnTransferRequestSchema = v.strictObject({
  amount: v.pipe(
    AmountSchema,
    v.description('Contains information about the amount to be returned.'),
  ),
  reference: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(80)),
      v.description(
        'Your internal reference for the return. If you don\'t provide this in the request, Adyen generates a unique reference. This reference is used in all communication with you about the instruction status.\n\nWe recommend using a unique value per instruction.\nIf you need to provide multiple references for a transaction, separate them with hyphens ("-").\n',
      ),
    ),
  ),
})

export type ReturnTransferRequestSchema = v.InferOutput<typeof ReturnTransferRequestSchema>

export const ReturnTransferResponseSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.string(), v.description('The unique identifier of the return.')),
    reference: v.pipe(v.string(), v.description('Your internal reference for the return.')),
    status: v.pipe(
      v.picklist(['Authorised', 'Declined']),
      v.description(
        'The resulting status of the return.\n\nPossible values: **Authorised**, **Declined**.',
      ),
    ),
    transferId: v.pipe(
      v.string(),
      v.description('The unique identifier of the original transfer.'),
    ),
  }),
)

export type ReturnTransferResponseSchema = v.InferOutput<typeof ReturnTransferResponseSchema>

export const RoutingDetailsSchema = v.partial(
  v.strictObject({
    detail: v.pipe(
      v.string(),
      v.description('A human-readable explanation specific to this occurrence of the problem.'),
    ),
    errorCode: v.pipe(v.string(), v.description('A code that identifies the problem type.')),
    priority: v.pipe(
      v.picklist(['crossBorder', 'fast', 'instant', 'internal', 'regular', 'wire']),
      v.description(
        'The priority for the bank transfer. This sets the speed at which the transfer is sent and the fees that you have to pay. Required for transfers with `category` **bank**.\n\nPossible values:\n\n* **regular**: For normal, low-value transactions.\n\n* **fast**: A faster way to transfer funds, but the fees are higher. Recommended for high-priority, low-value transactions.\n\n* **wire**: The fastest way to transfer funds, but this has the highest fees. Recommended for high-priority, high-value transactions.\n\n* **instant**: For instant funds transfers within the United States and in [SEPA locations](https://www.ecb.europa.eu/paym/integration/retail/sepa/html/index.en.html).\n\n* **crossBorder**: For high-value transfers to a recipient in a different country.\n\n* **internal**: For transfers to an Adyen-issued business bank account (by bank account number/IBAN).',
      ),
    ),
    title: v.pipe(
      v.string(),
      v.description('A short, human-readable summary of the problem type.'),
    ),
  }),
)

export type RoutingDetailsSchema = v.InferOutput<typeof RoutingDetailsSchema>

export const ServiceErrorSchema = v.partial(
  v.strictObject({
    errorCode: v.pipe(v.string(), v.description('The error code mapped to the error message.')),
    errorType: v.pipe(v.string(), v.description('The category of the error.')),
    message: v.pipe(v.string(), v.description('A short explanation of the issue.')),
    pspReference: v.pipe(v.string(), v.description('The PSP reference of the payment.')),
    status: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The HTTP response status.'),
    ),
  }),
)

export type ServiceErrorSchema = v.InferOutput<typeof ServiceErrorSchema>

export const TransferViewSchema = v.strictObject({
  categoryData: v.optional(
    v.pipe(
      v.union([
        v.intersect([BankCategoryDataSchema, v.object({ type: v.literal('bank') })]),
        v.intersect([InternalCategoryDataSchema, v.object({ type: v.literal('internal') })]),
        v.intersect([IssuedCardSchema, v.object({ type: v.literal('issuedCard') })]),
        v.intersect([PlatformPaymentSchema, v.object({ type: v.literal('platformPayment') })]),
      ]),
      v.description('The relevant data according to the transfer category.'),
    ),
  ),
  id: v.optional(v.pipe(v.string(), v.description('The ID of the resource.'))),
  reference: v.pipe(
    v.string(),
    v.description(
      "The [`reference`](https://docs.adyen.com/api-explorer/#/transfers/latest/post/transfers__reqParam_reference) from the `/transfers` request. If you haven't provided any, Adyen generates a unique reference.",
    ),
  ),
})

export type TransferViewSchema = v.InferOutput<typeof TransferViewSchema>

export const TransactionSchema = v.strictObject({
  accountHolder: v.pipe(
    ResourceReferenceSchema,
    v.description(
      'Contains information about the account holder associated with the `balanceAccount`.',
    ),
  ),
  amount: v.pipe(
    AmountSchema,
    v.description('Contains information about the amount of the transaction.'),
  ),
  balanceAccount: v.pipe(
    ResourceReferenceSchema,
    v.description('Contains information about the balance account involved in the transaction.'),
  ),
  balancePlatform: v.pipe(
    v.string(),
    v.description('The unique identifier of the balance platform.'),
  ),
  bookingDate: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The date the transaction was booked into the balance account.'),
  ),
  creationDate: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date and time when the event was triggered, in ISO 8601 extended format. For example, **2025-03-19T10:15:30+01:00**.',
      ),
    ),
  ),
  description: v.optional(
    v.pipe(v.string(), v.description('The `description` from the `/transfers` request.')),
  ),
  id: v.pipe(v.string(), v.description('The unique identifier of the transaction.')),
  paymentInstrument: v.optional(
    v.pipe(
      PaymentInstrumentSchema,
      v.description(
        'Contains information about the payment instrument that was used for the transaction.',
      ),
    ),
  ),
  referenceForBeneficiary: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The reference sent to or received from the counterparty.\n\n* For outgoing funds, this is the [`referenceForBeneficiary`](https://docs.adyen.com/api-explorer/#/transfers/latest/post/transfers__resParam_referenceForBeneficiary) from the  [`/transfers`](https://docs.adyen.com/api-explorer/#/transfers/latest/post/transfers__reqParam_referenceForBeneficiary) request.\n\n * For incoming funds, this is the reference from the sender.',
      ),
    ),
  ),
  status: v.pipe(
    v.picklist(['booked', 'pending']),
    v.description(
      'The status of the transaction.\n\n Possible values:\n\n* **pending**: The transaction is still pending.\n\n* **booked**: The transaction has been booked to the balance account.\n\n',
    ),
  ),
  transfer: v.optional(
    v.pipe(
      TransferViewSchema,
      v.description('Contains information about the transfer related to the transaction.'),
    ),
  ),
  valueDate: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The date the transfer amount becomes available in the balance account.'),
  ),
})

export type TransactionSchema = v.InferOutput<typeof TransactionSchema>

export const TransactionSearchResponseSchema = v.partial(
  v.strictObject({
    _links: v.pipe(
      LinksSchema,
      v.description('Contains links to the next and previous page whenever applicable.'),
    ),
    data: v.pipe(
      v.array(TransactionSchema),
      v.description('Contains the transactions that match the query parameters.'),
    ),
  }),
)

export type TransactionSearchResponseSchema = v.InferOutput<typeof TransactionSearchResponseSchema>

export const TransferSchema = v.strictObject({
  accountHolder: v.optional(
    v.pipe(
      ResourceReferenceSchema,
      v.description(
        'The account holder associated with the balance account involved in the transfer.',
      ),
    ),
  ),
  amount: v.pipe(AmountSchema, v.description('The amount of the transfer.')),
  balanceAccount: v.optional(
    v.pipe(
      ResourceReferenceSchema,
      v.description('Contains information about the balance account involved in the transfer.'),
    ),
  ),
  category: v.pipe(
    v.picklist([
      'bank',
      'card',
      'grants',
      'interest',
      'internal',
      'issuedCard',
      'platformPayment',
      'topUp',
    ]),
    v.description(
      'The category of the transfer.\n\nPossible values:\n\n - **bank**: A transfer involving a [transfer instrument](https://docs.adyen.com/api-explorer/legalentity/latest/post/transferInstruments#responses-200-id) or a bank account.\n\n- **card**: A transfer involving a third-party card.\n\n- **grants**: A transfer related to a capital grant, such as a disbursement or a repayment.\n\n- **interest**: A transfer that settles accrued [interest](https://docs.adyen.com/business-accounts/earn-returns) on a business account.\n\n- **internal**: A transfer between [balance accounts](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/balanceAccounts#responses-200-id) within your platform.\n\n- **issuedCard**: A transfer initiated by an Adyen-issued card.\n\n- **platformPayment**: Funds movements related to payments that are acquired for your users.\n\n- **topUp**: An incoming transfer initiated by your user to top up their balance account.',
    ),
  ),
  categoryData: v.optional(
    v.pipe(
      v.union([
        v.intersect([BankCategoryDataSchema, v.object({ type: v.literal('bank') })]),
        v.intersect([InternalCategoryDataSchema, v.object({ type: v.literal('internal') })]),
        v.intersect([IssuedCardSchema, v.object({ type: v.literal('issuedCard') })]),
        v.intersect([PlatformPaymentSchema, v.object({ type: v.literal('platformPayment') })]),
      ]),
      v.description('The relevant data according to the transfer category.'),
    ),
  ),
  counterparty: v.pipe(CounterpartyV3Schema, v.description('The other party in the transfer.')),
  createdAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date and time when the transfer was created, in ISO 8601 extended format. For example, **2020-12-18T10:15:30+01:00**.',
      ),
    ),
  ),
  creationDate: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date and time when the event was triggered, in ISO 8601 extended format. For example, **2020-12-18T10:15:30+01:00**.',
      ),
      v.metadata({ deprecated: true }),
    ),
  ),
  description: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Your description for the transfer. It is used by most banks as the transfer description. We recommend sending a maximum of 140 characters, otherwise the description may be truncated.\n\nSupported characters: **[a-z] [A-Z] [0-9] / - ?** **: ( ) . , ' + Space**\n\nSupported characters for **regular** and **fast** transfers to a US counterparty: **[a-z] [A-Z] [0-9] & $ % # @** **~ = + - _ ' \" ! ?**",
      ),
    ),
  ),
  directDebitInformation: v.optional(
    v.pipe(DirectDebitInformationSchema, v.description('The details of the direct debit.')),
  ),
  direction: v.optional(
    v.pipe(
      v.picklist(['incoming', 'outgoing']),
      v.description(
        'The direction of the transfer.\n\nPossible values: **incoming**, **outgoing**.',
      ),
    ),
  ),
  executionDate: v.optional(
    v.pipe(
      ExecutionDateSchema,
      v.description(
        'Contains information about the date when the transfer will be processed. The execution date must be within 30 days of the current date.\n\nUntil the execution date:\n- The `status` of the transfer remains as **received**.\n- The `reason` of the transfer remains as **pending**.\n\n',
      ),
    ),
  ),
  id: v.optional(v.pipe(v.string(), v.description('The ID of the resource.'))),
  paymentInstrument: v.optional(
    v.pipe(
      PaymentInstrumentSchema,
      v.description('Contains information about the payment instrument used in the transfer.'),
    ),
  ),
  reason: v.optional(
    v.pipe(
      v.picklist([
        'accountHierarchyNotActive',
        'amountLimitExceeded',
        'approvalExpired',
        'approved',
        'avsDeclined',
        'balanceAccountTemporarilyBlockedByTransactionRule',
        'blockCard',
        'callReferral',
        'cancelled',
        'captureCard',
        'cardExpired',
        'cardholderAuthenticationRequired',
        'cashbackAmountExceedsLimit',
        'cavvDeclined',
        'contactlessFallback',
        'contactlessLimitReached',
        'counterpartyAccountBlocked',
        'counterpartyAccountClosed',
        'counterpartyAccountNotFound',
        'counterpartyAddressRequired',
        'counterpartyBankTimedOut',
        'counterpartyBankUnavailable',
        'cryptographicFailure',
        'cvcDeclined',
        'declined',
        'declinedByBapValidation',
        'declinedByTransactionRule',
        'declinedNonGeneric',
        'directDebitNotSupported',
        'doNotHonor',
        'domesticDebitTransactionNotAllowed',
        'duplicateTransmissionDetected',
        'error',
        'formatError',
        'fraud',
        'fraudCancelled',
        'honorWithId',
        'internalTimeout',
        'invalidAccount',
        'invalidAmount',
        'invalidAuthorizationLifeCycle',
        'invalidCard',
        'invalidExpiryDate',
        'invalidFromAccount',
        'invalidIssuer',
        'invalidMerchant',
        'invalidPin',
        'invalidToAccount',
        'invalidTransaction',
        'issuerSuspectedFraud',
        'lostCard',
        'mobilePinRequired',
        'noCheckingAccount',
        'noSavingsAccount',
        'not3dAuthenticated',
        'notEnoughBalance',
        'notSubmitted',
        'notSupported',
        'partiallyApproved',
        'pending',
        'pendingApproval',
        'pendingExecution',
        'pinNotChanged',
        'pinRequired',
        'pinTriesExceeded',
        'pinValidationNotPossible',
        'purchaseAmountOnlyNoCashBack',
        'refusedByCounterpartyBank',
        'refusedByCustomer',
        'restrictedCard',
        'revocationOfAuth',
        'routeNotFound',
        'scaAuthenticationRequired',
        'scaFailed',
        'schemeAdvice',
        'securityViolation',
        'shopperCancelled',
        'stolenCard',
        'threedsDynamicLinkingMismatch',
        'transactionNotPermitted',
        'transferInstrumentDoesNotExist',
        'unableToRouteTransaction',
        'unknown',
        'withdrawalAmountExceeded',
        'withdrawalCountExceeded',
      ]),
      v.description('Additional information about the status of the transfer.'),
    ),
  ),
  reference: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(80)),
      v.description(
        "Your reference for the transfer, used internally within your platform. If you don't provide this in the request, Adyen generates a unique reference.",
      ),
    ),
  ),
  referenceForBeneficiary: v.optional(
    v.pipe(
      v.string(),
      v.description(
        ' A reference that is sent to the recipient. This reference is also sent in all webhooks related to the transfer, so you can use it to track statuses for both the source and recipient of funds.\n\n Supported characters: **a-z**, **A-Z**, **0-9**.The maximum length depends on the `category`.\n\n - **internal**: 80 characters\n\n- **bank**: 35 characters when transferring to an IBAN, 15 characters for others.',
      ),
    ),
  ),
  review: v.optional(
    v.pipe(
      TransferReviewSchema,
      v.description('Contains status updates related to additional reviews.'),
    ),
  ),
  status: v.pipe(
    v.picklist([
      'approvalPending',
      'atmWithdrawal',
      'atmWithdrawalReversalPending',
      'atmWithdrawalReversed',
      'authAdjustmentAuthorised',
      'authAdjustmentError',
      'authAdjustmentRefused',
      'authorised',
      'bankTransfer',
      'bankTransferPending',
      'booked',
      'bookingPending',
      'cancelled',
      'capturePending',
      'captureReversalPending',
      'captureReversed',
      'captured',
      'capturedExternally',
      'chargeback',
      'chargebackExternally',
      'chargebackPending',
      'chargebackReversalPending',
      'chargebackReversed',
      'credited',
      'depositCorrection',
      'depositCorrectionPending',
      'dispute',
      'disputeClosed',
      'disputeExpired',
      'disputeNeedsReview',
      'error',
      'expired',
      'failed',
      'fee',
      'feePending',
      'interchangeAdjusted',
      'internalTransfer',
      'internalTransferPending',
      'invoiceDeduction',
      'invoiceDeductionPending',
      'manualCorrectionPending',
      'manuallyCorrected',
      'matchedStatement',
      'matchedStatementPending',
      'merchantPayin',
      'merchantPayinPending',
      'merchantPayinReversed',
      'merchantPayinReversedPending',
      'miscCost',
      'miscCostPending',
      'paymentCost',
      'paymentCostPending',
      'pending',
      'pendingApproval',
      'pendingExecution',
      'received',
      'refundPending',
      'refundReversalPending',
      'refundReversed',
      'refunded',
      'refundedExternally',
      'refused',
      'rejected',
      'reserveAdjustment',
      'reserveAdjustmentPending',
      'returned',
      'reversalReceived',
      'reversed',
      'secondChargeback',
      'secondChargebackPending',
      'undefined',
    ]),
    v.description(
      "The result of the transfer.\n\nFor example:\n\n- **received**: an outgoing transfer request is created.\n- **refused**: the transfer request is rejected by Adyen for one of the following reasons:\n  - Transfer limit exceeded.\n  - Transaction rule requirements violated.\n- **authorised**: the transfer request is authorized and the funds are reserved.\n- **booked**: the funds are deducted from your user's balance account.\n - **failed**: the transfer is rejected by the counterparty's bank.\n- **returned**: the transfer is returned by the counterparty's bank.",
    ),
  ),
  type: v.optional(
    v.pipe(
      v.picklist([
        'payment',
        'capture',
        'captureReversal',
        'refund',
        'refundReversal',
        'chargeback',
        'chargebackCorrection',
        'chargebackReversal',
        'chargebackReversalCorrection',
        'secondChargeback',
        'secondChargebackCorrection',
        'atmWithdrawal',
        'atmWithdrawalReversal',
        'internalTransfer',
        'internalDirectDebit',
        'manualCorrection',
        'invoiceDeduction',
        'depositCorrection',
        'reserveAdjustment',
        'bankTransfer',
        'bankDirectDebit',
        'cardTransfer',
        'miscCost',
        'paymentCost',
        'fee',
        'leftover',
        'grant',
        'capitalFundsCollection',
        'cashOutInstruction',
        'cashoutFee',
        'cashoutRepayment',
        'cashoutFunding',
        'repayment',
        'installment',
        'installmentReversal',
        'balanceAdjustment',
        'balanceRollover',
        'balanceMigration',
        'interestPayout',
        'fxSell',
        'fxBuy',
      ]),
      v.description(
        'The type of transfer or transaction. For example, **refund**, **payment**, **internalTransfer**, **bankTransfer**.',
      ),
    ),
  ),
  ultimateParty: v.optional(
    v.pipe(
      UltimatePartyIdentificationSchema,
      v.description('The ultimate sender of the funds of the transfer (ultimate debtor).'),
    ),
  ),
})

export type TransferSchema = v.InferOutput<typeof TransferSchema>

export const TransferRequestReviewSchema = v.partial(
  v.strictObject({
    numberOfApprovalsRequired: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Specifies the number of [approvals](https://docs.adyen.com/api-explorer/transfers/latest/post/transfers/approve) required to process the transfer.',
      ),
    ),
    scaOnApproval: v.pipe(
      v.boolean(),
      v.description(
        'Specifies whether you will initiate Strong Customer Authentication (SCA) in thePOST [/transfers/approve](https://docs.adyen.com/api-explorer/transfers/latest/post/transfers/approve) request.\n\nOnly applies to transfers made with an Adyen [business account](https://docs.adyen.com/platforms/business-accounts).',
      ),
    ),
  }),
)

export type TransferRequestReviewSchema = v.InferOutput<typeof TransferRequestReviewSchema>

export const TransferInfoSchema = v.strictObject({
  amount: v.pipe(AmountSchema, v.description('The amount of the transfer.')),
  balanceAccountId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the source [balance account](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/balanceAccounts#responses-200-id).\n\nIf you want to make a transfer using a **virtual** **bankAccount** assigned to the balance account, you must specify the [payment instrument ID](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/paymentInstruments#responses-200-id) of the **virtual** **bankAccount**. If you only specify a balance account ID, Adyen uses the default **physical** **bankAccount** payment instrument assigned to the balance account.',
      ),
    ),
  ),
  category: v.pipe(
    v.picklist(['bank', 'card', 'internal', 'issuedCard', 'platformPayment', 'topUp']),
    v.description(
      'The category of the transfer.\n\nPossible values:\n\n - **bank**: A transfer involving a [transfer instrument](https://docs.adyen.com/api-explorer/legalentity/latest/post/transferInstruments#responses-200-id) or a bank account.\n\n- **card**: A transfer involving a third-party card.\n\n- **internal**: A transfer between [balance accounts](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/balanceAccounts#responses-200-id) within your platform.\n\n- **issuedCard**: A transfer initiated by an Adyen-issued card.\n\n- **platformPayment**: Funds movements related to payments that are acquired for your users.\n\n- **topUp**: An incoming transfer initiated by your user to top up their balance account.',
    ),
  ),
  counterparty: v.pipe(
    CounterpartyInfoV3Schema,
    v.description(
      'The other party involved in the funds transfer. A bank account, a balance account, a card, or a transfer instrument is required.',
    ),
  ),
  description: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(140)),
      v.description(
        "Your description for the transfer. It is used by most banks as the transfer description. We recommend sending a maximum of 140 characters, otherwise the description may be truncated.\n\nSupported characters: **[a-z] [A-Z] [0-9] / - ?** **: ( ) . , ' + Space**\n\nSupported characters for **regular** and **fast** transfers to a US counterparty: **[a-z] [A-Z] [0-9] & $ % # @** **~ = + - _ ' \" ! ?**",
      ),
    ),
  ),
  executionDate: v.optional(
    v.pipe(
      ExecutionDateSchema,
      v.description(
        'The date when the transfer will be processed. This date must be within 30 days of the current date.\n\nUntil the `executionDate`:\n- The `status` of the transfer remains as **received**.\n- The `reason` of the transfer remains as **pending**.\n\n',
      ),
    ),
  ),
  paymentInstrumentId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the source [payment instrument](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/paymentInstruments#responses-200-id).\n\nIf you want to make a transfer using a **virtual** **bankAccount**, you must specify the payment instrument ID of the **virtual** **bankAccount**. If you only specify a balance account ID, Adyen uses the default **physical** **bankAccount** payment instrument assigned to the balance account.',
      ),
    ),
  ),
  priorities: v.optional(
    v.pipe(
      v.array(v.picklist(['crossBorder', 'fast', 'instant', 'internal', 'regular', 'wire'])),
      v.description(
        " The list of priorities for the bank transfer. This sets the speed at which the transfer is sent and the fees that you have to pay. You can provide multiple priorities. Adyen will try to pay out using the priority you list first. If that's not possible, it moves on to the next option in the order of your provided priorities. \n\nPossible values:\n\n* **regular**: For normal, low-value transactions.\n\n* **fast**: A faster way to transfer funds, but the fees are higher. Recommended for high-priority, low-value transactions.\n\n* **wire**: The fastest way to transfer funds, but this has the highest fees. Recommended for high-priority, high-value transactions.\n\n* **instant**: For instant funds transfers within the United States and in [SEPA locations](https://www.ecb.europa.eu/paym/integration/retail/sepa/html/index.en.html).\n\n* **crossBorder**: For high-value transfers to a recipient in a different country.\n\n* **internal**: For transfers to an Adyen-issued business bank account (by bank account number/IBAN).\n\nRequired for transfers with `category` **bank**. For more details, see [fallback priorities](https://docs.adyen.com/payouts/payout-service/payout-to-users/#fallback-priorities).",
      ),
    ),
  ),
  priority: v.optional(
    v.pipe(
      v.picklist(['crossBorder', 'fast', 'instant', 'internal', 'regular', 'wire']),
      v.description(
        'The priority for the bank transfer. This sets the speed at which the transfer is sent and the fees that you have to pay. Required for transfers with `category` **bank**.\n\nPossible values:\n\n* **regular**: For normal, low-value transactions.\n\n* **fast**: A faster way to transfer funds, but the fees are higher. Recommended for high-priority, low-value transactions.\n\n* **wire**: The fastest way to transfer funds, but this has the highest fees. Recommended for high-priority, high-value transactions.\n\n* **instant**: For instant funds transfers within the United States and in [SEPA locations](https://www.ecb.europa.eu/paym/integration/retail/sepa/html/index.en.html).\n\n* **crossBorder**: For high-value transfers to a recipient in a different country.\n\n* **internal**: For transfers to an Adyen-issued business bank account (by bank account number/IBAN).',
      ),
    ),
  ),
  reference: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(80)),
      v.description(
        "Your reference for the transfer, used internally within your platform. If you don't provide this in the request, Adyen generates a unique reference.",
      ),
    ),
  ),
  referenceForBeneficiary: v.optional(
    v.pipe(
      v.string(),
      v.description(
        ' A reference that is sent to the recipient. This reference is also sent in all webhooks related to the transfer, so you can use it to track statuses for both parties involved in the funds movement.\n\n Supported characters: **a-z**, **A-Z**, **0-9**. The maximum length depends on the `category`.\n\n- **internal**: 80 characters\n\n- **bank**: 35 characters when transferring to an IBAN, 15 characters for others.',
      ),
    ),
  ),
  review: v.optional(
    v.pipe(
      TransferRequestReviewSchema,
      v.description('Contains information required for triggering transfer reviews. '),
    ),
  ),
  type: v.optional(
    v.pipe(
      v.picklist(['bankTransfer', 'internalTransfer', 'internalDirectDebit']),
      v.description(
        'The type of transfer.\n\nPossible values:\n\n - **bankTransfer**: for push transfers to a transfer instrument or a bank account. The `category` must be **bank**.\n- **internalTransfer**: for push transfers between balance accounts. The `category` must be **internal**.\n- **internalDirectDebit**: for pull transfers (direct debits) between balance accounts. The `category` must be **internal**. \n\n',
      ),
    ),
  ),
  ultimateParty: v.optional(
    v.pipe(
      UltimatePartyIdentificationSchema,
      v.description('The ultimate sender of the funds of the transfer (ultimate debtor).'),
    ),
  ),
})

export type TransferInfoSchema = v.InferOutput<typeof TransferInfoSchema>

export const TransferServiceRestServiceErrorSchema = v.strictObject({
  detail: v.pipe(
    v.string(),
    v.description('A human-readable explanation specific to this occurrence of the problem.'),
  ),
  errorCode: v.pipe(v.string(), v.description('A code that identifies the problem type.')),
  instance: v.optional(
    v.pipe(
      v.string(),
      v.description('A unique URI that identifies the specific occurrence of the problem.'),
    ),
  ),
  invalidFields: v.optional(
    v.pipe(
      v.array(InvalidFieldSchema),
      v.description('Detailed explanation of each validation error, when applicable.'),
    ),
  ),
  requestId: v.optional(
    v.pipe(
      v.string(),
      v.description('A unique reference for the request, essentially the same as `pspReference`.'),
    ),
  ),
  response: v.optional(v.pipe(JSONObjectSchema, v.description('JSON response payload.'))),
  routingDetails: v.optional(
    v.pipe(
      v.array(RoutingDetailsSchema),
      v.description(
        'Detailed explanation of each attempt to route the transfer with the priorities from the request.',
      ),
    ),
  ),
  status: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('The HTTP status code.'),
  ),
  title: v.pipe(v.string(), v.description('A short, human-readable summary of the problem type.')),
  type: v.pipe(
    v.string(),
    v.description(
      'A URI that identifies the problem type, pointing to human-readable documentation on this problem type.',
    ),
  ),
})

export type TransferServiceRestServiceErrorSchema = v.InferOutput<
  typeof TransferServiceRestServiceErrorSchema
>

export const CashOutInfoCounterpartySchema = v.partial(
  v.object({
    transferInstrumentId: v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the counterparty transfer instrument.\n\nIf you do not provide this field, the cashout funds remain in the instructing balance account after the cashout transfer is settled.',
      ),
    ),
  }),
)

export type CashOutInfoCounterpartySchema = v.InferOutput<typeof CashOutInfoCounterpartySchema>

export const CashOutTransferSchema = v.object({
  amount: v.pipe(
    AmountSchema,
    v.description(
      'The amount of the cashout instruction transaction, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
    ),
  ),
  id: v.pipe(v.string(), v.description('The reference of the cashout transfer.')),
  type: v.pipe(
    v.picklist(['cashoutRepayment', 'cashoutFee']),
    v.description(
      "The type of the cashout transfer.\n\nPossible values: \n- **cashoutRepayment**: Corresponds to the transfer created to deduct the cashout amount after settlement.\n- **cashoutFee**: Corresponds to the transfer created to debit the cashout fee form the user's balance account.",
    ),
  ),
})

export type CashOutTransferSchema = v.InferOutput<typeof CashOutTransferSchema>

export const CashOutSchema = v.object({
  amount: v.pipe(
    AmountSchema,
    v.description(
      'Contains the amount of the cashout, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
    ),
  ),
  counterparty: v.optional(
    v.pipe(
      CashOutInfoCounterpartySchema,
      v.description('Contains information about the counterparty of the cashout transfer.'),
    ),
  ),
  description: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Allowed and returned only when you provide the `counterparty.transferInstrumentId` field.\n\nYour description of the cashout transfer. This description is used by most banks as the transfer description. We recommend sending a maximum of 140 characters, otherwise the description may be truncated.\n\nIf you do not provide a description, Adyen generates a description automatically. This generated description is not returned in the response.\n\nSupported characters: **[a-z] [A-Z] [0-9] / - ? : ( ) . , ' + Space**.",
      ),
    ),
  ),
  fee: v.optional(
    v.pipe(
      FeeSchema,
      v.description(
        'Contains the currency and value of the cashout fee, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
      ),
    ),
  ),
  id: v.pipe(v.string(), v.description('The unique identifier of the cashout reference.')),
  instructingBalanceAccountId: v.pipe(
    v.string(),
    v.description(
      'The unique identifier of the balance account that initiates the cashout request.',
    ),
  ),
  referenceForBeneficiary: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Allowed and returned only when you provide the `counterparty.transferInstrumentId` field.\n\nThe reference that is sent to the recipient of a cashout transfer. This reference is also sent in all webhooks related to the cashout transfer, so you can use it to track the status of the transfer.\n\nIf you do not provide a reference for the beneficiary, Adyen generates one automatically. This generated reference for the beneficiary is not returned in the response.\n\nSupported characters: **a-z**, **A-Z**, **0-9**.',
      ),
    ),
  ),
  transferInstrumentId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        '**Use `counterparty.transferInstrumentId` instead.**\n\nThe unique identifier of the counterparty transfer instrument.',
      ),
      v.metadata({ deprecated: true }),
    ),
  ),
  transfers: v.pipe(
    v.array(CashOutTransferSchema),
    v.description('The list of transfers related to cashout.'),
  ),
})

export type CashOutSchema = v.InferOutput<typeof CashOutSchema>

export const CashOutInfoSchema = v.object({
  amount: v.pipe(
    AmountSchema,
    v.description(
      'Contains the amount of the cashout, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
    ),
  ),
  counterparty: v.optional(
    v.pipe(
      CashOutInfoCounterpartySchema,
      v.description('Contains information about the counterparty of the cashout transfer.'),
    ),
  ),
  description: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Allowed and returned only when you provide the `counterparty.transferInstrumentId` field.\n\nYour description of the cashout transfer. This description is used by most banks as the transfer description. We recommend sending a maximum of 140 characters, otherwise the description may be truncated.\n\nIf you do not provide a description, Adyen generates a description automatically. This generated description is not returned in the response.\n\nSupported characters: **[a-z] [A-Z] [0-9] / - ? : ( ) . , ' + Space**.",
      ),
    ),
  ),
  fee: v.optional(
    v.pipe(
      FeeSchema,
      v.description(
        'Contains the currency and value of the cashout fee, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
      ),
    ),
  ),
  id: v.optional(
    v.pipe(v.string(), v.description('The ID of the resource.'), v.metadata({ readOnly: true })),
  ),
  instructingBalanceAccountId: v.pipe(
    v.string(),
    v.description(
      'The unique identifier of the balance account that initiates the cashout request.',
    ),
  ),
  referenceForBeneficiary: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Allowed and returned only when you provide the `counterparty.transferInstrumentId` field.\n\nThe reference that is sent to the recipient of a cashout transfer. This reference is also sent in all webhooks related to the cashout transfer, so you can use it to track the status of the transfer.\n\nIf you do not provide a reference for the beneficiary, Adyen generates one automatically. This generated reference for the beneficiary is not returned in the response.\n\nSupported characters: **a-z**, **A-Z**, **0-9**.',
      ),
    ),
  ),
  transferInstrumentId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        '**Use `counterparty.transferInstrumentId` instead.**\n\nThe unique identifier of the counterparty transfer instrument.',
      ),
      v.metadata({ deprecated: true }),
    ),
  ),
})

export type CashOutInfoSchema = v.InferOutput<typeof CashOutInfoSchema>

export const DefaultErrorResponseEntitySchema = v.pipe(
  v.partial(
    v.object({
      detail: v.pipe(
        v.string(),
        v.description('A human-readable explanation specific to this occurrence of the problem.'),
      ),
      errorCode: v.pipe(v.string(), v.description('Unique business error code.')),
      instance: v.pipe(
        v.string(),
        v.description(
          'A URI that identifies the specific occurrence of the problem if applicable.',
        ),
      ),
      invalidFields: v.pipe(
        v.array(InvalidFieldSchema),
        v.description('Array of fields with validation errors when applicable.'),
      ),
      requestId: v.pipe(v.string(), v.description('The unique reference for the request.')),
      status: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The HTTP status code.'),
      ),
      title: v.pipe(
        v.string(),
        v.description('A short, human-readable summary of the problem type.'),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'A URI that identifies the validation error type. It points to human-readable documentation for the problem type.',
        ),
      ),
    }),
  ),
  v.description('Standardized error response following RFC-7807 format'),
  v.metadata({ externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc7807' } }),
)

export type DefaultErrorResponseEntitySchema = v.InferOutput<
  typeof DefaultErrorResponseEntitySchema
>
