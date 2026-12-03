import { type } from 'arktype'

export const AULocalAccountIdentificationSchema = type({
  accountNumber: type('string')
    .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
    .narrow((data, ctx) => [...data].length <= 9 || ctx.mustBe('at most 9 characters'))
    .describe('The bank account number, without separators or whitespace.'),
  bsbCode: type('string')
    .narrow((data, ctx) => [...data].length === 6 || ctx.mustBe('exactly 6 characters'))
    .describe(
      'The 6-digit [Bank State Branch (BSB) code](https://en.wikipedia.org/wiki/Bank_state_branch), without separators or whitespace.',
    ),
  type: type("'auLocal'").describe('**auLocal**'),
  '+': 'reject',
})

export type AULocalAccountIdentificationSchema = typeof AULocalAccountIdentificationSchema.infer

export const AdditionalBankIdentificationSchema = type({
  'code?': type('string').describe('The value of the additional bank identification.'),
  'type?': type("'auBsbCode' | 'caRoutingNumber' | 'gbSortCode' | 'usRoutingNumber'").describe(
    'The type of additional bank identification, depending on the country.\n\nPossible values:\n\n * **auBsbCode**: The 6-digit [Australian Bank State Branch (BSB) code](https://en.wikipedia.org/wiki/Bank_state_branch), without separators or spaces.\n * **caRoutingNumber**: The 9-digit [Canadian routing number](https://en.wikipedia.org/wiki/Routing_number_(Canada)), in EFT format, without separators or spaces.\n * **gbSortCode**: The 6-digit [UK sort code](https://en.wikipedia.org/wiki/Sort_code), without separators or spaces\n * **usRoutingNumber**: The 9-digit [routing number](https://en.wikipedia.org/wiki/ABA_routing_transit_number), without separators or spaces.',
  ),
  '+': 'reject',
})

export type AdditionalBankIdentificationSchema = typeof AdditionalBankIdentificationSchema.infer

export const AddressSchema = type({
  'city?': type('string')
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .describe(
      'The name of the city.\n\nSupported characters: **[a-z] [A-Z] [0-9] . - — / # , ’ ° ( ) : ; [ ] & \\ |** and Space.\n\n> Required when the `category` is **card**.\n',
    ),
  country: type('string').describe(
    'The two-character ISO 3166-1 alpha-2 country code. For example, **US**, **NL**, or **GB**.',
  ),
  'line1?': type('string').describe(
    'The first line of the street address.\n\nSupported characters: **[a-z] [A-Z] [0-9] . - — / # , ’ ° ( ) : ; [ ] & \\ |** and Space.\n\n> Required when the `category` is **card**.\n',
  ),
  'line2?': type('string').describe(
    'The second line of the street address.\n\nSupported characters: **[a-z] [A-Z] [0-9] . - — / # , ’ ° ( ) : ; [ ] & \\ |** and Space.\n\n> Required when the `category` is **card**.\n',
  ),
  'postalCode?': type('string')
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .describe(
      'The postal code.\nMaximum length:\n* 5 digits for an address in the US.\n* 10 characters for an address in all other countries.\n\nSupported characters: **[a-z] [A-Z] [0-9]** and Space.\n\n> Required for addresses in the US.\n',
    ),
  'stateOrProvince?': type('string').describe(
    '   The two-letter ISO 3166-2 state or province code. For example, **CA** in the US or **ON** in Canada.\n\n   > Required for the US and Canada.\n',
  ),
  '+': 'reject',
})

export type AddressSchema = typeof AddressSchema.infer

export const LegSchema = type({
  'arrivalAirportCode?': type('string').describe(
    'The IATA 3-letter airport code of the destination airport. This field is required if the airline data includes leg details.',
  ),
  'basicFareCode?': type('string').describe('The basic fare code for this leg.'),
  'carrierCode?': type('string').describe('IATA code of the carrier operating the flight.'),
  'departureAirportCode?': type('string').describe(
    'The IATA three-letter airport code of the departure airport. This field is required if the airline data includes leg details',
  ),
  'departureDate?': type('string').describe('The flight departure date.'),
  'flightNumber?': type('string').describe('The flight identifier.'),
  '+': 'reject',
})

export type LegSchema = typeof LegSchema.infer

export const AirlineSchema = type({
  'legs?': type(LegSchema).array().describe('Details about the flight legs for this ticket.'),
  'ticketNumber?': type('string').describe("The ticket's unique identifier"),
  '+': 'reject',
})

export type AirlineSchema = typeof AirlineSchema.infer

export const AmountSchema = type({
  currency: type('string').describe(
    'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes) of the amount.',
  ),
  value: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The numeric value of the amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes#minor-units).',
    ),
})

export type AmountSchema = typeof AmountSchema.infer

export const AmountAdjustmentSchema = type({
  'amount?': AmountSchema.describe('The adjustment amount.'),
  'amountAdjustmentType?': type(
    "'atmMarkup' | 'authHoldReserve' | 'exchange' | 'forexMarkup'",
  ).describe(
    'The type of markup that is applied to an authorised payment.\n\nPossible values: **exchange**, **forexMarkup**, **authHoldReserve**, **atmMarkup**.',
  ),
  'basepoints?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The basepoints associated with the applied markup.',
  ),
  '+': 'reject',
})

export type AmountAdjustmentSchema = typeof AmountAdjustmentSchema.infer

export const ApproveTransfersRequestSchema = type({
  'transferIds?': type('string[]').describe(
    'Contains the unique identifiers of the transfers that you want to approve.',
  ),
  '+': 'reject',
})

export type ApproveTransfersRequestSchema = typeof ApproveTransfersRequestSchema.infer

export const BRLocalAccountIdentificationSchema = type({
  accountNumber: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
    .describe('The bank account number, without separators or whitespace.'),
  bankCode: type('string')
    .narrow((data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters'))
    .describe('The 3-digit bank code, with leading zeros.'),
  branchNumber: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
    .describe('The bank account branch number, without separators or whitespace.'),
  'ispb?': type('string')
    .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
    .describe('The 8-digit ISPB, with leading zeros.'),
  type: type("'brLocal'").describe('**brLocal**'),
  '+': 'reject',
})

export type BRLocalAccountIdentificationSchema = typeof BRLocalAccountIdentificationSchema.infer

export const BalanceMutationSchema = type({
  'balance?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      "The amount in the payment's currency that is debited or credited on the balance accounting register.",
    ),
  'currency?': type('string').describe(
    'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
  ),
  'received?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      "The amount in the payment's currency that is debited or credited on the received accounting register.",
    ),
  'reserved?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      "The amount in the payment's currency that is debited or credited on the reserved accounting register.",
    ),
  '+': 'reject',
})

export type BalanceMutationSchema = typeof BalanceMutationSchema.infer

export const PartyIdentificationSchema = type({
  'address?': AddressSchema.describe('The address of the bank account or card owner.'),
  'dateOfBirth?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The date of birth of the individual in [ISO-8601](https://www.w3.org/TR/NOTE-datetime) format. For example, **YYYY-MM-DD**.\n\nAllowed only when `type` is **individual**.',
  ),
  'email?': type('string')
    .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'))
    .describe(
      'The email address of the organization or individual. Maximum length: 254 characters.',
    ),
  'firstName?': type('string').describe(
    'The first name of the individual.\n\nSupported characters: [a-z] [A-Z] - . / — and space.\n\nThis parameter is:\n- Allowed only when `type` is **individual**.\n- Required when `category` is **card**.',
  ),
  'fullName?': type('string').describe(
    'The full name of the entity that owns the bank account or card.\n\nSupported characters: [a-z] [A-Z] [0-9] , . ; : - — / \\ + & ! ? @ ( ) " \' and space.\n\nRequired when `category` is **bank**.',
  ),
  'lastName?': type('string').describe(
    'The last name of the individual.\n\nSupported characters: [a-z] [A-Z] - . / — and space.\n\nThis parameter is:\n- Allowed only when `type` is **individual**.\n- Required when `category` is **card**.',
  ),
  'reference?': type('string')
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe(
      "A unique reference to identify the party or counterparty involved in the transfer. For example, your client's unique wallet or payee ID.\n\nRequired when you include `cardIdentification.storedPaymentMethodId`.",
    ),
  'type?': type("'individual' | 'organization' | 'unknown'").describe(
    'The type of entity that owns the bank account or card.\n\nPossible values: **individual**, **organization**, or **unknown**.\n\nRequired when `category` is **card**. In this case, the value must be **individual**.',
  ),
  'url?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The URL of the organization or individual. Maximum length: 255 characters.'),
  '+': 'reject',
})

export type PartyIdentificationSchema = typeof PartyIdentificationSchema.infer

export const CALocalAccountIdentificationSchema = type({
  accountNumber: type('string')
    .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
    .narrow((data, ctx) => [...data].length <= 12 || ctx.mustBe('at most 12 characters'))
    .describe('The 5- to 12-digit bank account number, without separators or whitespace.'),
  'accountType?': type("'checking' | 'savings'").describe(
    'The bank account type.\n\nPossible values: **checking** or **savings**. Defaults to **checking**.',
  ),
  institutionNumber: type('string')
    .narrow((data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters'))
    .describe('The 3-digit institution number, without separators or whitespace.'),
  transitNumber: type('string')
    .narrow((data, ctx) => [...data].length === 5 || ctx.mustBe('exactly 5 characters'))
    .describe('The 5-digit transit number, without separators or whitespace.'),
  type: type("'caLocal'").describe('**caLocal**'),
  '+': 'reject',
})

export type CALocalAccountIdentificationSchema = typeof CALocalAccountIdentificationSchema.infer

export const CZLocalAccountIdentificationSchema = type({
  accountNumber: type('string')
    .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
    .narrow((data, ctx) => [...data].length <= 17 || ctx.mustBe('at most 17 characters'))
    .describe(
      'The 2- to 16-digit bank account number (Číslo účtu) in the following format:\n\n- The optional prefix (předčíslí).\n\n- The required second part (základní část) which must be at least two non-zero digits.\n\nExamples:\n\n- **19-123457** (with prefix)\n\n- **123457** (without prefix)\n\n- **000019-0000123457** (with prefix, normalized)\n\n- **000000-0000123457** (without prefix, normalized)',
    ),
  bankCode: type('string')
    .narrow((data, ctx) => [...data].length === 4 || ctx.mustBe('exactly 4 characters'))
    .describe('The 4-digit bank code (Kód banky), without separators or whitespace.'),
  type: type("'czLocal'").describe('**czLocal**'),
  '+': 'reject',
})

export type CZLocalAccountIdentificationSchema = typeof CZLocalAccountIdentificationSchema.infer

export const DKLocalAccountIdentificationSchema = type({
  accountNumber: type('string')
    .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
    .describe(
      'The 4-10 digits bank account number (Kontonummer) (without separators or whitespace).',
    ),
  bankCode: type('string')
    .narrow((data, ctx) => [...data].length === 4 || ctx.mustBe('exactly 4 characters'))
    .describe('The 4-digit bank code (Registreringsnummer) (without separators or whitespace).'),
  type: type("'dkLocal'").describe('**dkLocal**'),
  '+': 'reject',
})

export type DKLocalAccountIdentificationSchema = typeof DKLocalAccountIdentificationSchema.infer

export const HKLocalAccountIdentificationSchema = type({
  accountNumber: type('string')
    .narrow((data, ctx) => [...data].length >= 9 || ctx.mustBe('at least 9 characters'))
    .narrow((data, ctx) => [...data].length <= 17 || ctx.mustBe('at most 17 characters'))
    .describe(
      'The 9- to 17-digit bank account number, without separators or whitespace. Starts with the 3-digit branch code.',
    ),
  clearingCode: type('string')
    .narrow((data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters'))
    .describe('The 3-digit clearing code, without separators or whitespace.'),
  type: type("'hkLocal'").describe('**hkLocal**'),
  '+': 'reject',
})

export type HKLocalAccountIdentificationSchema = typeof HKLocalAccountIdentificationSchema.infer

export const HULocalAccountIdentificationSchema = type({
  accountNumber: type('string')
    .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters'))
    .describe('The 24-digit bank account number, without separators or whitespace.'),
  type: type("'huLocal'").describe('**huLocal**'),
  '+': 'reject',
})

export type HULocalAccountIdentificationSchema = typeof HULocalAccountIdentificationSchema.infer

export const IbanAccountIdentificationSchema = type({
  'bic?': type('string').describe("The bank's 8- or 11-character BIC or SWIFT code."),
  iban: type('string').describe(
    'The international bank account number as defined in the [ISO-13616](https://www.iso.org/standard/81090.html) standard.',
  ),
  type: type("'iban'").describe('**iban**'),
  '+': 'reject',
})

export type IbanAccountIdentificationSchema = typeof IbanAccountIdentificationSchema.infer

export const NOLocalAccountIdentificationSchema = type({
  accountNumber: type('string')
    .narrow((data, ctx) => [...data].length === 11 || ctx.mustBe('exactly 11 characters'))
    .describe('The 11-digit bank account number, without separators or whitespace.'),
  type: type("'noLocal'").describe('**noLocal**'),
  '+': 'reject',
})

export type NOLocalAccountIdentificationSchema = typeof NOLocalAccountIdentificationSchema.infer

export const NZLocalAccountIdentificationSchema = type({
  accountNumber: type('string')
    .narrow((data, ctx) => [...data].length >= 15 || ctx.mustBe('at least 15 characters'))
    .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))
    .describe(
      'The 15-16 digit bank account number. The first 2 digits are the bank number, the next 4 digits are the branch number, the next 7 digits are the account number, and the final 2-3 digits are the suffix.',
    ),
  type: type("'nzLocal'").describe('**nzLocal**'),
  '+': 'reject',
})

export type NZLocalAccountIdentificationSchema = typeof NZLocalAccountIdentificationSchema.infer

export const NumberAndBicAccountIdentificationSchema = type({
  accountNumber: type('string')
    .narrow((data, ctx) => [...data].length <= 34 || ctx.mustBe('at most 34 characters'))
    .describe(
      'The bank account number, without separators or whitespace. The length and format depends on the bank or country.',
    ),
  'additionalBankIdentification?': AdditionalBankIdentificationSchema.describe(
    'Additional identification codes of the bank. Some banks may require these identifiers for cross-border transfers.',
  ),
  bic: type('string')
    .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
    .narrow((data, ctx) => [...data].length <= 11 || ctx.mustBe('at most 11 characters'))
    .describe("The bank's 8- or 11-character BIC or SWIFT code."),
  type: type("'numberAndBic'").describe('**numberAndBic**'),
  '+': 'reject',
})

export type NumberAndBicAccountIdentificationSchema =
  typeof NumberAndBicAccountIdentificationSchema.infer

export const PLLocalAccountIdentificationSchema = type({
  accountNumber: type('string')
    .narrow((data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'))
    .describe(
      'The 26-digit bank account number ([Numer rachunku](https://pl.wikipedia.org/wiki/Numer_Rachunku_Bankowego)), without separators or whitespace.',
    ),
  type: type("'plLocal'").describe('**plLocal**'),
  '+': 'reject',
})

export type PLLocalAccountIdentificationSchema = typeof PLLocalAccountIdentificationSchema.infer

export const SELocalAccountIdentificationSchema = type({
  accountNumber: type('string')
    .narrow((data, ctx) => [...data].length >= 7 || ctx.mustBe('at least 7 characters'))
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
    .describe(
      'The 7- to 10-digit bank account number ([Bankkontonummer](https://sv.wikipedia.org/wiki/Bankkonto)), without the clearing number, separators, or whitespace.',
    ),
  clearingNumber: type('string')
    .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
    .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters'))
    .describe(
      'The 4- to 5-digit clearing number ([Clearingnummer](https://sv.wikipedia.org/wiki/Clearingnummer)), without separators or whitespace.',
    ),
  type: type("'seLocal'").describe('**seLocal**'),
  '+': 'reject',
})

export type SELocalAccountIdentificationSchema = typeof SELocalAccountIdentificationSchema.infer

export const SGLocalAccountIdentificationSchema = type({
  accountNumber: type('string')
    .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
    .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters'))
    .describe('The 4- to 19-digit bank account number, without separators or whitespace.'),
  bic: type('string')
    .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
    .narrow((data, ctx) => [...data].length <= 11 || ctx.mustBe('at most 11 characters'))
    .describe("The bank's 8- or 11-character BIC or SWIFT code."),
  'type?': type("'sgLocal'").describe('**sgLocal**'),
  '+': 'reject',
})

export type SGLocalAccountIdentificationSchema = typeof SGLocalAccountIdentificationSchema.infer

export const UKLocalAccountIdentificationSchema = type({
  accountNumber: type('string')
    .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
    .describe('The 8-digit bank account number, without separators or whitespace.'),
  sortCode: type('string')
    .narrow((data, ctx) => [...data].length === 6 || ctx.mustBe('exactly 6 characters'))
    .describe(
      'The 6-digit [sort code](https://en.wikipedia.org/wiki/Sort_code), without separators or whitespace.',
    ),
  type: type("'ukLocal'").describe('**ukLocal**'),
  '+': 'reject',
})

export type UKLocalAccountIdentificationSchema = typeof UKLocalAccountIdentificationSchema.infer

export const USLocalAccountIdentificationSchema = type({
  accountNumber: type('string')
    .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
    .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters'))
    .describe('The bank account number, without separators or whitespace.'),
  'accountType?': type("'checking' | 'savings'").describe(
    'The bank account type.\n\nPossible values: **checking** or **savings**. Defaults to **checking**.',
  ),
  routingNumber: type('string')
    .narrow((data, ctx) => [...data].length === 9 || ctx.mustBe('exactly 9 characters'))
    .describe(
      'The 9-digit [routing number](https://en.wikipedia.org/wiki/ABA_routing_transit_number), without separators or whitespace.',
    ),
  type: type("'usLocal'").describe('**usLocal**'),
  '+': 'reject',
})

export type USLocalAccountIdentificationSchema = typeof USLocalAccountIdentificationSchema.infer

export const BankAccountV3Schema = type({
  accountHolder: PartyIdentificationSchema.describe(
    'Information about the owner of the bank account.',
  ),
  accountIdentification: type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(AULocalAccountIdentificationSchema).and({ type: "'auLocal'" }),
                              ).or(
                                type(BRLocalAccountIdentificationSchema).and({ type: "'brLocal'" }),
                              ),
                            ).or(
                              type(CALocalAccountIdentificationSchema).and({ type: "'caLocal'" }),
                            ),
                          ).or(type(CZLocalAccountIdentificationSchema).and({ type: "'czLocal'" })),
                        ).or(type(DKLocalAccountIdentificationSchema).and({ type: "'dkLocal'" })),
                      ).or(type(HKLocalAccountIdentificationSchema).and({ type: "'hkLocal'" })),
                    ).or(type(HULocalAccountIdentificationSchema).and({ type: "'huLocal'" })),
                  ).or(type(IbanAccountIdentificationSchema).and({ type: "'iban'" })),
                ).or(type(NOLocalAccountIdentificationSchema).and({ type: "'noLocal'" })),
              ).or(type(NZLocalAccountIdentificationSchema).and({ type: "'nzLocal'" })),
            ).or(type(NumberAndBicAccountIdentificationSchema).and({ type: "'numberAndBic'" })),
          ).or(type(PLLocalAccountIdentificationSchema).and({ type: "'plLocal'" })),
        ).or(type(SELocalAccountIdentificationSchema).and({ type: "'seLocal'" })),
      ).or(type(SGLocalAccountIdentificationSchema).and({ type: "'sgLocal'" })),
    ).or(type(UKLocalAccountIdentificationSchema).and({ type: "'ukLocal'" })),
  )
    .or(type(USLocalAccountIdentificationSchema).and({ type: "'usLocal'" }))
    .describe(
      'Contains the bank account details. The fields required in this object depend on the country of the bank account and the currency of the transfer.',
    ),
  'storedPaymentMethodId?': type('string').describe(
    'The unique token that identifies the stored bank account details of the counterparty for a payout.',
  ),
  '+': 'reject',
})

export type BankAccountV3Schema = typeof BankAccountV3Schema.infer

export const BankCategoryDataSchema = type({
  'priority?': type(
    "'crossBorder' | 'fast' | 'instant' | 'internal' | 'regular' | 'wire'",
  ).describe(
    'The priority for the bank transfer. This sets the speed at which the transfer is sent and the fees that you have to pay. Required for transfers with `category` **bank**.\n\nPossible values:\n\n* **regular**: For normal, low-value transactions.\n\n* **fast**: A faster way to transfer funds, but the fees are higher. Recommended for high-priority, low-value transactions.\n\n* **wire**: The fastest way to transfer funds, but this has the highest fees. Recommended for high-priority, high-value transactions.\n\n* **instant**: For instant funds transfers within the United States and in [SEPA locations](https://www.ecb.europa.eu/paym/integration/retail/sepa/html/index.en.html).\n\n* **crossBorder**: For high-value transfers to a recipient in a different country.\n\n* **internal**: For transfers to an Adyen-issued business bank account (by bank account number/IBAN).',
  ),
  'type?': type("'bank'").describe('**bank**'),
  '+': 'reject',
})

export type BankCategoryDataSchema = typeof BankCategoryDataSchema.infer

export const CancelTransfersRequestSchema = type({
  'transferIds?': type('string[]').describe(
    'Contains the unique identifiers of the transfers that you want to cancel.',
  ),
  '+': 'reject',
})

export type CancelTransfersRequestSchema = typeof CancelTransfersRequestSchema.infer

export const CapitalBalanceSchema = type({
  currency: type('string').describe(
    'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
  ),
  fee: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Fee amount.'),
  principal: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Principal amount.'),
  total: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Total amount. A sum of principal amount and fee amount.'),
  '+': 'reject',
})

export type CapitalBalanceSchema = typeof CapitalBalanceSchema.infer

export const GrantCounterpartySchema = type({
  'accountHolderId?': type('string').describe('The identifier of the receiving account holder.'),
  'balanceAccountId?': type('string').describe(
    'The identifier of the balance account that belongs to the receiving account holder.',
  ),
  'transferInstrumentId?': type('string').describe(
    'The identifier of the transfer instrument that belongs to the legal entity of the account holder.',
  ),
  '+': 'reject',
})

export type GrantCounterpartySchema = typeof GrantCounterpartySchema.infer

export const FeeSchema = type({ amount: AmountSchema.describe('Contains the fee amount.') })

export type FeeSchema = typeof FeeSchema.infer

export const RepaymentTermSchema = type({
  estimatedDays: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The estimated term for repaying the grant, in days.',
  ),
  'maximumDays?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum term for repaying the grant, in days. Only applies when `contractType` is **loan**.',
  ),
  '+': 'reject',
})

export type RepaymentTermSchema = typeof RepaymentTermSchema.infer

export const ThresholdRepaymentSchema = type({
  amount: AmountSchema.describe('The amount to be repaid on a 30-day basis.'),
  '+': 'reject',
})

export type ThresholdRepaymentSchema = typeof ThresholdRepaymentSchema.infer

export const RepaymentSchema = type({
  basisPoints: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The repayment that is deducted daily from incoming net volume, in [basis points](https://www.investopedia.com/terms/b/basispoint.asp).',
  ),
  'term?': RepaymentTermSchema.describe(
    'An object containing the details of the configuration for repayment term.',
  ),
  'threshold?': ThresholdRepaymentSchema.describe(
    'An object containing the details of the 30-day repayment threshold.',
  ),
  '+': 'reject',
})

export type RepaymentSchema = typeof RepaymentSchema.infer

export const CapitalGrantSchema = type({
  'amount?': AmountSchema.describe(
    'An object containing the amount of the grant, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
  ),
  balances: CapitalBalanceSchema.describe(
    'An object containing the details of the existing grant.',
  ),
  'counterparty?': GrantCounterpartySchema.describe(
    'An object containing the details of the receiving party of the grant.',
  ),
  'fee?': FeeSchema.describe(
    'An object containing the fee currency and value, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
  ),
  grantAccountId: type('string').describe(
    'The identifier of the grant account used for the grant.',
  ),
  grantOfferId: type('string').describe(
    'The identifier of the grant offer that has been selected and from which the grant details will be used.',
  ),
  id: type('string').describe('The identifier of the grant reference.'),
  'repayment?': RepaymentSchema.describe(
    'An object containing the details of the 30-day repayment threshold.',
  ),
  status: type("'Pending' | 'Active' | 'Repaid' | 'Failed' | 'WrittenOff' | 'Revoked'").describe(
    'The current status of the grant. Possible values: **Pending**, **Active**, **Repaid**, **WrittenOff**, **Failed**, **Revoked**.',
  ),
  '+': 'reject',
})

export type CapitalGrantSchema = typeof CapitalGrantSchema.infer

export const GrantInfoCounterpartySchema = type({
  'balanceAccountId?': type('string').describe(
    'The identifier of the balance account that belongs to the receiving account holder.',
  ),
  'transferInstrumentId?': type('string').describe(
    'The identifier of the transfer instrument that belongs to the legal entity of the account holder.',
  ),
  '+': 'reject',
})

export type GrantInfoCounterpartySchema = typeof GrantInfoCounterpartySchema.infer

export const CapitalGrantInfoSchema = type({
  'counterparty?': GrantInfoCounterpartySchema.describe(
    'An object containing the details of the receiving party of the grant.',
  ),
  grantAccountId: type('string').describe(
    'The identifier of the grant account used for the grant.',
  ),
  grantOfferId: type('string').describe(
    'The identifier of the grant offer that has been selected and from which the grant details will be used.',
  ),
  '+': 'reject',
})

export type CapitalGrantInfoSchema = typeof CapitalGrantInfoSchema.infer

export const CapitalGrantsSchema = type({
  grants: type(CapitalGrantSchema).array().describe('The unique identifier of the grant.'),
  '+': 'reject',
})

export type CapitalGrantsSchema = typeof CapitalGrantsSchema.infer

export const CardIdentificationSchema = type({
  'expiryMonth?': type('string')
    .narrow((data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'))
    .describe(
      'The expiry month of the card.\n\nFormat: two digits. Add a leading zero for single-digit months. For example:\n* 03 = March\n* 11 = November',
    ),
  'expiryYear?': type('string')
    .narrow((data, ctx) => [...data].length === 4 || ctx.mustBe('exactly 4 characters'))
    .describe('The expiry year of the card.\n\nFormat: four digits. For example: 2020'),
  'issueNumber?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'))
    .describe('The issue number of the card. Applies only to some UK debit cards.'),
  'number?': type('string')
    .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
    .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters'))
    .describe(
      'The card number without any separators.\n\nFor security, the response only includes the last four digits of the card number.',
    ),
  'startMonth?': type('string')
    .narrow((data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'))
    .describe(
      'The month when the card was issued. Applies only to some UK debit cards.\n\nFormat: two digits. Add a leading zero for single-digit months. For example:\n* 03 = March\n* 11 = November',
    ),
  'startYear?': type('string')
    .narrow((data, ctx) => [...data].length === 4 || ctx.mustBe('exactly 4 characters'))
    .describe(
      'The year when the card was issued. Applies only to some UK debit cards.\n\nFormat: four digits. For example: 2020',
    ),
  'storedPaymentMethodId?': type('string').describe(
    'The unique [token](/payouts/payout-service/pay-out-to-cards/manage-card-information#save-card-details) created to identify the counterparty.\n\n',
  ),
  '+': 'reject',
})

export type CardIdentificationSchema = typeof CardIdentificationSchema.infer

export const CardSchema = type({
  cardHolder: PartyIdentificationSchema.describe('Contains information about the cardholder.'),
  cardIdentification: CardIdentificationSchema.describe(
    'Contains the identification details of the card.',
  ),
  '+': 'reject',
})

export type CardSchema = typeof CardSchema.infer

export const ConfirmationTrackingDataSchema = type({
  status: type("'credited' | 'accepted'").describe(
    "The status of the transfer.\n\nPossible values:\n\n - **credited**: the funds are credited to your user's transfer instrument or bank account.- **accepted**: the request is accepted by the integration.",
  ),
  type: type("'confirmation'").describe(
    "The type of the tracking event.\n\nPossible values:\n\n - **confirmation**: the transfer passed Adyen's internal review.",
  ),
  '+': 'reject',
})

export type ConfirmationTrackingDataSchema = typeof ConfirmationTrackingDataSchema.infer

export const CounterpartyInfoV3Schema = type({
  'balanceAccountId?': type('string').describe(
    'The unique identifier of the counterparty [balance account](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/balanceAccounts#responses-200-id).',
  ),
  'bankAccount?': BankAccountV3Schema.describe(
    'Contains information about the counterparty bank account.',
  ),
  'card?': CardSchema.describe('Contains information about the counterparty card.'),
  'transferInstrumentId?': type('string').describe(
    'The unique identifier of the counterparty [transfer instrument](https://docs.adyen.com/api-explorer/legalentity/latest/post/transferInstruments#responses-200-id).',
  ),
  '+': 'reject',
})

export type CounterpartyInfoV3Schema = typeof CounterpartyInfoV3Schema.infer

export const NameLocationSchema = type({
  'city?': type('string').describe('The city where the merchant is located.'),
  'country?': type('string').describe(
    'The country where the merchant is located in [three-letter country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) format.',
  ),
  'countryOfOrigin?': type('string').describe(
    'The home country in [three-digit country code](https://en.wikipedia.org/wiki/ISO_3166-1_numeric) format, used for government-controlled merchants such as embassies.',
  ),
  'name?': type('string').describe("The name of the merchant's shop or service."),
  'rawData?': type('string').describe('The raw data.'),
  'state?': type('string').describe('The state where the merchant is located.'),
  '+': 'reject',
})

export type NameLocationSchema = typeof NameLocationSchema.infer

export const MerchantDataSchema = type({
  'acquirerId?': type('string').describe("The unique identifier of the merchant's acquirer."),
  'mcc?': type('string').describe('The merchant category code.'),
  'merchantId?': type('string').describe('The unique identifier of the merchant.'),
  'nameLocation?': NameLocationSchema.describe('Contains the name and location of the merchant.'),
  'postalCode?': type('string').describe('The postal code of the merchant.'),
  '+': 'reject',
})

export type MerchantDataSchema = typeof MerchantDataSchema.infer

export const CounterpartyV3Schema = type({
  'balanceAccountId?': type('string').describe(
    'The unique identifier of the counterparty [balance account](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/balanceAccounts#responses-200-id).',
  ),
  'bankAccount?': BankAccountV3Schema.describe(
    'Contains information about the counterparty bank account.',
  ),
  'card?': CardSchema.describe('Contains information about the counterparty card.'),
  'merchant?': MerchantDataSchema.describe('Contains information about the merchant.'),
  'transferInstrumentId?': type('string').describe(
    'The unique identifier of the counterparty [transfer instrument](https://docs.adyen.com/api-explorer/legalentity/latest/post/transferInstruments#responses-200-id).',
  ),
  '+': 'reject',
})

export type CounterpartyV3Schema = typeof CounterpartyV3Schema.infer

export const DirectDebitInformationSchema = type({
  'dateOfSignature?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date when the direct debit mandate was accepted by your user, in [ISO-8601](https://www.w3.org/TR/NOTE-datetime) format.',
  ),
  'dueDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("The date when the funds are deducted from your user's balance account."),
  'mandateId?': type('string').describe('Your unique identifier for the direct debit mandate.'),
  'sequenceType?': type('string').describe(
    "Identifies the direct debit transfer's type.\nPossible values: **OneOff**, **First**, **Recurring**, **Final**.",
  ),
  '+': 'reject',
})

export type DirectDebitInformationSchema = typeof DirectDebitInformationSchema.infer

export const EstimationTrackingDataSchema = type({
  estimatedArrivalTime: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The estimated time the beneficiary should have access to the funds.'),
  type: type("'estimation'").describe(
    'The type of tracking event. \n\nPossible values: \n\n- **estimation**: the estimated date and time of when the funds will be credited has been determined.',
  ),
  '+': 'reject',
})

export type EstimationTrackingDataSchema = typeof EstimationTrackingDataSchema.infer

export const ExecutionDateSchema = type({
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The date when the transfer will be processed. This date must be:\n* Within 30 days of the current date.\n* In the [ISO 8601 format](https://www.iso.org/iso-8601-date-and-time-format.html) **YYYY-MM-DD**. For example: 2025-01-31',
  ),
  'timezone?': type('string').describe(
    'The timezone that applies to the execution date. Use a timezone identifier from the [tz database](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones).\n\nExample: **America/Los_Angeles**.\n Default value: **Europe/Amsterdam**.',
  ),
  '+': 'reject',
})

export type ExecutionDateSchema = typeof ExecutionDateSchema.infer

export const ExternalReasonSchema = type({
  'code?': type('string').describe('The reason code.'),
  'description?': type('string').describe('The description of the reason code.'),
  'namespace?': type('string').describe('The namespace for the reason code.'),
  '+': 'reject',
})

export type ExternalReasonSchema = typeof ExternalReasonSchema.infer

export const LinkSchema = type({
  'href?': type('string').describe('The link to the resource.'),
  '+': 'reject',
})

export type LinkSchema = typeof LinkSchema.infer

export const LinksSchema = type({
  'next?': LinkSchema.describe('Contains a link to the next page.'),
  'prev?': LinkSchema.describe('Contains a link to the previous page.'),
  '+': 'reject',
})

export type LinksSchema = typeof LinksSchema.infer

export const ResourceReferenceSchema = type({
  'description?': type('string').describe('The description of the resource.'),
  'id?': type('string').describe('The unique identifier of the resource.'),
  'reference?': type('string').describe('The reference for the resource.'),
  '+': 'reject',
})

export type ResourceReferenceSchema = typeof ResourceReferenceSchema.infer

export const InternalCategoryDataSchema = type({
  'modificationMerchantReference?': type('string').describe(
    "The capture's merchant reference included in the transfer.",
  ),
  'modificationPspReference?': type('string').describe(
    'The capture reference included in the transfer.',
  ),
  'type?': type("'internal'").describe('**internal**'),
  '+': 'reject',
})

export type InternalCategoryDataSchema = typeof InternalCategoryDataSchema.infer

export const RelayedAuthorisationDataSchema = type({
  'metadata?': type({ '[string]': 'string' }).describe(
    'Contains key-value pairs of your references and descriptions, for example, `customId`:`your-own-custom-field-12345`.',
  ),
  'reference?': type('string').describe('Your reference for the relayed authorisation data.'),
  '+': 'reject',
})

export type RelayedAuthorisationDataSchema = typeof RelayedAuthorisationDataSchema.infer

export const ThreeDSecureSchema = type({
  'acsTransactionId?': type('string').describe(
    'The transaction identifier for the Access Control Server',
  ),
  '+': 'reject',
})

export type ThreeDSecureSchema = typeof ThreeDSecureSchema.infer

export const TransferNotificationValidationFactSchema = type({
  'result?': type('string').describe('The evaluation result of the validation fact.'),
  'type?': type('string').describe('The type of the validation fact.'),
  '+': 'reject',
})

export type TransferNotificationValidationFactSchema =
  typeof TransferNotificationValidationFactSchema.infer

export const IssuedCardSchema = type({
  'authorisationType?': type('string').describe(
    'The authorisation type. For example, **defaultAuthorisation**, **preAuthorisation**, **finalAuthorisation**',
  ),
  'networkVariant?': type("'maestro_us' | 'mastercard' | 'visa'").describe(
    'The card variant associated with the payment network used to route or process the transaction. For single-network cards, this matches the `brandVariant`. For US dual-network cards routed over an alternate network, this value reflects the specific tier or sub-type under that processing network.',
  ),
  'panEntryMode?': type(
    "'chip' | 'cof' | 'contactless' | 'ecommerce' | 'magstripe' | 'manual' | 'token'",
  ).describe(
    'Indicates the method used for entering the PAN to initiate a transaction.\n\nPossible values: **manual**, **chip**, **magstripe**, **contactless**, **cof**, **ecommerce**, **token**.',
  ),
  'processingType?': type(
    "'atmWithdraw' | 'balanceInquiry' | 'ecommerce' | 'moto' | 'pos' | 'purchaseWithCashback' | 'recurring' | 'token'",
  ).describe(
    'Contains information about how the payment was processed.\n\nPossible values: **atmWithdraw**, **balanceInquiry**, **ecommerce**, **moto**, **pos**, **purchaseWithCashback**, **recurring**, **token**.',
  ),
  'relayedAuthorisationData?': RelayedAuthorisationDataSchema.describe(
    'If you are using relayed authorisation, this object contains information from the relayed authorisation response from your server.',
  ),
  'schemeTraceId?': type('string').describe(
    'The identifier of the original payment. This ID is provided by the scheme and can be alphanumeric or numeric, depending on the scheme. The `schemeTraceID` should refer to an original `schemeUniqueTransactionID` provided in an earlier payment (not necessarily processed by Adyen). A `schemeTraceId` is typically available for authorization adjustments or recurring payments.',
  ),
  'schemeUniqueTransactionId?': type('string').describe(
    'The unique identifier created by the scheme. This ID can be alphanumeric or numeric depending on the scheme.',
  ),
  'threeDSecure?': ThreeDSecureSchema.describe(
    'The data of the result from the 3DS authentication.',
  ),
  'type?': type("'issuedCard'").describe('**issuedCard**'),
  'validationFacts?': type(TransferNotificationValidationFactSchema)
    .array()
    .describe(
      'The evaluation of the validation facts. See [validation checks](https://docs.adyen.com/issuing/validation-checks) for more information.',
    ),
  '+': 'reject',
})

export type IssuedCardSchema = typeof IssuedCardSchema.infer

export const PlatformPaymentSchema = type({
  'modificationMerchantReference?': type('string').describe(
    "The capture's merchant reference included in the transfer.",
  ),
  'modificationPspReference?': type('string').describe(
    'The capture reference included in the transfer.',
  ),
  'paymentMerchantReference?': type('string').describe(
    "The payment's merchant reference included in the transfer.",
  ),
  'platformPaymentType?': type
    .enumerated(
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
    )
    .describe(
      "Specifies the nature of the transfer. This parameter helps categorize transfers so you can reconcile transactions at a later time, using the Balance Platform Accounting Report for [marketplaces](https://docs.adyen.com/marketplaces/reports-and-fees/balance-platform-accounting-report/) or [platforms](https://docs.adyen.com/platforms/reports-and-fees/balance-platform-accounting-report/).\n\nPossible values:\n\n* **AcquiringFees**: The acquiring fee (the aggregated amount of interchange and scheme fee) incurred on a transaction.\n\n* **AdyenCommission**: The transaction fee due to Adyen under [blended rates](https://www.adyen.com/knowledge-hub/guides/payments-training-guide/get-the-best-from-your-card-processing).\n\n* **AdyenFees**: All transaction fees due to Adyen. This is the aggregated amount of Adyen's commission and markup.\n\n* **AdyenMarkup**: The transaction fee due to Adyen under [Interchange++ pricing](https://www.adyen.com/pricing).\n\n* **BalanceAccount**: The amount booked to your user after the deduction of the relevant fees.\n\n* **Commission**: Your platform's or marketplace's commission on a transaction.\n\n* **DCCPlatformCommission**: **deprecated** The Dynamic Currency Conversion (DCC) fee on a transaction.\n\n* **DCCMarkup**: The Dynamic Currency Conversion (DCC) fee on a transaction.\n\n* **Interchange**: The interchange fee (fee paid to the issuer) incurred on a transaction.\n\n* **PaymentFee**: The aggregated amount of all transaction fees.\n\n* **Remainder**: The leftover amount after currency conversion.\n\n* **SchemeFee**: The scheme fee incurred on a transaction.\n\n* **Surcharge**: The surcharge paid by the customer on a transaction.\n\n* **Tip**: The tip paid by the customer.\n\n* **TopUp**: An incoming transfer to top up your user's balance account.\n\n* **VAT**: The value-added tax charged on the payment.",
    ),
  'pspPaymentReference?': type('string').describe(
    'The payment reference included in the transfer.',
  ),
  'type?': type("'platformPayment'").describe('**platformPayment**'),
  '+': 'reject',
})

export type PlatformPaymentSchema = typeof PlatformPaymentSchema.infer

export const TransferNotificationMerchantDataSchema = type({
  'acquirerId?': type('string').describe("The unique identifier of the merchant's acquirer."),
  'city?': type('string').describe('The city where the merchant is located.'),
  'country?': type('string').describe('The country where the merchant is located.'),
  'countryCode?': type('string').describe(
    "The two-character country code of the merchant's location, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.",
  ),
  'mcc?': type('string').describe('The merchant category code.'),
  'merchantId?': type('string').describe('The unique identifier of the merchant.'),
  'name?': type('string').describe("The name of the merchant's shop or service."),
  'postalCode?': type('string').describe('The postal code of the merchant.'),
  '+': 'reject',
})

export type TransferNotificationMerchantDataSchema =
  typeof TransferNotificationMerchantDataSchema.infer

export const TransferNotificationCounterPartySchema = type({
  'balanceAccountId?': type('string').describe(
    'The unique identifier of the counterparty [balance account](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/balanceAccounts#responses-200-id).',
  ),
  'bankAccount?': BankAccountV3Schema.describe(
    'Contains information about the counterparty bank account.',
  ),
  'card?': CardSchema.describe('Contains information about the counterparty card.'),
  'merchant?': TransferNotificationMerchantDataSchema.describe(
    'Contains information about the merchant.',
  ),
  'transferInstrumentId?': type('string').describe(
    'The unique identifier of the counterparty [transfer instrument](https://docs.adyen.com/api-explorer/legalentity/latest/post/transferInstruments#responses-200-id).',
  ),
  '+': 'reject',
})

export type TransferNotificationCounterPartySchema =
  typeof TransferNotificationCounterPartySchema.infer

export const InterchangeDataSchema = type({
  'interchangeAmount?': AmountSchema.describe(
    'The currency and value of the adjusted interchange fee.',
  ),
  'interchangeRateIndicator?': type('string').describe(
    'A 3-character alphanumeric code assigned by Visa that identifies the specific interchange reimbursement program a transaction qualified for. The code is assigned based on the card type, entry mode, and security data provided.',
  ),
  type: type("'interchangeData'").describe(
    'The type of events data. \n\nPossible values: \n\n - **interchangeData**: information about the interchange fee applied to a transaction.',
  ),
  '+': 'reject',
})

export type InterchangeDataSchema = typeof InterchangeDataSchema.infer

export const IssuingTransactionDataSchema = type({
  'captureCycleId?': type('string').describe('captureCycleId associated with transfer event.'),
  type: type("'issuingTransactionData'").describe(
    'The type of events data. \n\nPossible values: \n\n - **issuingTransactionData**: issuing transaction data',
  ),
  '+': 'reject',
})

export type IssuingTransactionDataSchema = typeof IssuingTransactionDataSchema.infer

export const LodgingSchema = type({
  'checkInDate?': type('string').describe('The check-in date.'),
  'numberOfNights?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of nights the room is booked for.',
  ),
  '+': 'reject',
})

export type LodgingSchema = typeof LodgingSchema.infer

export const MerchantPurchaseDataSchema = type({
  'airline?': AirlineSchema.describe('Airline information.'),
  'lodging?': type(LodgingSchema).array().describe('Lodging information.'),
  type: type("'merchantPurchaseData'").describe(
    'The type of events data. \n\nPossible values: \n\n - **merchantPurchaseData**: merchant purchase data',
  ),
  '+': 'reject',
})

export type MerchantPurchaseDataSchema = typeof MerchantPurchaseDataSchema.infer

export const ModificationSchema = type({
  'direction?': type('string').describe('The direction of the money movement.'),
  'id?': type('string').describe('Our reference for the modification.'),
  'reference?': type('string').describe(
    'Your reference for the modification, used internally within your platform.',
  ),
  'status?': type
    .enumerated(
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
    )
    .describe('The status of the transfer event.'),
  'type?': type('string').describe('The type of transfer modification.'),
  '+': 'reject',
})

export type ModificationSchema = typeof ModificationSchema.infer

export const UKFpsTracingDataSchema = type({
  fpid: type('string').describe(
    'The FPS trace number. This is a unique identifier assigned to transfers processed by [FPS](https://www.bankofengland.co.uk/payment-systems/services/faster-payments-service).',
  ),
  type: type("'ukFps'").describe('**ukFps**'),
  '+': 'reject',
})

export type UKFpsTracingDataSchema = typeof UKFpsTracingDataSchema.infer

export const USAchTracingDataSchema = type({
  traceNumber: type('string').describe(
    'The ACH trace number. This is a unique 15-digit identifier assigned to transfers processed by [ACH](https://fiscal.treasury.gov/payments-from-government/automated-clearing-house-ach).',
  ),
  type: type("'usAch'").describe('**usAch**'),
  '+': 'reject',
})

export type USAchTracingDataSchema = typeof USAchTracingDataSchema.infer

export const InternalReviewTrackingDataSchema = type({
  'reason?': type("'refusedForRegulatoryReasons'").describe(
    "The reason why the transfer failed Adyen's internal review. \n\nPossible values:\n\n- **refusedForRegulatoryReasons**: the transfer does not comply with Adyen's risk policy. For more information, [contact the Support Team](https://www.adyen.help/hc/en-us/requests/new). ",
  ),
  status: type("'pending' | 'failed'").describe(
    "The status of the transfer.\n\nPossible values:\n\n - **pending**: the transfer is under internal review by Adyen.\n\n- **failed**: the transfer failed Adyen's internal review. For details, see `reason`.\n\n",
  ),
  type: type("'internalReview'").describe(
    "The type of tracking event. \n\nPossible values: \n\n - **internalReview**: the transfer was flagged because it does not comply with Adyen's risk policy.",
  ),
  '+': 'reject',
})

export type InternalReviewTrackingDataSchema = typeof InternalReviewTrackingDataSchema.infer

export const TransferEventSchema = type({
  'amount?': AmountSchema.describe(
    'The original journal amount. Only applicable for [issuing](https://docs.adyen.com/issuing/) integrations.',
  ),
  'amountAdjustments?': type(AmountAdjustmentSchema)
    .array()
    .describe(
      'The amount adjustments in this transfer. Only applicable for [issuing](https://docs.adyen.com/issuing/) integrations.',
    ),
  'arn?': type('string').describe(
    'Scheme unique arn identifier useful for tracing captures, chargebacks, refunds, etc.',
  ),
  'bookingDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date when the transfer request was sent.'),
  'estimatedArrivalTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The estimated time when the beneficiary should have access to the funds.'),
  'eventsData?': type(
    type(
      type(type(InterchangeDataSchema).and({ type: "'interchangeData'" })).or(
        type(IssuingTransactionDataSchema).and({ type: "'issuingTransactionData'" }),
      ),
    ).or(type(MerchantPurchaseDataSchema).and({ type: "'merchantPurchaseData'" })),
  )
    .array()
    .describe('A list of event data.'),
  'externalReason?': ExternalReasonSchema.describe('The external reason for the transfer status.'),
  'id?': type('string').describe('The unique identifier of the transfer event.'),
  'modification?': ModificationSchema.describe(
    'The payment modification. Only applicable for [returned internal transfers](https://docs.adyen.com/platforms/internal-fund-transfers/internal-transfer-webhooks/#returned-internal-transfer).',
  ),
  'mutations?': type(BalanceMutationSchema)
    .array()
    .describe('The list of balance mutations per event.'),
  'originalAmount?': AmountSchema.describe(
    'The amount in the original currency. Only applicable for [issuing](https://docs.adyen.com/issuing/) integrations. ',
  ),
  'reason?': type
    .enumerated(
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
    )
    .describe('The reason for the transfer status.'),
  'status?': type
    .enumerated(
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
    )
    .describe('The status of the transfer event.'),
  'tracingData?': type(type(UKFpsTracingDataSchema).and({ type: "'ukFps'" }))
    .or(type(USAchTracingDataSchema).and({ type: "'usAch'" }))
    .describe('Additional tracing information for the tracing event.'),
  'trackingData?': type(
    type(type(ConfirmationTrackingDataSchema).and({ type: "'confirmation'" })).or(
      type(EstimationTrackingDataSchema).and({ type: "'estimation'" }),
    ),
  )
    .or(type(InternalReviewTrackingDataSchema).and({ type: "'internalReview'" }))
    .describe('Additional information for the tracking event.'),
  'transactionId?': type('string').describe(
    'The id of the transaction that is related to this accounting event. Only sent for events of type **accounting** where the balance changes.',
  ),
  'type?': type("'accounting' | 'tracing' | 'tracking'").describe(
    'The type of the transfer event. Possible values: **accounting**, **tracing**, **tracking**.',
  ),
  'updateDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date when the tracking status was updated.'),
  'valueDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date when the funds are expected to be deducted from or credited to the balance account. This date can be in either the past or future.',
  ),
  '+': 'reject',
})

export type TransferEventSchema = typeof TransferEventSchema.infer

export const NetworkReasonSchema = type({
  'code?': type('string').describe(
    'The network-specific reason code. Use `namespace` to identify the code set.',
  ),
  'description?': type('string').describe('A human-readable description of the reason code.'),
  'namespace?': type(
    "'iso8583ResponseCode' | 'ukFpsRejectionCode' | 'ukFpsReturnReasonCode' | 'usAchCorrectionReasonCode' | 'usAchReturnReasonCode'",
  ).describe(
    'The category of codes that `code` belongs to. The `namespace` identifies the payment network and the type of reason\n\nPossible values:\n*  **ukFpsRejectionCode** : Reason code for a rejected Faster Payments transfer.\n*  **ukFpsReturnReasonCode** : Reason code for a returned Faster Payments transfer.\n*  **usAchReturnReasonCode** : Reason code for a returned ACH transfer.\n*  **usAchCorrectionReasonCode** : Reason code for an ACH Notification of Change.\n*  **iso8583ResponseCode** : ISO 8583 response code for a card transfer.\n\n',
  ),
  '+': 'reject',
})

export type NetworkReasonSchema = typeof NetworkReasonSchema.infer

export const PaymentInstrumentSchema = type({
  'description?': type('string').describe('The description of the resource.'),
  'id?': type('string').describe('The unique identifier of the resource.'),
  'reference?': type('string').describe('The reference for the resource.'),
  'tokenType?': type('string').describe(
    'The type of wallet that the network token is associated with.',
  ),
  '+': 'reject',
})

export type PaymentInstrumentSchema = typeof PaymentInstrumentSchema.infer

export const TransferReviewSchema = type({
  'numberOfApprovalsRequired?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Shows the number of [approvals](https://docs.adyen.com/api-explorer/transfers/latest/post/transfers/approve) required to process the transfer.',
  ),
  'scaOnApproval?': type("'completed' | 'notApplicable' | 'required'").describe(
    'Shows the status of the Strong Customer Authentication (SCA) process.\n\nPossible values: **required**, **notApplicable**.',
  ),
  '+': 'reject',
})

export type TransferReviewSchema = typeof TransferReviewSchema.infer

export const TransactionRuleReferenceSchema = type({
  'description?': type('string').describe('The description of the resource.'),
  'id?': type('string').describe('The unique identifier of the resource.'),
  'outcomeType?': type('string').describe('The outcome type of the rule.'),
  'reference?': type('string').describe('The reference for the resource.'),
  'score?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The transaction score determined by the rule. Returned only when `outcomeType` is **scoreBased**.',
  ),
  '+': 'reject',
})

export type TransactionRuleReferenceSchema = typeof TransactionRuleReferenceSchema.infer

export const TransactionRuleSourceSchema = type({
  'id?': type('string').describe('ID of the resource, when applicable.'),
  'type?': type('string').describe(
    'Indicates the type of resource for which the transaction rule is defined.\n\nPossible values:\n\n * **PaymentInstrumentGroup**\n\n* **PaymentInstrument**\n\n* **BalancePlatform**\n\n* **EntityUsageConfiguration**\n\n* **PlatformRule**: The transaction rule is a platform-wide rule imposed by Adyen.',
  ),
  '+': 'reject',
})

export type TransactionRuleSourceSchema = typeof TransactionRuleSourceSchema.infer

export const TransactionEventViolationSchema = type({
  'reason?': type('string').describe('An explanation about why the transaction rule failed.'),
  'transactionRule?': TransactionRuleReferenceSchema.describe(
    'Contains information about the transaction rule.',
  ),
  'transactionRuleSource?': TransactionRuleSourceSchema.describe(
    'Contains information about the resource to which the transaction rule applies.',
  ),
  '+': 'reject',
})

export type TransactionEventViolationSchema = typeof TransactionEventViolationSchema.infer

export const TransactionRulesResultSchema = type({
  'advice?': type('string').describe('The advice given by the Risk analysis.'),
  'allHardBlockRulesPassed?': type('boolean').describe(
    'Indicates whether the transaction passed the evaluation for all hardblock rules',
  ),
  'score?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The score of the Risk analysis.',
  ),
  'triggeredTransactionRules?': type(TransactionEventViolationSchema)
    .array()
    .describe('Array containing all the transaction rules that the transaction triggered.'),
  '+': 'reject',
})

export type TransactionRulesResultSchema = typeof TransactionRulesResultSchema.infer

export const FundingInstrumentSchema = type({
  'cardIdentification?': CardIdentificationSchema.describe(
    'Card details used for the transfer, such as the Primary Account Number (PAN) or stored payment method ID. Required if `sourceOfFunds` is **DEBIT**. Provide either:\n - `storedPaymentMethodId` or \n - `expiryMonth`, `expiryYear`, and `number`.',
  ),
  'networkPaymentReference?': type('string').describe(
    'The unique reference assigned by the card network for the pay-in transaction.',
  ),
  'reference?': type('string').describe(
    'Your internal reference that identifies this funding instrument. Required if `sourceOfFunds` is **DEPOSIT_ACCOUNT**.',
  ),
  'sourceOfFunds?': type("'DEBIT' | 'DEPOSIT_ACCOUNT'").describe(
    'Indicates where the funds used for the transfer originated. Possible values are:\n- **DEBIT** for card-to-card transfers.\n- **DEPOSIT_ACCOUNT** for wallet-to-card transfers.',
  ),
  '+': 'reject',
})

export type FundingInstrumentSchema = typeof FundingInstrumentSchema.infer

export const UltimatePartyIdentificationSchema = type({
  'address?': AddressSchema.describe('The address of the bank account or card owner.'),
  'dateOfBirth?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The date of birth of the individual in [ISO-8601](https://www.w3.org/TR/NOTE-datetime) format. For example, **YYYY-MM-DD**.\n\nAllowed only when `type` is **individual**.',
  ),
  'email?': type('string')
    .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'))
    .describe(
      'The email address of the organization or individual. Maximum length: 254 characters.',
    ),
  'firstName?': type('string').describe(
    'The first name of the individual.\n\nSupported characters: [a-z] [A-Z] - . / — and space.\n\nThis parameter is:\n- Allowed only when `type` is **individual**.\n- Required when `category` is **card**.',
  ),
  'fullName?': type('string').describe(
    'The full name of the entity that owns the bank account or card.\n\nSupported characters: [a-z] [A-Z] [0-9] , . ; : - — / \\ + & ! ? @ ( ) " \' and space.\n\nRequired when `category` is **bank**.',
  ),
  'fundingInstrument?': FundingInstrumentSchema.describe(
    'Details of the card or token used to fund the pay-in transaction.',
  ),
  'lastName?': type('string').describe(
    'The last name of the individual.\n\nSupported characters: [a-z] [A-Z] - . / — and space.\n\nThis parameter is:\n- Allowed only when `type` is **individual**.\n- Required when `category` is **card**.',
  ),
  'reference?': type('string')
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe(
      "A unique reference to identify the party or counterparty involved in the transfer. For example, your client's unique wallet or payee ID.\n\nRequired when you include `cardIdentification.storedPaymentMethodId`.",
    ),
  'type?': type("'individual' | 'organization' | 'unknown'").describe(
    'The type of entity that owns the bank account or card.\n\nPossible values: **individual**, **organization**, or **unknown**.\n\nRequired when `category` is **card**. In this case, the value must be **individual**.',
  ),
  'url?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The URL of the organization or individual. Maximum length: 255 characters.'),
  '+': 'reject',
})

export type UltimatePartyIdentificationSchema = typeof UltimatePartyIdentificationSchema.infer

export const TransferDataSchema = type({
  'accountHolder?': ResourceReferenceSchema.describe(
    'The account holder associated with the balance account involved in the transfer.',
  ),
  amount: AmountSchema.describe('The amount of the transfer.'),
  'balanceAccount?': ResourceReferenceSchema.describe(
    'Contains information about the balance account involved in the transfer.',
  ),
  'balancePlatform?': type('string').describe('The unique identifier of the balance platform.'),
  'balances?': type(BalanceMutationSchema)
    .array()
    .describe('The list of the latest balance statuses in the transfer.'),
  category: type(
    "'bank' | 'card' | 'grants' | 'interest' | 'internal' | 'issuedCard' | 'platformPayment' | 'topUp'",
  ).describe(
    'The category of the transfer.\n\nPossible values:\n\n - **bank**: A transfer involving a [transfer instrument](https://docs.adyen.com/api-explorer/legalentity/latest/post/transferInstruments#responses-200-id) or a bank account.\n\n- **card**: A transfer involving a third-party card.\n\n- **grants**: A transfer related to a capital grant, such as a disbursement or a repayment.\n\n- **interest**: A transfer that settles accrued [interest](https://docs.adyen.com/business-accounts/earn-returns) on a business account.\n\n- **internal**: A transfer between [balance accounts](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/balanceAccounts#responses-200-id) within your platform.\n\n- **issuedCard**: A transfer initiated by an Adyen-issued card.\n\n- **platformPayment**: Funds movements related to payments that are acquired for your users.\n\n- **topUp**: An incoming transfer initiated by your user to top up their balance account.',
  ),
  'categoryData?': type(
    type(
      type(type(BankCategoryDataSchema).and({ type: "'bank'" })).or(
        type(InternalCategoryDataSchema).and({ type: "'internal'" }),
      ),
    ).or(type(IssuedCardSchema).and({ type: "'issuedCard'" })),
  )
    .or(type(PlatformPaymentSchema).and({ type: "'platformPayment'" }))
    .describe('The relevant data according to the transfer category.'),
  'counterparty?': TransferNotificationCounterPartySchema.describe(
    'The other party in the transfer.',
  ),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time when the transfer was created, in ISO 8601 extended format. For example, **2020-12-18T10:15:30+01:00**.',
  ),
  'creationDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time when the event was triggered, in ISO 8601 extended format. For example, **2020-12-18T10:15:30+01:00**.',
  ),
  'description?': type('string').describe(
    "Your description for the transfer. It is used by most banks as the transfer description. We recommend sending a maximum of 140 characters, otherwise the description may be truncated.\n\nSupported characters: **[a-z] [A-Z] [0-9] / - ?** **: ( ) . , ' + Space**\n\nSupported characters for **regular** and **fast** transfers to a US counterparty: **[a-z] [A-Z] [0-9] & $ % # @** **~ = + - _ ' \" ! ?**",
  ),
  'directDebitInformation?': DirectDebitInformationSchema.describe(
    'The details of the direct debit.',
  ),
  'direction?': type("'incoming' | 'outgoing'").describe(
    'The direction of the transfer.\n\nPossible values: **incoming**, **outgoing**.',
  ),
  'eventId?': type('string').describe(
    'The unique identifier of the latest transfer event. Included only when the `category` is **issuedCard**.',
  ),
  'events?': type(TransferEventSchema)
    .array()
    .describe('The list of events leading up to the current status of the transfer.'),
  'executionDate?': ExecutionDateSchema.describe(
    'Contains information about the date when the transfer will be processed. The execution date must be within 30 days of the current date.\n\nUntil the execution date:\n- The `status` of the transfer remains as **received**.\n- The `reason` of the transfer remains as **pending**.\n\n',
  ),
  'externalReason?': ExternalReasonSchema.describe('The external reason of this transfer.'),
  'id?': type('string').describe('The ID of the resource.'),
  'networkReason?': NetworkReasonSchema.describe(
    'Contains information that explains why the transfer was rejected or returned by the network.',
  ),
  'paymentInstrument?': PaymentInstrumentSchema.describe(
    'Contains information about the payment instrument used in the transfer.',
  ),
  'reason?': type
    .enumerated(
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
    )
    .describe('Additional information about the status of the transfer.'),
  'reference?': type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe(
      "Your reference for the transfer, used internally within your platform. If you don't provide this in the request, Adyen generates a unique reference.",
    ),
  'referenceForBeneficiary?': type('string').describe(
    ' A reference that is sent to the recipient. This reference is also sent in all webhooks related to the transfer, so you can use it to track statuses for both the source and recipient of funds.\n\n Supported characters: **a-z**, **A-Z**, **0-9**.The maximum length depends on the `category`.\n\n - **internal**: 80 characters\n\n- **bank**: 35 characters when transferring to an IBAN, 15 characters for others.',
  ),
  'review?': TransferReviewSchema.describe(
    'Contains status updates related to additional reviews.',
  ),
  'sequenceNumber?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The sequence number of the transfer webhook. The numbers start from 1 and increase with each new webhook for a specific transfer.\n\nThe sequence number can help you restore the correct sequence of events even if they arrive out of order.',
  ),
  status: type
    .enumerated(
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
    )
    .describe(
      "The result of the transfer.\n\nFor example:\n\n- **received**: an outgoing transfer request is created.\n- **refused**: the transfer request is rejected by Adyen for one of the following reasons:\n  - Transfer limit exceeded.\n  - Transaction rule requirements violated.\n- **authorised**: the transfer request is authorized and the funds are reserved.\n- **booked**: the funds are deducted from your user's balance account.\n - **failed**: the transfer is rejected by the counterparty's bank.\n- **returned**: the transfer is returned by the counterparty's bank.",
    ),
  'tracing?': type(type(UKFpsTracingDataSchema).and({ type: "'ukFps'" }))
    .or(type(USAchTracingDataSchema).and({ type: "'usAch'" }))
    .describe(
      'Contains information for tracing the transfer after Adyen forwards it to the network.',
    ),
  'tracking?': type(
    type(type(ConfirmationTrackingDataSchema).and({ type: "'confirmation'" })).or(
      type(EstimationTrackingDataSchema).and({ type: "'estimation'" }),
    ),
  )
    .or(type(InternalReviewTrackingDataSchema).and({ type: "'internalReview'" }))
    .describe('The latest tracking information of the transfer.'),
  'transactionRulesResult?': TransactionRulesResultSchema.describe(
    'Contains the results of the evaluation of the transaction rules.',
  ),
  'type?': type
    .enumerated(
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
    )
    .describe(
      'The type of transfer or transaction. For example, **refund**, **payment**, **internalTransfer**, **bankTransfer**.',
    ),
  'ultimateParty?': UltimatePartyIdentificationSchema.describe(
    'The ultimate sender of the funds of the transfer (ultimate debtor).',
  ),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time when the event was triggered, in ISO 8601 extended format. For example, **2020-12-18T10:15:30+01:00**.',
  ),
  '+': 'reject',
})

export type TransferDataSchema = typeof TransferDataSchema.infer

export const FindTransfersResponseSchema = type({
  '_links?': LinksSchema.describe(
    'Contains links to the next and previous page whenever applicable.',
  ),
  'data?': type(TransferDataSchema)
    .array()
    .describe('Contains the transfers that match the query parameters.'),
  '+': 'reject',
})

export type FindTransfersResponseSchema = typeof FindTransfersResponseSchema.infer

export const InvalidFieldSchema = type({
  message: type('string').describe('Description of the validation error.'),
  name: type('string').describe('The field that has an invalid value.'),
  value: type('string').describe('The invalid value.'),
})

export type InvalidFieldSchema = typeof InvalidFieldSchema.infer

export const JSONObjectSchema = type({})

export type JSONObjectSchema = typeof JSONObjectSchema.infer

export const RestServiceErrorSchema = type({
  detail: type('string').describe(
    'A human-readable explanation specific to this occurrence of the problem.',
  ),
  errorCode: type('string').describe('A code that identifies the problem type.'),
  'instance?': type('string').describe(
    'A unique URI that identifies the specific occurrence of the problem.',
  ),
  'invalidFields?': type(InvalidFieldSchema)
    .array()
    .describe('Detailed explanation of each validation error, when applicable.'),
  'requestId?': type('string').describe(
    'A unique reference for the request, essentially the same as `pspReference`.',
  ),
  'response?': JSONObjectSchema.describe('JSON response payload.'),
  status: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The HTTP status code.',
  ),
  title: type('string').describe('A short, human-readable summary of the problem type.'),
  type: type('string').describe(
    'A URI that identifies the problem type, pointing to human-readable documentation on this problem type.',
  ),
  '+': 'reject',
})

export type RestServiceErrorSchema = typeof RestServiceErrorSchema.infer

export const ReturnTransferRequestSchema = type({
  amount: AmountSchema.describe('Contains information about the amount to be returned.'),
  'reference?': type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe(
      'Your internal reference for the return. If you don\'t provide this in the request, Adyen generates a unique reference. This reference is used in all communication with you about the instruction status.\n\nWe recommend using a unique value per instruction.\nIf you need to provide multiple references for a transaction, separate them with hyphens ("-").\n',
    ),
  '+': 'reject',
})

export type ReturnTransferRequestSchema = typeof ReturnTransferRequestSchema.infer

export const ReturnTransferResponseSchema = type({
  'id?': type('string').describe('The unique identifier of the return.'),
  'reference?': type('string').describe('Your internal reference for the return.'),
  'status?': type("'Authorised' | 'Declined'").describe(
    'The resulting status of the return.\n\nPossible values: **Authorised**, **Declined**.',
  ),
  'transferId?': type('string').describe('The unique identifier of the original transfer.'),
  '+': 'reject',
})

export type ReturnTransferResponseSchema = typeof ReturnTransferResponseSchema.infer

export const RoutingDetailsSchema = type({
  'detail?': type('string').describe(
    'A human-readable explanation specific to this occurrence of the problem.',
  ),
  'errorCode?': type('string').describe('A code that identifies the problem type.'),
  'priority?': type(
    "'crossBorder' | 'fast' | 'instant' | 'internal' | 'regular' | 'wire'",
  ).describe(
    'The priority for the bank transfer. This sets the speed at which the transfer is sent and the fees that you have to pay. Required for transfers with `category` **bank**.\n\nPossible values:\n\n* **regular**: For normal, low-value transactions.\n\n* **fast**: A faster way to transfer funds, but the fees are higher. Recommended for high-priority, low-value transactions.\n\n* **wire**: The fastest way to transfer funds, but this has the highest fees. Recommended for high-priority, high-value transactions.\n\n* **instant**: For instant funds transfers within the United States and in [SEPA locations](https://www.ecb.europa.eu/paym/integration/retail/sepa/html/index.en.html).\n\n* **crossBorder**: For high-value transfers to a recipient in a different country.\n\n* **internal**: For transfers to an Adyen-issued business bank account (by bank account number/IBAN).',
  ),
  'title?': type('string').describe('A short, human-readable summary of the problem type.'),
  '+': 'reject',
})

export type RoutingDetailsSchema = typeof RoutingDetailsSchema.infer

export const ServiceErrorSchema = type({
  'errorCode?': type('string').describe('The error code mapped to the error message.'),
  'errorType?': type('string').describe('The category of the error.'),
  'message?': type('string').describe('A short explanation of the issue.'),
  'pspReference?': type('string').describe('The PSP reference of the payment.'),
  'status?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The HTTP response status.',
  ),
  '+': 'reject',
})

export type ServiceErrorSchema = typeof ServiceErrorSchema.infer

export const TransferViewSchema = type({
  'categoryData?': type(
    type(
      type(type(BankCategoryDataSchema).and({ type: "'bank'" })).or(
        type(InternalCategoryDataSchema).and({ type: "'internal'" }),
      ),
    ).or(type(IssuedCardSchema).and({ type: "'issuedCard'" })),
  )
    .or(type(PlatformPaymentSchema).and({ type: "'platformPayment'" }))
    .describe('The relevant data according to the transfer category.'),
  'id?': type('string').describe('The ID of the resource.'),
  reference: type('string').describe(
    "The [`reference`](https://docs.adyen.com/api-explorer/#/transfers/latest/post/transfers__reqParam_reference) from the `/transfers` request. If you haven't provided any, Adyen generates a unique reference.",
  ),
  '+': 'reject',
})

export type TransferViewSchema = typeof TransferViewSchema.infer

export const TransactionSchema = type({
  accountHolder: ResourceReferenceSchema.describe(
    'Contains information about the account holder associated with the `balanceAccount`.',
  ),
  amount: AmountSchema.describe('Contains information about the amount of the transaction.'),
  balanceAccount: ResourceReferenceSchema.describe(
    'Contains information about the balance account involved in the transaction.',
  ),
  balancePlatform: type('string').describe('The unique identifier of the balance platform.'),
  bookingDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the transaction was booked into the balance account.'),
  'creationDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time when the event was triggered, in ISO 8601 extended format. For example, **2025-03-19T10:15:30+01:00**.',
  ),
  'description?': type('string').describe('The `description` from the `/transfers` request.'),
  id: type('string').describe('The unique identifier of the transaction.'),
  'paymentInstrument?': PaymentInstrumentSchema.describe(
    'Contains information about the payment instrument that was used for the transaction.',
  ),
  'referenceForBeneficiary?': type('string').describe(
    'The reference sent to or received from the counterparty.\n\n* For outgoing funds, this is the [`referenceForBeneficiary`](https://docs.adyen.com/api-explorer/#/transfers/latest/post/transfers__resParam_referenceForBeneficiary) from the  [`/transfers`](https://docs.adyen.com/api-explorer/#/transfers/latest/post/transfers__reqParam_referenceForBeneficiary) request.\n\n * For incoming funds, this is the reference from the sender.',
  ),
  status: type("'booked' | 'pending'").describe(
    'The status of the transaction.\n\n Possible values:\n\n* **pending**: The transaction is still pending.\n\n* **booked**: The transaction has been booked to the balance account.\n\n',
  ),
  'transfer?': TransferViewSchema.describe(
    'Contains information about the transfer related to the transaction.',
  ),
  valueDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the transfer amount becomes available in the balance account.'),
  '+': 'reject',
})

export type TransactionSchema = typeof TransactionSchema.infer

export const TransactionSearchResponseSchema = type({
  '_links?': LinksSchema.describe(
    'Contains links to the next and previous page whenever applicable.',
  ),
  'data?': type(TransactionSchema)
    .array()
    .describe('Contains the transactions that match the query parameters.'),
  '+': 'reject',
})

export type TransactionSearchResponseSchema = typeof TransactionSearchResponseSchema.infer

export const TransferSchema = type({
  'accountHolder?': ResourceReferenceSchema.describe(
    'The account holder associated with the balance account involved in the transfer.',
  ),
  amount: AmountSchema.describe('The amount of the transfer.'),
  'balanceAccount?': ResourceReferenceSchema.describe(
    'Contains information about the balance account involved in the transfer.',
  ),
  category: type(
    "'bank' | 'card' | 'grants' | 'interest' | 'internal' | 'issuedCard' | 'platformPayment' | 'topUp'",
  ).describe(
    'The category of the transfer.\n\nPossible values:\n\n - **bank**: A transfer involving a [transfer instrument](https://docs.adyen.com/api-explorer/legalentity/latest/post/transferInstruments#responses-200-id) or a bank account.\n\n- **card**: A transfer involving a third-party card.\n\n- **grants**: A transfer related to a capital grant, such as a disbursement or a repayment.\n\n- **interest**: A transfer that settles accrued [interest](https://docs.adyen.com/business-accounts/earn-returns) on a business account.\n\n- **internal**: A transfer between [balance accounts](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/balanceAccounts#responses-200-id) within your platform.\n\n- **issuedCard**: A transfer initiated by an Adyen-issued card.\n\n- **platformPayment**: Funds movements related to payments that are acquired for your users.\n\n- **topUp**: An incoming transfer initiated by your user to top up their balance account.',
  ),
  'categoryData?': type(
    type(
      type(type(BankCategoryDataSchema).and({ type: "'bank'" })).or(
        type(InternalCategoryDataSchema).and({ type: "'internal'" }),
      ),
    ).or(type(IssuedCardSchema).and({ type: "'issuedCard'" })),
  )
    .or(type(PlatformPaymentSchema).and({ type: "'platformPayment'" }))
    .describe('The relevant data according to the transfer category.'),
  counterparty: CounterpartyV3Schema.describe('The other party in the transfer.'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time when the transfer was created, in ISO 8601 extended format. For example, **2020-12-18T10:15:30+01:00**.',
  ),
  'creationDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time when the event was triggered, in ISO 8601 extended format. For example, **2020-12-18T10:15:30+01:00**.',
  ),
  'description?': type('string').describe(
    "Your description for the transfer. It is used by most banks as the transfer description. We recommend sending a maximum of 140 characters, otherwise the description may be truncated.\n\nSupported characters: **[a-z] [A-Z] [0-9] / - ?** **: ( ) . , ' + Space**\n\nSupported characters for **regular** and **fast** transfers to a US counterparty: **[a-z] [A-Z] [0-9] & $ % # @** **~ = + - _ ' \" ! ?**",
  ),
  'directDebitInformation?': DirectDebitInformationSchema.describe(
    'The details of the direct debit.',
  ),
  'direction?': type("'incoming' | 'outgoing'").describe(
    'The direction of the transfer.\n\nPossible values: **incoming**, **outgoing**.',
  ),
  'executionDate?': ExecutionDateSchema.describe(
    'Contains information about the date when the transfer will be processed. The execution date must be within 30 days of the current date.\n\nUntil the execution date:\n- The `status` of the transfer remains as **received**.\n- The `reason` of the transfer remains as **pending**.\n\n',
  ),
  'id?': type('string').describe('The ID of the resource.'),
  'paymentInstrument?': PaymentInstrumentSchema.describe(
    'Contains information about the payment instrument used in the transfer.',
  ),
  'reason?': type
    .enumerated(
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
    )
    .describe('Additional information about the status of the transfer.'),
  'reference?': type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe(
      "Your reference for the transfer, used internally within your platform. If you don't provide this in the request, Adyen generates a unique reference.",
    ),
  'referenceForBeneficiary?': type('string').describe(
    ' A reference that is sent to the recipient. This reference is also sent in all webhooks related to the transfer, so you can use it to track statuses for both the source and recipient of funds.\n\n Supported characters: **a-z**, **A-Z**, **0-9**.The maximum length depends on the `category`.\n\n - **internal**: 80 characters\n\n- **bank**: 35 characters when transferring to an IBAN, 15 characters for others.',
  ),
  'review?': TransferReviewSchema.describe(
    'Contains status updates related to additional reviews.',
  ),
  status: type
    .enumerated(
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
    )
    .describe(
      "The result of the transfer.\n\nFor example:\n\n- **received**: an outgoing transfer request is created.\n- **refused**: the transfer request is rejected by Adyen for one of the following reasons:\n  - Transfer limit exceeded.\n  - Transaction rule requirements violated.\n- **authorised**: the transfer request is authorized and the funds are reserved.\n- **booked**: the funds are deducted from your user's balance account.\n - **failed**: the transfer is rejected by the counterparty's bank.\n- **returned**: the transfer is returned by the counterparty's bank.",
    ),
  'type?': type
    .enumerated(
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
    )
    .describe(
      'The type of transfer or transaction. For example, **refund**, **payment**, **internalTransfer**, **bankTransfer**.',
    ),
  'ultimateParty?': UltimatePartyIdentificationSchema.describe(
    'The ultimate sender of the funds of the transfer (ultimate debtor).',
  ),
  '+': 'reject',
})

export type TransferSchema = typeof TransferSchema.infer

export const TransferRequestReviewSchema = type({
  'numberOfApprovalsRequired?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Specifies the number of [approvals](https://docs.adyen.com/api-explorer/transfers/latest/post/transfers/approve) required to process the transfer.',
  ),
  'scaOnApproval?': type('boolean').describe(
    'Specifies whether you will initiate Strong Customer Authentication (SCA) in thePOST [/transfers/approve](https://docs.adyen.com/api-explorer/transfers/latest/post/transfers/approve) request.\n\nOnly applies to transfers made with an Adyen [business account](https://docs.adyen.com/platforms/business-accounts).',
  ),
  '+': 'reject',
})

export type TransferRequestReviewSchema = typeof TransferRequestReviewSchema.infer

export const TransferInfoSchema = type({
  amount: AmountSchema.describe('The amount of the transfer.'),
  'balanceAccountId?': type('string').describe(
    'The unique identifier of the source [balance account](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/balanceAccounts#responses-200-id).\n\nIf you want to make a transfer using a **virtual** **bankAccount** assigned to the balance account, you must specify the [payment instrument ID](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/paymentInstruments#responses-200-id) of the **virtual** **bankAccount**. If you only specify a balance account ID, Adyen uses the default **physical** **bankAccount** payment instrument assigned to the balance account.',
  ),
  category: type(
    "'bank' | 'card' | 'internal' | 'issuedCard' | 'platformPayment' | 'topUp'",
  ).describe(
    'The category of the transfer.\n\nPossible values:\n\n - **bank**: A transfer involving a [transfer instrument](https://docs.adyen.com/api-explorer/legalentity/latest/post/transferInstruments#responses-200-id) or a bank account.\n\n- **card**: A transfer involving a third-party card.\n\n- **internal**: A transfer between [balance accounts](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/balanceAccounts#responses-200-id) within your platform.\n\n- **issuedCard**: A transfer initiated by an Adyen-issued card.\n\n- **platformPayment**: Funds movements related to payments that are acquired for your users.\n\n- **topUp**: An incoming transfer initiated by your user to top up their balance account.',
  ),
  counterparty: CounterpartyInfoV3Schema.describe(
    'The other party involved in the funds transfer. A bank account, a balance account, a card, or a transfer instrument is required.',
  ),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
    .describe(
      "Your description for the transfer. It is used by most banks as the transfer description. We recommend sending a maximum of 140 characters, otherwise the description may be truncated.\n\nSupported characters: **[a-z] [A-Z] [0-9] / - ?** **: ( ) . , ' + Space**\n\nSupported characters for **regular** and **fast** transfers to a US counterparty: **[a-z] [A-Z] [0-9] & $ % # @** **~ = + - _ ' \" ! ?**",
    ),
  'executionDate?': ExecutionDateSchema.describe(
    'The date when the transfer will be processed. This date must be within 30 days of the current date.\n\nUntil the `executionDate`:\n- The `status` of the transfer remains as **received**.\n- The `reason` of the transfer remains as **pending**.\n\n',
  ),
  'paymentInstrumentId?': type('string').describe(
    'The unique identifier of the source [payment instrument](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/paymentInstruments#responses-200-id).\n\nIf you want to make a transfer using a **virtual** **bankAccount**, you must specify the payment instrument ID of the **virtual** **bankAccount**. If you only specify a balance account ID, Adyen uses the default **physical** **bankAccount** payment instrument assigned to the balance account.',
  ),
  'priorities?': type("'crossBorder' | 'fast' | 'instant' | 'internal' | 'regular' | 'wire'")
    .array()
    .describe(
      " The list of priorities for the bank transfer. This sets the speed at which the transfer is sent and the fees that you have to pay. You can provide multiple priorities. Adyen will try to pay out using the priority you list first. If that's not possible, it moves on to the next option in the order of your provided priorities. \n\nPossible values:\n\n* **regular**: For normal, low-value transactions.\n\n* **fast**: A faster way to transfer funds, but the fees are higher. Recommended for high-priority, low-value transactions.\n\n* **wire**: The fastest way to transfer funds, but this has the highest fees. Recommended for high-priority, high-value transactions.\n\n* **instant**: For instant funds transfers within the United States and in [SEPA locations](https://www.ecb.europa.eu/paym/integration/retail/sepa/html/index.en.html).\n\n* **crossBorder**: For high-value transfers to a recipient in a different country.\n\n* **internal**: For transfers to an Adyen-issued business bank account (by bank account number/IBAN).\n\nRequired for transfers with `category` **bank**. For more details, see [fallback priorities](https://docs.adyen.com/payouts/payout-service/payout-to-users/#fallback-priorities).",
    ),
  'priority?': type(
    "'crossBorder' | 'fast' | 'instant' | 'internal' | 'regular' | 'wire'",
  ).describe(
    'The priority for the bank transfer. This sets the speed at which the transfer is sent and the fees that you have to pay. Required for transfers with `category` **bank**.\n\nPossible values:\n\n* **regular**: For normal, low-value transactions.\n\n* **fast**: A faster way to transfer funds, but the fees are higher. Recommended for high-priority, low-value transactions.\n\n* **wire**: The fastest way to transfer funds, but this has the highest fees. Recommended for high-priority, high-value transactions.\n\n* **instant**: For instant funds transfers within the United States and in [SEPA locations](https://www.ecb.europa.eu/paym/integration/retail/sepa/html/index.en.html).\n\n* **crossBorder**: For high-value transfers to a recipient in a different country.\n\n* **internal**: For transfers to an Adyen-issued business bank account (by bank account number/IBAN).',
  ),
  'reference?': type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe(
      "Your reference for the transfer, used internally within your platform. If you don't provide this in the request, Adyen generates a unique reference.",
    ),
  'referenceForBeneficiary?': type('string').describe(
    ' A reference that is sent to the recipient. This reference is also sent in all webhooks related to the transfer, so you can use it to track statuses for both parties involved in the funds movement.\n\n Supported characters: **a-z**, **A-Z**, **0-9**. The maximum length depends on the `category`.\n\n- **internal**: 80 characters\n\n- **bank**: 35 characters when transferring to an IBAN, 15 characters for others.',
  ),
  'review?': TransferRequestReviewSchema.describe(
    'Contains information required for triggering transfer reviews. ',
  ),
  'type?': type("'bankTransfer' | 'internalTransfer' | 'internalDirectDebit'").describe(
    'The type of transfer.\n\nPossible values:\n\n - **bankTransfer**: for push transfers to a transfer instrument or a bank account. The `category` must be **bank**.\n- **internalTransfer**: for push transfers between balance accounts. The `category` must be **internal**.\n- **internalDirectDebit**: for pull transfers (direct debits) between balance accounts. The `category` must be **internal**. \n\n',
  ),
  'ultimateParty?': UltimatePartyIdentificationSchema.describe(
    'The ultimate sender of the funds of the transfer (ultimate debtor).',
  ),
  '+': 'reject',
})

export type TransferInfoSchema = typeof TransferInfoSchema.infer

export const TransferServiceRestServiceErrorSchema = type({
  detail: type('string').describe(
    'A human-readable explanation specific to this occurrence of the problem.',
  ),
  errorCode: type('string').describe('A code that identifies the problem type.'),
  'instance?': type('string').describe(
    'A unique URI that identifies the specific occurrence of the problem.',
  ),
  'invalidFields?': type(InvalidFieldSchema)
    .array()
    .describe('Detailed explanation of each validation error, when applicable.'),
  'requestId?': type('string').describe(
    'A unique reference for the request, essentially the same as `pspReference`.',
  ),
  'response?': JSONObjectSchema.describe('JSON response payload.'),
  'routingDetails?': type(RoutingDetailsSchema)
    .array()
    .describe(
      'Detailed explanation of each attempt to route the transfer with the priorities from the request.',
    ),
  status: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The HTTP status code.',
  ),
  title: type('string').describe('A short, human-readable summary of the problem type.'),
  type: type('string').describe(
    'A URI that identifies the problem type, pointing to human-readable documentation on this problem type.',
  ),
  '+': 'reject',
})

export type TransferServiceRestServiceErrorSchema =
  typeof TransferServiceRestServiceErrorSchema.infer

export const CashOutInfoCounterpartySchema = type({
  'transferInstrumentId?': type('string').describe(
    'The unique identifier of the counterparty transfer instrument.\n\nIf you do not provide this field, the cashout funds remain in the instructing balance account after the cashout transfer is settled.',
  ),
})

export type CashOutInfoCounterpartySchema = typeof CashOutInfoCounterpartySchema.infer

export const CashOutTransferSchema = type({
  amount: AmountSchema.describe(
    'The amount of the cashout instruction transaction, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
  ),
  id: type('string').describe('The reference of the cashout transfer.'),
  type: type("'cashoutRepayment' | 'cashoutFee'").describe(
    "The type of the cashout transfer.\n\nPossible values: \n- **cashoutRepayment**: Corresponds to the transfer created to deduct the cashout amount after settlement.\n- **cashoutFee**: Corresponds to the transfer created to debit the cashout fee form the user's balance account.",
  ),
})

export type CashOutTransferSchema = typeof CashOutTransferSchema.infer

export const CashOutSchema = type({
  amount: AmountSchema.describe(
    'Contains the amount of the cashout, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
  ),
  'counterparty?': CashOutInfoCounterpartySchema.describe(
    'Contains information about the counterparty of the cashout transfer.',
  ),
  'description?': type('string').describe(
    "Allowed and returned only when you provide the `counterparty.transferInstrumentId` field.\n\nYour description of the cashout transfer. This description is used by most banks as the transfer description. We recommend sending a maximum of 140 characters, otherwise the description may be truncated.\n\nIf you do not provide a description, Adyen generates a description automatically. This generated description is not returned in the response.\n\nSupported characters: **[a-z] [A-Z] [0-9] / - ? : ( ) . , ' + Space**.",
  ),
  'fee?': FeeSchema.describe(
    'Contains the currency and value of the cashout fee, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
  ),
  id: type('string').describe('The unique identifier of the cashout reference.'),
  instructingBalanceAccountId: type('string').describe(
    'The unique identifier of the balance account that initiates the cashout request.',
  ),
  'referenceForBeneficiary?': type('string').describe(
    'Allowed and returned only when you provide the `counterparty.transferInstrumentId` field.\n\nThe reference that is sent to the recipient of a cashout transfer. This reference is also sent in all webhooks related to the cashout transfer, so you can use it to track the status of the transfer.\n\nIf you do not provide a reference for the beneficiary, Adyen generates one automatically. This generated reference for the beneficiary is not returned in the response.\n\nSupported characters: **a-z**, **A-Z**, **0-9**.',
  ),
  'transferInstrumentId?': type('string').describe(
    '**Use `counterparty.transferInstrumentId` instead.**\n\nThe unique identifier of the counterparty transfer instrument.',
  ),
  transfers: type(CashOutTransferSchema)
    .array()
    .describe('The list of transfers related to cashout.'),
})

export type CashOutSchema = typeof CashOutSchema.infer

export const CashOutInfoSchema = type({
  amount: AmountSchema.describe(
    'Contains the amount of the cashout, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
  ),
  'counterparty?': CashOutInfoCounterpartySchema.describe(
    'Contains information about the counterparty of the cashout transfer.',
  ),
  'description?': type('string').describe(
    "Allowed and returned only when you provide the `counterparty.transferInstrumentId` field.\n\nYour description of the cashout transfer. This description is used by most banks as the transfer description. We recommend sending a maximum of 140 characters, otherwise the description may be truncated.\n\nIf you do not provide a description, Adyen generates a description automatically. This generated description is not returned in the response.\n\nSupported characters: **[a-z] [A-Z] [0-9] / - ? : ( ) . , ' + Space**.",
  ),
  'fee?': FeeSchema.describe(
    'Contains the currency and value of the cashout fee, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
  ),
  'id?': type('string').describe('The ID of the resource.'),
  instructingBalanceAccountId: type('string').describe(
    'The unique identifier of the balance account that initiates the cashout request.',
  ),
  'referenceForBeneficiary?': type('string').describe(
    'Allowed and returned only when you provide the `counterparty.transferInstrumentId` field.\n\nThe reference that is sent to the recipient of a cashout transfer. This reference is also sent in all webhooks related to the cashout transfer, so you can use it to track the status of the transfer.\n\nIf you do not provide a reference for the beneficiary, Adyen generates one automatically. This generated reference for the beneficiary is not returned in the response.\n\nSupported characters: **a-z**, **A-Z**, **0-9**.',
  ),
  'transferInstrumentId?': type('string').describe(
    '**Use `counterparty.transferInstrumentId` instead.**\n\nThe unique identifier of the counterparty transfer instrument.',
  ),
})

export type CashOutInfoSchema = typeof CashOutInfoSchema.infer

export const DefaultErrorResponseEntitySchema = type({
  'detail?': type('string').describe(
    'A human-readable explanation specific to this occurrence of the problem.',
  ),
  'errorCode?': type('string').describe('Unique business error code.'),
  'instance?': type('string').describe(
    'A URI that identifies the specific occurrence of the problem if applicable.',
  ),
  'invalidFields?': type(InvalidFieldSchema)
    .array()
    .describe('Array of fields with validation errors when applicable.'),
  'requestId?': type('string').describe('The unique reference for the request.'),
  'status?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The HTTP status code.',
  ),
  'title?': type('string').describe('A short, human-readable summary of the problem type.'),
  'type?': type('string').describe(
    'A URI that identifies the validation error type. It points to human-readable documentation for the problem type.',
  ),
}).describe('Standardized error response following RFC-7807 format')

export type DefaultErrorResponseEntitySchema = typeof DefaultErrorResponseEntitySchema.infer
