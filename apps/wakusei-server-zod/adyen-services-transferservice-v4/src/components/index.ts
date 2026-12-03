import * as z from 'zod'

export const AULocalAccountIdentificationSchema = z.strictObject({
  accountNumber: z
    .string()
    .min(5)
    .max(9)
    .meta({ description: 'The bank account number, without separators or whitespace.' }),
  bsbCode: z
    .string()
    .length(6)
    .meta({
      description:
        'The 6-digit [Bank State Branch (BSB) code](https://en.wikipedia.org/wiki/Bank_state_branch), without separators or whitespace.',
    }),
  type: z.literal('auLocal').default('auLocal').meta({ description: '**auLocal**' }),
})

export type AULocalAccountIdentificationSchema = z.infer<typeof AULocalAccountIdentificationSchema>

export const AdditionalBankIdentificationSchema = z.strictObject({
  code: z
    .string()
    .meta({ description: 'The value of the additional bank identification.' })
    .exactOptional(),
  type: z
    .enum(['auBsbCode', 'caRoutingNumber', 'gbSortCode', 'usRoutingNumber'])
    .meta({
      description:
        'The type of additional bank identification, depending on the country.\n\nPossible values:\n\n * **auBsbCode**: The 6-digit [Australian Bank State Branch (BSB) code](https://en.wikipedia.org/wiki/Bank_state_branch), without separators or spaces.\n * **caRoutingNumber**: The 9-digit [Canadian routing number](https://en.wikipedia.org/wiki/Routing_number_(Canada)), in EFT format, without separators or spaces.\n * **gbSortCode**: The 6-digit [UK sort code](https://en.wikipedia.org/wiki/Sort_code), without separators or spaces\n * **usRoutingNumber**: The 9-digit [routing number](https://en.wikipedia.org/wiki/ABA_routing_transit_number), without separators or spaces.',
    })
    .exactOptional(),
})

export type AdditionalBankIdentificationSchema = z.infer<typeof AdditionalBankIdentificationSchema>

export const AddressSchema = z.strictObject({
  city: z
    .string()
    .min(3)
    .meta({
      description:
        'The name of the city.\n\nSupported characters: **[a-z] [A-Z] [0-9] . - — / # , ’ ° ( ) : ; [ ] & \\ |** and Space.\n\n> Required when the `category` is **card**.\n',
    })
    .exactOptional(),
  country: z
    .string()
    .meta({
      description:
        'The two-character ISO 3166-1 alpha-2 country code. For example, **US**, **NL**, or **GB**.',
    }),
  line1: z
    .string()
    .meta({
      description:
        'The first line of the street address.\n\nSupported characters: **[a-z] [A-Z] [0-9] . - — / # , ’ ° ( ) : ; [ ] & \\ |** and Space.\n\n> Required when the `category` is **card**.\n',
    })
    .exactOptional(),
  line2: z
    .string()
    .meta({
      description:
        'The second line of the street address.\n\nSupported characters: **[a-z] [A-Z] [0-9] . - — / # , ’ ° ( ) : ; [ ] & \\ |** and Space.\n\n> Required when the `category` is **card**.\n',
    })
    .exactOptional(),
  postalCode: z
    .string()
    .min(3)
    .meta({
      description:
        'The postal code.\nMaximum length:\n* 5 digits for an address in the US.\n* 10 characters for an address in all other countries.\n\nSupported characters: **[a-z] [A-Z] [0-9]** and Space.\n\n> Required for addresses in the US.\n',
    })
    .exactOptional(),
  stateOrProvince: z
    .string()
    .meta({
      description:
        '   The two-letter ISO 3166-2 state or province code. For example, **CA** in the US or **ON** in Canada.\n\n   > Required for the US and Canada.\n',
    })
    .exactOptional(),
})

export type AddressSchema = z.infer<typeof AddressSchema>

export const LegSchema = z.strictObject({
  arrivalAirportCode: z
    .string()
    .meta({
      description:
        'The IATA 3-letter airport code of the destination airport. This field is required if the airline data includes leg details.',
    })
    .exactOptional(),
  basicFareCode: z
    .string()
    .meta({ description: 'The basic fare code for this leg.' })
    .exactOptional(),
  carrierCode: z
    .string()
    .meta({ description: 'IATA code of the carrier operating the flight.' })
    .exactOptional(),
  departureAirportCode: z
    .string()
    .meta({
      description:
        'The IATA three-letter airport code of the departure airport. This field is required if the airline data includes leg details',
    })
    .exactOptional(),
  departureDate: z.string().meta({ description: 'The flight departure date.' }).exactOptional(),
  flightNumber: z.string().meta({ description: 'The flight identifier.' }).exactOptional(),
})

export type LegSchema = z.infer<typeof LegSchema>

export const AirlineSchema = z.strictObject({
  legs: z
    .array(LegSchema)
    .meta({ description: 'Details about the flight legs for this ticket.' })
    .exactOptional(),
  ticketNumber: z.string().meta({ description: "The ticket's unique identifier" }).exactOptional(),
})

export type AirlineSchema = z.infer<typeof AirlineSchema>

export const AmountSchema = z.object({
  currency: z
    .string()
    .meta({
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes) of the amount.',
    }),
  value: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The numeric value of the amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes#minor-units).',
    }),
})

export type AmountSchema = z.infer<typeof AmountSchema>

export const AmountAdjustmentSchema = z.strictObject({
  amount: AmountSchema.meta({ description: 'The adjustment amount.' }).exactOptional(),
  amountAdjustmentType: z
    .enum(['atmMarkup', 'authHoldReserve', 'exchange', 'forexMarkup'])
    .meta({
      description:
        'The type of markup that is applied to an authorised payment.\n\nPossible values: **exchange**, **forexMarkup**, **authHoldReserve**, **atmMarkup**.',
    })
    .exactOptional(),
  basepoints: z
    .int32()
    .meta({ description: 'The basepoints associated with the applied markup.' })
    .exactOptional(),
})

export type AmountAdjustmentSchema = z.infer<typeof AmountAdjustmentSchema>

export const ApproveTransfersRequestSchema = z.strictObject({
  transferIds: z
    .array(z.string())
    .meta({
      description: 'Contains the unique identifiers of the transfers that you want to approve.',
    })
    .exactOptional(),
})

export type ApproveTransfersRequestSchema = z.infer<typeof ApproveTransfersRequestSchema>

export const BRLocalAccountIdentificationSchema = z.strictObject({
  accountNumber: z
    .string()
    .min(1)
    .max(10)
    .meta({ description: 'The bank account number, without separators or whitespace.' }),
  bankCode: z
    .string()
    .length(3)
    .meta({ description: 'The 3-digit bank code, with leading zeros.' }),
  branchNumber: z
    .string()
    .min(1)
    .max(4)
    .meta({ description: 'The bank account branch number, without separators or whitespace.' }),
  ispb: z
    .string()
    .length(8)
    .meta({ description: 'The 8-digit ISPB, with leading zeros.' })
    .exactOptional(),
  type: z.literal('brLocal').default('brLocal').meta({ description: '**brLocal**' }),
})

export type BRLocalAccountIdentificationSchema = z.infer<typeof BRLocalAccountIdentificationSchema>

export const BalanceMutationSchema = z.strictObject({
  balance: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        "The amount in the payment's currency that is debited or credited on the balance accounting register.",
    })
    .exactOptional(),
  currency: z
    .string()
    .meta({
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
    })
    .exactOptional(),
  received: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        "The amount in the payment's currency that is debited or credited on the received accounting register.",
    })
    .exactOptional(),
  reserved: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        "The amount in the payment's currency that is debited or credited on the reserved accounting register.",
    })
    .exactOptional(),
})

export type BalanceMutationSchema = z.infer<typeof BalanceMutationSchema>

export const PartyIdentificationSchema = z.strictObject({
  address: AddressSchema.meta({
    description: 'The address of the bank account or card owner.',
  }).exactOptional(),
  dateOfBirth: z.iso
    .date()
    .meta({
      description:
        'The date of birth of the individual in [ISO-8601](https://www.w3.org/TR/NOTE-datetime) format. For example, **YYYY-MM-DD**.\n\nAllowed only when `type` is **individual**.',
    })
    .exactOptional(),
  email: z
    .string()
    .max(254)
    .meta({
      description:
        'The email address of the organization or individual. Maximum length: 254 characters.',
    })
    .exactOptional(),
  firstName: z
    .string()
    .meta({
      description:
        'The first name of the individual.\n\nSupported characters: [a-z] [A-Z] - . / — and space.\n\nThis parameter is:\n- Allowed only when `type` is **individual**.\n- Required when `category` is **card**.',
    })
    .exactOptional(),
  fullName: z
    .string()
    .meta({
      description:
        'The full name of the entity that owns the bank account or card.\n\nSupported characters: [a-z] [A-Z] [0-9] , . ; : - — / \\ + & ! ? @ ( ) " \' and space.\n\nRequired when `category` is **bank**.',
    })
    .exactOptional(),
  lastName: z
    .string()
    .meta({
      description:
        'The last name of the individual.\n\nSupported characters: [a-z] [A-Z] - . / — and space.\n\nThis parameter is:\n- Allowed only when `type` is **individual**.\n- Required when `category` is **card**.',
    })
    .exactOptional(),
  reference: z
    .string()
    .max(150)
    .meta({
      description:
        "A unique reference to identify the party or counterparty involved in the transfer. For example, your client's unique wallet or payee ID.\n\nRequired when you include `cardIdentification.storedPaymentMethodId`.",
    })
    .exactOptional(),
  type: z
    .enum(['individual', 'organization', 'unknown'])
    .default('unknown')
    .meta({
      description:
        'The type of entity that owns the bank account or card.\n\nPossible values: **individual**, **organization**, or **unknown**.\n\nRequired when `category` is **card**. In this case, the value must be **individual**.',
    })
    .exactOptional(),
  url: z
    .string()
    .max(255)
    .meta({
      description: 'The URL of the organization or individual. Maximum length: 255 characters.',
    })
    .exactOptional(),
})

export type PartyIdentificationSchema = z.infer<typeof PartyIdentificationSchema>

export const CALocalAccountIdentificationSchema = z.strictObject({
  accountNumber: z
    .string()
    .min(5)
    .max(12)
    .meta({
      description: 'The 5- to 12-digit bank account number, without separators or whitespace.',
    }),
  accountType: z
    .enum(['checking', 'savings'])
    .default('checking')
    .meta({
      description:
        'The bank account type.\n\nPossible values: **checking** or **savings**. Defaults to **checking**.',
    })
    .exactOptional(),
  institutionNumber: z
    .string()
    .length(3)
    .meta({ description: 'The 3-digit institution number, without separators or whitespace.' }),
  transitNumber: z
    .string()
    .length(5)
    .meta({ description: 'The 5-digit transit number, without separators or whitespace.' }),
  type: z.literal('caLocal').default('caLocal').meta({ description: '**caLocal**' }),
})

export type CALocalAccountIdentificationSchema = z.infer<typeof CALocalAccountIdentificationSchema>

export const CZLocalAccountIdentificationSchema = z.strictObject({
  accountNumber: z
    .string()
    .min(2)
    .max(17)
    .meta({
      description:
        'The 2- to 16-digit bank account number (Číslo účtu) in the following format:\n\n- The optional prefix (předčíslí).\n\n- The required second part (základní část) which must be at least two non-zero digits.\n\nExamples:\n\n- **19-123457** (with prefix)\n\n- **123457** (without prefix)\n\n- **000019-0000123457** (with prefix, normalized)\n\n- **000000-0000123457** (without prefix, normalized)',
    }),
  bankCode: z
    .string()
    .length(4)
    .meta({ description: 'The 4-digit bank code (Kód banky), without separators or whitespace.' }),
  type: z.literal('czLocal').default('czLocal').meta({ description: '**czLocal**' }),
})

export type CZLocalAccountIdentificationSchema = z.infer<typeof CZLocalAccountIdentificationSchema>

export const DKLocalAccountIdentificationSchema = z.strictObject({
  accountNumber: z
    .string()
    .min(4)
    .max(10)
    .meta({
      description:
        'The 4-10 digits bank account number (Kontonummer) (without separators or whitespace).',
    }),
  bankCode: z
    .string()
    .length(4)
    .meta({
      description:
        'The 4-digit bank code (Registreringsnummer) (without separators or whitespace).',
    }),
  type: z.literal('dkLocal').default('dkLocal').meta({ description: '**dkLocal**' }),
})

export type DKLocalAccountIdentificationSchema = z.infer<typeof DKLocalAccountIdentificationSchema>

export const HKLocalAccountIdentificationSchema = z.strictObject({
  accountNumber: z
    .string()
    .min(9)
    .max(17)
    .meta({
      description:
        'The 9- to 17-digit bank account number, without separators or whitespace. Starts with the 3-digit branch code.',
    }),
  clearingCode: z
    .string()
    .length(3)
    .meta({ description: 'The 3-digit clearing code, without separators or whitespace.' }),
  type: z.literal('hkLocal').default('hkLocal').meta({ description: '**hkLocal**' }),
})

export type HKLocalAccountIdentificationSchema = z.infer<typeof HKLocalAccountIdentificationSchema>

export const HULocalAccountIdentificationSchema = z.strictObject({
  accountNumber: z
    .string()
    .length(24)
    .meta({ description: 'The 24-digit bank account number, without separators or whitespace.' }),
  type: z.literal('huLocal').default('huLocal').meta({ description: '**huLocal**' }),
})

export type HULocalAccountIdentificationSchema = z.infer<typeof HULocalAccountIdentificationSchema>

export const IbanAccountIdentificationSchema = z.strictObject({
  bic: z
    .string()
    .meta({ description: "The bank's 8- or 11-character BIC or SWIFT code." })
    .exactOptional(),
  iban: z
    .string()
    .meta({
      description:
        'The international bank account number as defined in the [ISO-13616](https://www.iso.org/standard/81090.html) standard.',
    }),
  type: z.literal('iban').default('iban').meta({ description: '**iban**' }),
})

export type IbanAccountIdentificationSchema = z.infer<typeof IbanAccountIdentificationSchema>

export const NOLocalAccountIdentificationSchema = z.strictObject({
  accountNumber: z
    .string()
    .length(11)
    .meta({ description: 'The 11-digit bank account number, without separators or whitespace.' }),
  type: z.literal('noLocal').default('noLocal').meta({ description: '**noLocal**' }),
})

export type NOLocalAccountIdentificationSchema = z.infer<typeof NOLocalAccountIdentificationSchema>

export const NZLocalAccountIdentificationSchema = z.strictObject({
  accountNumber: z
    .string()
    .min(15)
    .max(16)
    .meta({
      description:
        'The 15-16 digit bank account number. The first 2 digits are the bank number, the next 4 digits are the branch number, the next 7 digits are the account number, and the final 2-3 digits are the suffix.',
    }),
  type: z.literal('nzLocal').default('nzLocal').meta({ description: '**nzLocal**' }),
})

export type NZLocalAccountIdentificationSchema = z.infer<typeof NZLocalAccountIdentificationSchema>

export const NumberAndBicAccountIdentificationSchema = z.strictObject({
  accountNumber: z
    .string()
    .max(34)
    .meta({
      description:
        'The bank account number, without separators or whitespace. The length and format depends on the bank or country.',
    }),
  additionalBankIdentification: AdditionalBankIdentificationSchema.meta({
    description:
      'Additional identification codes of the bank. Some banks may require these identifiers for cross-border transfers.',
  }).exactOptional(),
  bic: z
    .string()
    .min(8)
    .max(11)
    .meta({ description: "The bank's 8- or 11-character BIC or SWIFT code." }),
  type: z.literal('numberAndBic').default('numberAndBic').meta({ description: '**numberAndBic**' }),
})

export type NumberAndBicAccountIdentificationSchema = z.infer<
  typeof NumberAndBicAccountIdentificationSchema
>

export const PLLocalAccountIdentificationSchema = z.strictObject({
  accountNumber: z
    .string()
    .length(26)
    .meta({
      description:
        'The 26-digit bank account number ([Numer rachunku](https://pl.wikipedia.org/wiki/Numer_Rachunku_Bankowego)), without separators or whitespace.',
    }),
  type: z.literal('plLocal').default('plLocal').meta({ description: '**plLocal**' }),
})

export type PLLocalAccountIdentificationSchema = z.infer<typeof PLLocalAccountIdentificationSchema>

export const SELocalAccountIdentificationSchema = z.strictObject({
  accountNumber: z
    .string()
    .min(7)
    .max(10)
    .meta({
      description:
        'The 7- to 10-digit bank account number ([Bankkontonummer](https://sv.wikipedia.org/wiki/Bankkonto)), without the clearing number, separators, or whitespace.',
    }),
  clearingNumber: z
    .string()
    .min(4)
    .max(5)
    .meta({
      description:
        'The 4- to 5-digit clearing number ([Clearingnummer](https://sv.wikipedia.org/wiki/Clearingnummer)), without separators or whitespace.',
    }),
  type: z.literal('seLocal').default('seLocal').meta({ description: '**seLocal**' }),
})

export type SELocalAccountIdentificationSchema = z.infer<typeof SELocalAccountIdentificationSchema>

export const SGLocalAccountIdentificationSchema = z.strictObject({
  accountNumber: z
    .string()
    .min(4)
    .max(19)
    .meta({
      description: 'The 4- to 19-digit bank account number, without separators or whitespace.',
    }),
  bic: z
    .string()
    .min(8)
    .max(11)
    .meta({ description: "The bank's 8- or 11-character BIC or SWIFT code." }),
  type: z
    .literal('sgLocal')
    .default('sgLocal')
    .meta({ description: '**sgLocal**' })
    .exactOptional(),
})

export type SGLocalAccountIdentificationSchema = z.infer<typeof SGLocalAccountIdentificationSchema>

export const UKLocalAccountIdentificationSchema = z.strictObject({
  accountNumber: z
    .string()
    .length(8)
    .meta({ description: 'The 8-digit bank account number, without separators or whitespace.' }),
  sortCode: z
    .string()
    .length(6)
    .meta({
      description:
        'The 6-digit [sort code](https://en.wikipedia.org/wiki/Sort_code), without separators or whitespace.',
    }),
  type: z.literal('ukLocal').default('ukLocal').meta({ description: '**ukLocal**' }),
})

export type UKLocalAccountIdentificationSchema = z.infer<typeof UKLocalAccountIdentificationSchema>

export const USLocalAccountIdentificationSchema = z.strictObject({
  accountNumber: z
    .string()
    .min(2)
    .max(18)
    .meta({ description: 'The bank account number, without separators or whitespace.' }),
  accountType: z
    .enum(['checking', 'savings'])
    .default('checking')
    .meta({
      description:
        'The bank account type.\n\nPossible values: **checking** or **savings**. Defaults to **checking**.',
    })
    .exactOptional(),
  routingNumber: z
    .string()
    .length(9)
    .meta({
      description:
        'The 9-digit [routing number](https://en.wikipedia.org/wiki/ABA_routing_transit_number), without separators or whitespace.',
    }),
  type: z.literal('usLocal').default('usLocal').meta({ description: '**usLocal**' }),
})

export type USLocalAccountIdentificationSchema = z.infer<typeof USLocalAccountIdentificationSchema>

export const BankAccountV3Schema = z.strictObject({
  accountHolder: PartyIdentificationSchema.meta({
    description: 'Information about the owner of the bank account.',
  }),
  accountIdentification: z
    .xor([
      z.intersection(AULocalAccountIdentificationSchema, z.object({ type: z.literal('auLocal') })),
      z.intersection(BRLocalAccountIdentificationSchema, z.object({ type: z.literal('brLocal') })),
      z.intersection(CALocalAccountIdentificationSchema, z.object({ type: z.literal('caLocal') })),
      z.intersection(CZLocalAccountIdentificationSchema, z.object({ type: z.literal('czLocal') })),
      z.intersection(DKLocalAccountIdentificationSchema, z.object({ type: z.literal('dkLocal') })),
      z.intersection(HKLocalAccountIdentificationSchema, z.object({ type: z.literal('hkLocal') })),
      z.intersection(HULocalAccountIdentificationSchema, z.object({ type: z.literal('huLocal') })),
      z.intersection(IbanAccountIdentificationSchema, z.object({ type: z.literal('iban') })),
      z.intersection(NOLocalAccountIdentificationSchema, z.object({ type: z.literal('noLocal') })),
      z.intersection(NZLocalAccountIdentificationSchema, z.object({ type: z.literal('nzLocal') })),
      z.intersection(
        NumberAndBicAccountIdentificationSchema,
        z.object({ type: z.literal('numberAndBic') }),
      ),
      z.intersection(PLLocalAccountIdentificationSchema, z.object({ type: z.literal('plLocal') })),
      z.intersection(SELocalAccountIdentificationSchema, z.object({ type: z.literal('seLocal') })),
      z.intersection(SGLocalAccountIdentificationSchema, z.object({ type: z.literal('sgLocal') })),
      z.intersection(UKLocalAccountIdentificationSchema, z.object({ type: z.literal('ukLocal') })),
      z.intersection(USLocalAccountIdentificationSchema, z.object({ type: z.literal('usLocal') })),
    ])
    .meta({
      description:
        'Contains the bank account details. The fields required in this object depend on the country of the bank account and the currency of the transfer.',
    }),
  storedPaymentMethodId: z
    .string()
    .meta({
      description:
        'The unique token that identifies the stored bank account details of the counterparty for a payout.',
    })
    .exactOptional(),
})

export type BankAccountV3Schema = z.infer<typeof BankAccountV3Schema>

export const BankCategoryDataSchema = z.strictObject({
  priority: z
    .enum(['crossBorder', 'fast', 'instant', 'internal', 'regular', 'wire'])
    .meta({
      description:
        'The priority for the bank transfer. This sets the speed at which the transfer is sent and the fees that you have to pay. Required for transfers with `category` **bank**.\n\nPossible values:\n\n* **regular**: For normal, low-value transactions.\n\n* **fast**: A faster way to transfer funds, but the fees are higher. Recommended for high-priority, low-value transactions.\n\n* **wire**: The fastest way to transfer funds, but this has the highest fees. Recommended for high-priority, high-value transactions.\n\n* **instant**: For instant funds transfers within the United States and in [SEPA locations](https://www.ecb.europa.eu/paym/integration/retail/sepa/html/index.en.html).\n\n* **crossBorder**: For high-value transfers to a recipient in a different country.\n\n* **internal**: For transfers to an Adyen-issued business bank account (by bank account number/IBAN).',
    })
    .exactOptional(),
  type: z.literal('bank').default('bank').meta({ description: '**bank**' }).exactOptional(),
})

export type BankCategoryDataSchema = z.infer<typeof BankCategoryDataSchema>

export const CancelTransfersRequestSchema = z.strictObject({
  transferIds: z
    .array(z.string())
    .meta({
      description: 'Contains the unique identifiers of the transfers that you want to cancel.',
    })
    .exactOptional(),
})

export type CancelTransfersRequestSchema = z.infer<typeof CancelTransfersRequestSchema>

export const CapitalBalanceSchema = z.strictObject({
  currency: z
    .string()
    .meta({
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
    }),
  fee: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Fee amount.' }),
  principal: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Principal amount.' }),
  total: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Total amount. A sum of principal amount and fee amount.' }),
})

export type CapitalBalanceSchema = z.infer<typeof CapitalBalanceSchema>

export const GrantCounterpartySchema = z.strictObject({
  accountHolderId: z
    .string()
    .meta({ description: 'The identifier of the receiving account holder.' })
    .exactOptional(),
  balanceAccountId: z
    .string()
    .meta({
      description:
        'The identifier of the balance account that belongs to the receiving account holder.',
    })
    .exactOptional(),
  transferInstrumentId: z
    .string()
    .meta({
      description:
        'The identifier of the transfer instrument that belongs to the legal entity of the account holder.',
    })
    .exactOptional(),
})

export type GrantCounterpartySchema = z.infer<typeof GrantCounterpartySchema>

export const FeeSchema = z.object({
  amount: AmountSchema.meta({ description: 'Contains the fee amount.' }),
})

export type FeeSchema = z.infer<typeof FeeSchema>

export const RepaymentTermSchema = z.strictObject({
  estimatedDays: z
    .int32()
    .meta({ description: 'The estimated term for repaying the grant, in days.' }),
  maximumDays: z
    .int32()
    .meta({
      description:
        'The maximum term for repaying the grant, in days. Only applies when `contractType` is **loan**.',
    })
    .exactOptional(),
})

export type RepaymentTermSchema = z.infer<typeof RepaymentTermSchema>

export const ThresholdRepaymentSchema = z.strictObject({
  amount: AmountSchema.meta({ description: 'The amount to be repaid on a 30-day basis.' }),
})

export type ThresholdRepaymentSchema = z.infer<typeof ThresholdRepaymentSchema>

export const RepaymentSchema = z.strictObject({
  basisPoints: z
    .int32()
    .meta({
      description:
        'The repayment that is deducted daily from incoming net volume, in [basis points](https://www.investopedia.com/terms/b/basispoint.asp).',
    }),
  term: RepaymentTermSchema.meta({
    description: 'An object containing the details of the configuration for repayment term.',
  }).exactOptional(),
  threshold: ThresholdRepaymentSchema.meta({
    description: 'An object containing the details of the 30-day repayment threshold.',
  }).exactOptional(),
})

export type RepaymentSchema = z.infer<typeof RepaymentSchema>

export const CapitalGrantSchema = z.strictObject({
  amount: AmountSchema.meta({
    description:
      'An object containing the amount of the grant, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
  }).exactOptional(),
  balances: CapitalBalanceSchema.meta({
    description: 'An object containing the details of the existing grant.',
  }),
  counterparty: GrantCounterpartySchema.meta({
    description: 'An object containing the details of the receiving party of the grant.',
  }).exactOptional(),
  fee: FeeSchema.meta({
    description:
      'An object containing the fee currency and value, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
  }).exactOptional(),
  grantAccountId: z
    .string()
    .meta({ description: 'The identifier of the grant account used for the grant.' }),
  grantOfferId: z
    .string()
    .meta({
      description:
        'The identifier of the grant offer that has been selected and from which the grant details will be used.',
    }),
  id: z.string().meta({ description: 'The identifier of the grant reference.' }),
  repayment: RepaymentSchema.meta({
    description: 'An object containing the details of the 30-day repayment threshold.',
  }).exactOptional(),
  status: z
    .enum(['Pending', 'Active', 'Repaid', 'Failed', 'WrittenOff', 'Revoked'])
    .meta({
      description:
        'The current status of the grant. Possible values: **Pending**, **Active**, **Repaid**, **WrittenOff**, **Failed**, **Revoked**.',
    }),
})

export type CapitalGrantSchema = z.infer<typeof CapitalGrantSchema>

export const GrantInfoCounterpartySchema = z.strictObject({
  balanceAccountId: z
    .string()
    .meta({
      description:
        'The identifier of the balance account that belongs to the receiving account holder.',
    })
    .exactOptional(),
  transferInstrumentId: z
    .string()
    .meta({
      description:
        'The identifier of the transfer instrument that belongs to the legal entity of the account holder.',
    })
    .exactOptional(),
})

export type GrantInfoCounterpartySchema = z.infer<typeof GrantInfoCounterpartySchema>

export const CapitalGrantInfoSchema = z.strictObject({
  counterparty: GrantInfoCounterpartySchema.meta({
    description: 'An object containing the details of the receiving party of the grant.',
  }).exactOptional(),
  grantAccountId: z
    .string()
    .meta({ description: 'The identifier of the grant account used for the grant.' }),
  grantOfferId: z
    .string()
    .meta({
      description:
        'The identifier of the grant offer that has been selected and from which the grant details will be used.',
    }),
})

export type CapitalGrantInfoSchema = z.infer<typeof CapitalGrantInfoSchema>

export const CapitalGrantsSchema = z.strictObject({
  grants: z.array(CapitalGrantSchema).meta({ description: 'The unique identifier of the grant.' }),
})

export type CapitalGrantsSchema = z.infer<typeof CapitalGrantsSchema>

export const CardIdentificationSchema = z.strictObject({
  expiryMonth: z
    .string()
    .length(2)
    .meta({
      description:
        'The expiry month of the card.\n\nFormat: two digits. Add a leading zero for single-digit months. For example:\n* 03 = March\n* 11 = November',
    })
    .exactOptional(),
  expiryYear: z
    .string()
    .length(4)
    .meta({ description: 'The expiry year of the card.\n\nFormat: four digits. For example: 2020' })
    .exactOptional(),
  issueNumber: z
    .string()
    .min(1)
    .max(2)
    .meta({ description: 'The issue number of the card. Applies only to some UK debit cards.' })
    .exactOptional(),
  number: z
    .string()
    .min(4)
    .max(19)
    .meta({
      description:
        'The card number without any separators.\n\nFor security, the response only includes the last four digits of the card number.',
    })
    .exactOptional(),
  startMonth: z
    .string()
    .length(2)
    .meta({
      description:
        'The month when the card was issued. Applies only to some UK debit cards.\n\nFormat: two digits. Add a leading zero for single-digit months. For example:\n* 03 = March\n* 11 = November',
    })
    .exactOptional(),
  startYear: z
    .string()
    .length(4)
    .meta({
      description:
        'The year when the card was issued. Applies only to some UK debit cards.\n\nFormat: four digits. For example: 2020',
    })
    .exactOptional(),
  storedPaymentMethodId: z
    .string()
    .meta({
      description:
        'The unique [token](/payouts/payout-service/pay-out-to-cards/manage-card-information#save-card-details) created to identify the counterparty.\n\n',
    })
    .exactOptional(),
})

export type CardIdentificationSchema = z.infer<typeof CardIdentificationSchema>

export const CardSchema = z.strictObject({
  cardHolder: PartyIdentificationSchema.meta({
    description: 'Contains information about the cardholder.',
  }),
  cardIdentification: CardIdentificationSchema.meta({
    description: 'Contains the identification details of the card.',
  }),
})

export type CardSchema = z.infer<typeof CardSchema>

export const ConfirmationTrackingDataSchema = z.strictObject({
  status: z
    .enum(['credited', 'accepted'])
    .meta({
      description:
        "The status of the transfer.\n\nPossible values:\n\n - **credited**: the funds are credited to your user's transfer instrument or bank account.- **accepted**: the request is accepted by the integration.",
    }),
  type: z
    .literal('confirmation')
    .default('confirmation')
    .meta({
      description:
        "The type of the tracking event.\n\nPossible values:\n\n - **confirmation**: the transfer passed Adyen's internal review.",
    }),
})

export type ConfirmationTrackingDataSchema = z.infer<typeof ConfirmationTrackingDataSchema>

export const CounterpartyInfoV3Schema = z.strictObject({
  balanceAccountId: z
    .string()
    .meta({
      description:
        'The unique identifier of the counterparty [balance account](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/balanceAccounts#responses-200-id).',
    })
    .exactOptional(),
  bankAccount: BankAccountV3Schema.meta({
    description: 'Contains information about the counterparty bank account.',
  }).exactOptional(),
  card: CardSchema.meta({
    description: 'Contains information about the counterparty card.',
  }).exactOptional(),
  transferInstrumentId: z
    .string()
    .meta({
      description:
        'The unique identifier of the counterparty [transfer instrument](https://docs.adyen.com/api-explorer/legalentity/latest/post/transferInstruments#responses-200-id).',
    })
    .exactOptional(),
})

export type CounterpartyInfoV3Schema = z.infer<typeof CounterpartyInfoV3Schema>

export const NameLocationSchema = z.strictObject({
  city: z.string().meta({ description: 'The city where the merchant is located.' }).exactOptional(),
  country: z
    .string()
    .meta({
      description:
        'The country where the merchant is located in [three-letter country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) format.',
    })
    .exactOptional(),
  countryOfOrigin: z
    .string()
    .meta({
      description:
        'The home country in [three-digit country code](https://en.wikipedia.org/wiki/ISO_3166-1_numeric) format, used for government-controlled merchants such as embassies.',
    })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: "The name of the merchant's shop or service." })
    .exactOptional(),
  rawData: z.string().meta({ description: 'The raw data.' }).exactOptional(),
  state: z
    .string()
    .meta({ description: 'The state where the merchant is located.' })
    .exactOptional(),
})

export type NameLocationSchema = z.infer<typeof NameLocationSchema>

export const MerchantDataSchema = z.strictObject({
  acquirerId: z
    .string()
    .meta({ description: "The unique identifier of the merchant's acquirer." })
    .exactOptional(),
  mcc: z.string().meta({ description: 'The merchant category code.' }).exactOptional(),
  merchantId: z
    .string()
    .meta({ description: 'The unique identifier of the merchant.' })
    .exactOptional(),
  nameLocation: NameLocationSchema.meta({
    description: 'Contains the name and location of the merchant.',
  }).exactOptional(),
  postalCode: z.string().meta({ description: 'The postal code of the merchant.' }).exactOptional(),
})

export type MerchantDataSchema = z.infer<typeof MerchantDataSchema>

export const CounterpartyV3Schema = z.strictObject({
  balanceAccountId: z
    .string()
    .meta({
      description:
        'The unique identifier of the counterparty [balance account](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/balanceAccounts#responses-200-id).',
    })
    .exactOptional(),
  bankAccount: BankAccountV3Schema.meta({
    description: 'Contains information about the counterparty bank account.',
  }).exactOptional(),
  card: CardSchema.meta({
    description: 'Contains information about the counterparty card.',
  }).exactOptional(),
  merchant: MerchantDataSchema.meta({
    description: 'Contains information about the merchant.',
  }).exactOptional(),
  transferInstrumentId: z
    .string()
    .meta({
      description:
        'The unique identifier of the counterparty [transfer instrument](https://docs.adyen.com/api-explorer/legalentity/latest/post/transferInstruments#responses-200-id).',
    })
    .exactOptional(),
})

export type CounterpartyV3Schema = z.infer<typeof CounterpartyV3Schema>

export const DirectDebitInformationSchema = z.strictObject({
  dateOfSignature: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date when the direct debit mandate was accepted by your user, in [ISO-8601](https://www.w3.org/TR/NOTE-datetime) format.',
    })
    .exactOptional(),
  dueDate: z.iso
    .datetime({ offset: true })
    .meta({ description: "The date when the funds are deducted from your user's balance account." })
    .exactOptional(),
  mandateId: z
    .string()
    .meta({ description: 'Your unique identifier for the direct debit mandate.' })
    .exactOptional(),
  sequenceType: z
    .string()
    .meta({
      description:
        "Identifies the direct debit transfer's type.\nPossible values: **OneOff**, **First**, **Recurring**, **Final**.",
    })
    .exactOptional(),
})

export type DirectDebitInformationSchema = z.infer<typeof DirectDebitInformationSchema>

export const EstimationTrackingDataSchema = z.strictObject({
  estimatedArrivalTime: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The estimated time the beneficiary should have access to the funds.' }),
  type: z
    .literal('estimation')
    .default('estimation')
    .meta({
      description:
        'The type of tracking event. \n\nPossible values: \n\n- **estimation**: the estimated date and time of when the funds will be credited has been determined.',
    }),
})

export type EstimationTrackingDataSchema = z.infer<typeof EstimationTrackingDataSchema>

export const ExecutionDateSchema = z.strictObject({
  date: z.iso
    .date()
    .meta({
      description:
        'The date when the transfer will be processed. This date must be:\n* Within 30 days of the current date.\n* In the [ISO 8601 format](https://www.iso.org/iso-8601-date-and-time-format.html) **YYYY-MM-DD**. For example: 2025-01-31',
    })
    .exactOptional(),
  timezone: z
    .string()
    .meta({
      description:
        'The timezone that applies to the execution date. Use a timezone identifier from the [tz database](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones).\n\nExample: **America/Los_Angeles**.\n Default value: **Europe/Amsterdam**.',
    })
    .exactOptional(),
})

export type ExecutionDateSchema = z.infer<typeof ExecutionDateSchema>

export const ExternalReasonSchema = z.strictObject({
  code: z.string().meta({ description: 'The reason code.' }).exactOptional(),
  description: z
    .string()
    .meta({ description: 'The description of the reason code.' })
    .exactOptional(),
  namespace: z.string().meta({ description: 'The namespace for the reason code.' }).exactOptional(),
})

export type ExternalReasonSchema = z.infer<typeof ExternalReasonSchema>

export const LinkSchema = z.strictObject({
  href: z.string().meta({ description: 'The link to the resource.' }).exactOptional(),
})

export type LinkSchema = z.infer<typeof LinkSchema>

export const LinksSchema = z.strictObject({
  next: LinkSchema.meta({ description: 'Contains a link to the next page.' }).exactOptional(),
  prev: LinkSchema.meta({ description: 'Contains a link to the previous page.' }).exactOptional(),
})

export type LinksSchema = z.infer<typeof LinksSchema>

export const ResourceReferenceSchema = z.strictObject({
  description: z.string().meta({ description: 'The description of the resource.' }).exactOptional(),
  id: z.string().meta({ description: 'The unique identifier of the resource.' }).exactOptional(),
  reference: z.string().meta({ description: 'The reference for the resource.' }).exactOptional(),
})

export type ResourceReferenceSchema = z.infer<typeof ResourceReferenceSchema>

export const InternalCategoryDataSchema = z.strictObject({
  modificationMerchantReference: z
    .string()
    .meta({ description: "The capture's merchant reference included in the transfer." })
    .exactOptional(),
  modificationPspReference: z
    .string()
    .meta({ description: 'The capture reference included in the transfer.' })
    .exactOptional(),
  type: z
    .literal('internal')
    .default('internal')
    .meta({ description: '**internal**' })
    .exactOptional(),
})

export type InternalCategoryDataSchema = z.infer<typeof InternalCategoryDataSchema>

export const RelayedAuthorisationDataSchema = z.strictObject({
  metadata: z
    .record(z.string(), z.string())
    .meta({
      description:
        'Contains key-value pairs of your references and descriptions, for example, `customId`:`your-own-custom-field-12345`.',
    })
    .exactOptional(),
  reference: z
    .string()
    .meta({ description: 'Your reference for the relayed authorisation data.' })
    .exactOptional(),
})

export type RelayedAuthorisationDataSchema = z.infer<typeof RelayedAuthorisationDataSchema>

export const ThreeDSecureSchema = z.strictObject({
  acsTransactionId: z
    .string()
    .meta({ description: 'The transaction identifier for the Access Control Server' })
    .exactOptional(),
})

export type ThreeDSecureSchema = z.infer<typeof ThreeDSecureSchema>

export const TransferNotificationValidationFactSchema = z.strictObject({
  result: z
    .string()
    .meta({ description: 'The evaluation result of the validation fact.' })
    .exactOptional(),
  type: z.string().meta({ description: 'The type of the validation fact.' }).exactOptional(),
})

export type TransferNotificationValidationFactSchema = z.infer<
  typeof TransferNotificationValidationFactSchema
>

export const IssuedCardSchema = z.strictObject({
  authorisationType: z
    .string()
    .meta({
      description:
        'The authorisation type. For example, **defaultAuthorisation**, **preAuthorisation**, **finalAuthorisation**',
    })
    .exactOptional(),
  networkVariant: z
    .enum(['maestro_us', 'mastercard', 'visa'])
    .meta({
      description:
        'The card variant associated with the payment network used to route or process the transaction. For single-network cards, this matches the `brandVariant`. For US dual-network cards routed over an alternate network, this value reflects the specific tier or sub-type under that processing network.',
    })
    .exactOptional(),
  panEntryMode: z
    .enum(['chip', 'cof', 'contactless', 'ecommerce', 'magstripe', 'manual', 'token'])
    .meta({
      description:
        'Indicates the method used for entering the PAN to initiate a transaction.\n\nPossible values: **manual**, **chip**, **magstripe**, **contactless**, **cof**, **ecommerce**, **token**.',
    })
    .exactOptional(),
  processingType: z
    .enum([
      'atmWithdraw',
      'balanceInquiry',
      'ecommerce',
      'moto',
      'pos',
      'purchaseWithCashback',
      'recurring',
      'token',
    ])
    .meta({
      description:
        'Contains information about how the payment was processed.\n\nPossible values: **atmWithdraw**, **balanceInquiry**, **ecommerce**, **moto**, **pos**, **purchaseWithCashback**, **recurring**, **token**.',
    })
    .exactOptional(),
  relayedAuthorisationData: RelayedAuthorisationDataSchema.meta({
    description:
      'If you are using relayed authorisation, this object contains information from the relayed authorisation response from your server.',
  }).exactOptional(),
  schemeTraceId: z
    .string()
    .meta({
      description:
        'The identifier of the original payment. This ID is provided by the scheme and can be alphanumeric or numeric, depending on the scheme. The `schemeTraceID` should refer to an original `schemeUniqueTransactionID` provided in an earlier payment (not necessarily processed by Adyen). A `schemeTraceId` is typically available for authorization adjustments or recurring payments.',
    })
    .exactOptional(),
  schemeUniqueTransactionId: z
    .string()
    .meta({
      description:
        'The unique identifier created by the scheme. This ID can be alphanumeric or numeric depending on the scheme.',
    })
    .exactOptional(),
  threeDSecure: ThreeDSecureSchema.meta({
    description: 'The data of the result from the 3DS authentication.',
  }).exactOptional(),
  type: z
    .literal('issuedCard')
    .default('issuedCard')
    .meta({ description: '**issuedCard**' })
    .exactOptional(),
  validationFacts: z
    .array(TransferNotificationValidationFactSchema)
    .meta({
      description:
        'The evaluation of the validation facts. See [validation checks](https://docs.adyen.com/issuing/validation-checks) for more information.',
    })
    .exactOptional(),
})

export type IssuedCardSchema = z.infer<typeof IssuedCardSchema>

export const PlatformPaymentSchema = z.strictObject({
  modificationMerchantReference: z
    .string()
    .meta({ description: "The capture's merchant reference included in the transfer." })
    .exactOptional(),
  modificationPspReference: z
    .string()
    .meta({ description: 'The capture reference included in the transfer.' })
    .exactOptional(),
  paymentMerchantReference: z
    .string()
    .meta({ description: "The payment's merchant reference included in the transfer." })
    .exactOptional(),
  platformPaymentType: z
    .enum([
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
    ])
    .meta({
      description:
        "Specifies the nature of the transfer. This parameter helps categorize transfers so you can reconcile transactions at a later time, using the Balance Platform Accounting Report for [marketplaces](https://docs.adyen.com/marketplaces/reports-and-fees/balance-platform-accounting-report/) or [platforms](https://docs.adyen.com/platforms/reports-and-fees/balance-platform-accounting-report/).\n\nPossible values:\n\n* **AcquiringFees**: The acquiring fee (the aggregated amount of interchange and scheme fee) incurred on a transaction.\n\n* **AdyenCommission**: The transaction fee due to Adyen under [blended rates](https://www.adyen.com/knowledge-hub/guides/payments-training-guide/get-the-best-from-your-card-processing).\n\n* **AdyenFees**: All transaction fees due to Adyen. This is the aggregated amount of Adyen's commission and markup.\n\n* **AdyenMarkup**: The transaction fee due to Adyen under [Interchange++ pricing](https://www.adyen.com/pricing).\n\n* **BalanceAccount**: The amount booked to your user after the deduction of the relevant fees.\n\n* **Commission**: Your platform's or marketplace's commission on a transaction.\n\n* **DCCPlatformCommission**: **deprecated** The Dynamic Currency Conversion (DCC) fee on a transaction.\n\n* **DCCMarkup**: The Dynamic Currency Conversion (DCC) fee on a transaction.\n\n* **Interchange**: The interchange fee (fee paid to the issuer) incurred on a transaction.\n\n* **PaymentFee**: The aggregated amount of all transaction fees.\n\n* **Remainder**: The leftover amount after currency conversion.\n\n* **SchemeFee**: The scheme fee incurred on a transaction.\n\n* **Surcharge**: The surcharge paid by the customer on a transaction.\n\n* **Tip**: The tip paid by the customer.\n\n* **TopUp**: An incoming transfer to top up your user's balance account.\n\n* **VAT**: The value-added tax charged on the payment.",
    })
    .exactOptional(),
  pspPaymentReference: z
    .string()
    .meta({ description: 'The payment reference included in the transfer.' })
    .exactOptional(),
  type: z
    .literal('platformPayment')
    .default('platformPayment')
    .meta({ description: '**platformPayment**' })
    .exactOptional(),
})

export type PlatformPaymentSchema = z.infer<typeof PlatformPaymentSchema>

export const TransferNotificationMerchantDataSchema = z.strictObject({
  acquirerId: z
    .string()
    .meta({ description: "The unique identifier of the merchant's acquirer." })
    .exactOptional(),
  city: z.string().meta({ description: 'The city where the merchant is located.' }).exactOptional(),
  country: z
    .string()
    .meta({ description: 'The country where the merchant is located.' })
    .exactOptional(),
  countryCode: z
    .string()
    .meta({
      description:
        "The two-character country code of the merchant's location, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.",
    })
    .exactOptional(),
  mcc: z.string().meta({ description: 'The merchant category code.' }).exactOptional(),
  merchantId: z
    .string()
    .meta({ description: 'The unique identifier of the merchant.' })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: "The name of the merchant's shop or service." })
    .exactOptional(),
  postalCode: z.string().meta({ description: 'The postal code of the merchant.' }).exactOptional(),
})

export type TransferNotificationMerchantDataSchema = z.infer<
  typeof TransferNotificationMerchantDataSchema
>

export const TransferNotificationCounterPartySchema = z.strictObject({
  balanceAccountId: z
    .string()
    .meta({
      description:
        'The unique identifier of the counterparty [balance account](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/balanceAccounts#responses-200-id).',
    })
    .exactOptional(),
  bankAccount: BankAccountV3Schema.meta({
    description: 'Contains information about the counterparty bank account.',
  }).exactOptional(),
  card: CardSchema.meta({
    description: 'Contains information about the counterparty card.',
  }).exactOptional(),
  merchant: TransferNotificationMerchantDataSchema.meta({
    description: 'Contains information about the merchant.',
  }).exactOptional(),
  transferInstrumentId: z
    .string()
    .meta({
      description:
        'The unique identifier of the counterparty [transfer instrument](https://docs.adyen.com/api-explorer/legalentity/latest/post/transferInstruments#responses-200-id).',
    })
    .exactOptional(),
})

export type TransferNotificationCounterPartySchema = z.infer<
  typeof TransferNotificationCounterPartySchema
>

export const InterchangeDataSchema = z.strictObject({
  interchangeAmount: AmountSchema.meta({
    description: 'The currency and value of the adjusted interchange fee.',
  }).exactOptional(),
  interchangeRateIndicator: z
    .string()
    .meta({
      description:
        'A 3-character alphanumeric code assigned by Visa that identifies the specific interchange reimbursement program a transaction qualified for. The code is assigned based on the card type, entry mode, and security data provided.',
    })
    .exactOptional(),
  type: z
    .literal('interchangeData')
    .default('interchangeData')
    .meta({
      description:
        'The type of events data. \n\nPossible values: \n\n - **interchangeData**: information about the interchange fee applied to a transaction.',
    }),
})

export type InterchangeDataSchema = z.infer<typeof InterchangeDataSchema>

export const IssuingTransactionDataSchema = z.strictObject({
  captureCycleId: z
    .string()
    .meta({ description: 'captureCycleId associated with transfer event.' })
    .exactOptional(),
  type: z
    .literal('issuingTransactionData')
    .default('issuingTransactionData')
    .meta({
      description:
        'The type of events data. \n\nPossible values: \n\n - **issuingTransactionData**: issuing transaction data',
    }),
})

export type IssuingTransactionDataSchema = z.infer<typeof IssuingTransactionDataSchema>

export const LodgingSchema = z.strictObject({
  checkInDate: z.string().meta({ description: 'The check-in date.' }).exactOptional(),
  numberOfNights: z
    .int32()
    .meta({ description: 'The total number of nights the room is booked for.' })
    .exactOptional(),
})

export type LodgingSchema = z.infer<typeof LodgingSchema>

export const MerchantPurchaseDataSchema = z.strictObject({
  airline: AirlineSchema.meta({ description: 'Airline information.' }).exactOptional(),
  lodging: z.array(LodgingSchema).meta({ description: 'Lodging information.' }).exactOptional(),
  type: z
    .literal('merchantPurchaseData')
    .default('merchantPurchaseData')
    .meta({
      description:
        'The type of events data. \n\nPossible values: \n\n - **merchantPurchaseData**: merchant purchase data',
    }),
})

export type MerchantPurchaseDataSchema = z.infer<typeof MerchantPurchaseDataSchema>

export const ModificationSchema = z.strictObject({
  direction: z
    .string()
    .meta({ description: 'The direction of the money movement.' })
    .exactOptional(),
  id: z.string().meta({ description: 'Our reference for the modification.' }).exactOptional(),
  reference: z
    .string()
    .meta({
      description: 'Your reference for the modification, used internally within your platform.',
    })
    .exactOptional(),
  status: z
    .enum([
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
    ])
    .meta({ description: 'The status of the transfer event.' })
    .exactOptional(),
  type: z.string().meta({ description: 'The type of transfer modification.' }).exactOptional(),
})

export type ModificationSchema = z.infer<typeof ModificationSchema>

export const UKFpsTracingDataSchema = z.strictObject({
  fpid: z
    .string()
    .meta({
      description:
        'The FPS trace number. This is a unique identifier assigned to transfers processed by [FPS](https://www.bankofengland.co.uk/payment-systems/services/faster-payments-service).',
    }),
  type: z.literal('ukFps').default('ukFps').meta({ description: '**ukFps**' }),
})

export type UKFpsTracingDataSchema = z.infer<typeof UKFpsTracingDataSchema>

export const USAchTracingDataSchema = z.strictObject({
  traceNumber: z
    .string()
    .meta({
      description:
        'The ACH trace number. This is a unique 15-digit identifier assigned to transfers processed by [ACH](https://fiscal.treasury.gov/payments-from-government/automated-clearing-house-ach).',
    }),
  type: z.literal('usAch').default('usAch').meta({ description: '**usAch**' }),
})

export type USAchTracingDataSchema = z.infer<typeof USAchTracingDataSchema>

export const InternalReviewTrackingDataSchema = z.strictObject({
  reason: z
    .literal('refusedForRegulatoryReasons')
    .meta({
      description:
        "The reason why the transfer failed Adyen's internal review. \n\nPossible values:\n\n- **refusedForRegulatoryReasons**: the transfer does not comply with Adyen's risk policy. For more information, [contact the Support Team](https://www.adyen.help/hc/en-us/requests/new). ",
    })
    .exactOptional(),
  status: z
    .enum(['pending', 'failed'])
    .meta({
      description:
        "The status of the transfer.\n\nPossible values:\n\n - **pending**: the transfer is under internal review by Adyen.\n\n- **failed**: the transfer failed Adyen's internal review. For details, see `reason`.\n\n",
    }),
  type: z
    .literal('internalReview')
    .default('internalReview')
    .meta({
      description:
        "The type of tracking event. \n\nPossible values: \n\n - **internalReview**: the transfer was flagged because it does not comply with Adyen's risk policy.",
    }),
})

export type InternalReviewTrackingDataSchema = z.infer<typeof InternalReviewTrackingDataSchema>

export const TransferEventSchema = z.strictObject({
  amount: AmountSchema.meta({
    description:
      'The original journal amount. Only applicable for [issuing](https://docs.adyen.com/issuing/) integrations.',
  }).exactOptional(),
  amountAdjustments: z
    .array(AmountAdjustmentSchema)
    .meta({
      description:
        'The amount adjustments in this transfer. Only applicable for [issuing](https://docs.adyen.com/issuing/) integrations.',
    })
    .exactOptional(),
  arn: z
    .string()
    .meta({
      description:
        'Scheme unique arn identifier useful for tracing captures, chargebacks, refunds, etc.',
    })
    .exactOptional(),
  bookingDate: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The date when the transfer request was sent.' })
    .exactOptional(),
  estimatedArrivalTime: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The estimated time when the beneficiary should have access to the funds.',
    })
    .exactOptional(),
  eventsData: z
    .array(
      z.xor([
        z.intersection(InterchangeDataSchema, z.object({ type: z.literal('interchangeData') })),
        z.intersection(
          IssuingTransactionDataSchema,
          z.object({ type: z.literal('issuingTransactionData') }),
        ),
        z.intersection(
          MerchantPurchaseDataSchema,
          z.object({ type: z.literal('merchantPurchaseData') }),
        ),
      ]),
    )
    .meta({ description: 'A list of event data.' })
    .exactOptional(),
  externalReason: ExternalReasonSchema.meta({
    description: 'The external reason for the transfer status.',
  }).exactOptional(),
  id: z
    .string()
    .meta({ description: 'The unique identifier of the transfer event.' })
    .exactOptional(),
  modification: ModificationSchema.meta({
    description:
      'The payment modification. Only applicable for [returned internal transfers](https://docs.adyen.com/platforms/internal-fund-transfers/internal-transfer-webhooks/#returned-internal-transfer).',
  }).exactOptional(),
  mutations: z
    .array(BalanceMutationSchema)
    .meta({ description: 'The list of balance mutations per event.' })
    .exactOptional(),
  originalAmount: AmountSchema.meta({
    description:
      'The amount in the original currency. Only applicable for [issuing](https://docs.adyen.com/issuing/) integrations. ',
  }).exactOptional(),
  reason: z
    .enum([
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
    ])
    .meta({ description: 'The reason for the transfer status.' })
    .exactOptional(),
  status: z
    .enum([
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
    ])
    .meta({ description: 'The status of the transfer event.' })
    .exactOptional(),
  tracingData: z
    .xor([
      z.intersection(UKFpsTracingDataSchema, z.object({ type: z.literal('ukFps') })),
      z.intersection(USAchTracingDataSchema, z.object({ type: z.literal('usAch') })),
    ])
    .meta({ description: 'Additional tracing information for the tracing event.' })
    .exactOptional(),
  trackingData: z
    .xor([
      z.intersection(ConfirmationTrackingDataSchema, z.object({ type: z.literal('confirmation') })),
      z.intersection(EstimationTrackingDataSchema, z.object({ type: z.literal('estimation') })),
      z.intersection(
        InternalReviewTrackingDataSchema,
        z.object({ type: z.literal('internalReview') }),
      ),
    ])
    .meta({ description: 'Additional information for the tracking event.' })
    .exactOptional(),
  transactionId: z
    .string()
    .meta({
      description:
        'The id of the transaction that is related to this accounting event. Only sent for events of type **accounting** where the balance changes.',
    })
    .exactOptional(),
  type: z
    .enum(['accounting', 'tracing', 'tracking'])
    .meta({
      description:
        'The type of the transfer event. Possible values: **accounting**, **tracing**, **tracking**.',
    })
    .exactOptional(),
  updateDate: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The date when the tracking status was updated.' })
    .exactOptional(),
  valueDate: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date when the funds are expected to be deducted from or credited to the balance account. This date can be in either the past or future.',
    })
    .exactOptional(),
})

export type TransferEventSchema = z.infer<typeof TransferEventSchema>

export const NetworkReasonSchema = z.strictObject({
  code: z
    .string()
    .meta({
      description: 'The network-specific reason code. Use `namespace` to identify the code set.',
    })
    .exactOptional(),
  description: z
    .string()
    .meta({ description: 'A human-readable description of the reason code.' })
    .exactOptional(),
  namespace: z
    .enum([
      'iso8583ResponseCode',
      'ukFpsRejectionCode',
      'ukFpsReturnReasonCode',
      'usAchCorrectionReasonCode',
      'usAchReturnReasonCode',
    ])
    .meta({
      description:
        'The category of codes that `code` belongs to. The `namespace` identifies the payment network and the type of reason\n\nPossible values:\n*  **ukFpsRejectionCode** : Reason code for a rejected Faster Payments transfer.\n*  **ukFpsReturnReasonCode** : Reason code for a returned Faster Payments transfer.\n*  **usAchReturnReasonCode** : Reason code for a returned ACH transfer.\n*  **usAchCorrectionReasonCode** : Reason code for an ACH Notification of Change.\n*  **iso8583ResponseCode** : ISO 8583 response code for a card transfer.\n\n',
    })
    .exactOptional(),
})

export type NetworkReasonSchema = z.infer<typeof NetworkReasonSchema>

export const PaymentInstrumentSchema = z.strictObject({
  description: z.string().meta({ description: 'The description of the resource.' }).exactOptional(),
  id: z.string().meta({ description: 'The unique identifier of the resource.' }).exactOptional(),
  reference: z.string().meta({ description: 'The reference for the resource.' }).exactOptional(),
  tokenType: z
    .string()
    .meta({ description: 'The type of wallet that the network token is associated with.' })
    .exactOptional(),
})

export type PaymentInstrumentSchema = z.infer<typeof PaymentInstrumentSchema>

export const TransferReviewSchema = z.strictObject({
  numberOfApprovalsRequired: z
    .int32()
    .meta({
      description:
        'Shows the number of [approvals](https://docs.adyen.com/api-explorer/transfers/latest/post/transfers/approve) required to process the transfer.',
    })
    .exactOptional(),
  scaOnApproval: z
    .enum(['completed', 'notApplicable', 'required'])
    .meta({
      description:
        'Shows the status of the Strong Customer Authentication (SCA) process.\n\nPossible values: **required**, **notApplicable**.',
    })
    .exactOptional(),
})

export type TransferReviewSchema = z.infer<typeof TransferReviewSchema>

export const TransactionRuleReferenceSchema = z.strictObject({
  description: z.string().meta({ description: 'The description of the resource.' }).exactOptional(),
  id: z.string().meta({ description: 'The unique identifier of the resource.' }).exactOptional(),
  outcomeType: z.string().meta({ description: 'The outcome type of the rule.' }).exactOptional(),
  reference: z.string().meta({ description: 'The reference for the resource.' }).exactOptional(),
  score: z
    .int32()
    .meta({
      description:
        'The transaction score determined by the rule. Returned only when `outcomeType` is **scoreBased**.',
    })
    .exactOptional(),
})

export type TransactionRuleReferenceSchema = z.infer<typeof TransactionRuleReferenceSchema>

export const TransactionRuleSourceSchema = z.strictObject({
  id: z.string().meta({ description: 'ID of the resource, when applicable.' }).exactOptional(),
  type: z
    .string()
    .meta({
      description:
        'Indicates the type of resource for which the transaction rule is defined.\n\nPossible values:\n\n * **PaymentInstrumentGroup**\n\n* **PaymentInstrument**\n\n* **BalancePlatform**\n\n* **EntityUsageConfiguration**\n\n* **PlatformRule**: The transaction rule is a platform-wide rule imposed by Adyen.',
    })
    .exactOptional(),
})

export type TransactionRuleSourceSchema = z.infer<typeof TransactionRuleSourceSchema>

export const TransactionEventViolationSchema = z.strictObject({
  reason: z
    .string()
    .meta({ description: 'An explanation about why the transaction rule failed.' })
    .exactOptional(),
  transactionRule: TransactionRuleReferenceSchema.meta({
    description: 'Contains information about the transaction rule.',
  }).exactOptional(),
  transactionRuleSource: TransactionRuleSourceSchema.meta({
    description: 'Contains information about the resource to which the transaction rule applies.',
  }).exactOptional(),
})

export type TransactionEventViolationSchema = z.infer<typeof TransactionEventViolationSchema>

export const TransactionRulesResultSchema = z.strictObject({
  advice: z
    .string()
    .meta({ description: 'The advice given by the Risk analysis.' })
    .exactOptional(),
  allHardBlockRulesPassed: z
    .boolean()
    .meta({
      description:
        'Indicates whether the transaction passed the evaluation for all hardblock rules',
    })
    .exactOptional(),
  score: z.int32().meta({ description: 'The score of the Risk analysis.' }).exactOptional(),
  triggeredTransactionRules: z
    .array(TransactionEventViolationSchema)
    .meta({
      description: 'Array containing all the transaction rules that the transaction triggered.',
    })
    .exactOptional(),
})

export type TransactionRulesResultSchema = z.infer<typeof TransactionRulesResultSchema>

export const FundingInstrumentSchema = z.strictObject({
  cardIdentification: CardIdentificationSchema.meta({
    description:
      'Card details used for the transfer, such as the Primary Account Number (PAN) or stored payment method ID. Required if `sourceOfFunds` is **DEBIT**. Provide either:\n - `storedPaymentMethodId` or \n - `expiryMonth`, `expiryYear`, and `number`.',
  }).exactOptional(),
  networkPaymentReference: z
    .string()
    .meta({
      description: 'The unique reference assigned by the card network for the pay-in transaction.',
    })
    .exactOptional(),
  reference: z
    .string()
    .meta({
      description:
        'Your internal reference that identifies this funding instrument. Required if `sourceOfFunds` is **DEPOSIT_ACCOUNT**.',
    })
    .exactOptional(),
  sourceOfFunds: z
    .enum(['DEBIT', 'DEPOSIT_ACCOUNT'])
    .meta({
      description:
        'Indicates where the funds used for the transfer originated. Possible values are:\n- **DEBIT** for card-to-card transfers.\n- **DEPOSIT_ACCOUNT** for wallet-to-card transfers.',
    })
    .exactOptional(),
})

export type FundingInstrumentSchema = z.infer<typeof FundingInstrumentSchema>

export const UltimatePartyIdentificationSchema = z.strictObject({
  address: AddressSchema.meta({
    description: 'The address of the bank account or card owner.',
  }).exactOptional(),
  dateOfBirth: z.iso
    .date()
    .meta({
      description:
        'The date of birth of the individual in [ISO-8601](https://www.w3.org/TR/NOTE-datetime) format. For example, **YYYY-MM-DD**.\n\nAllowed only when `type` is **individual**.',
    })
    .exactOptional(),
  email: z
    .string()
    .max(254)
    .meta({
      description:
        'The email address of the organization or individual. Maximum length: 254 characters.',
    })
    .exactOptional(),
  firstName: z
    .string()
    .meta({
      description:
        'The first name of the individual.\n\nSupported characters: [a-z] [A-Z] - . / — and space.\n\nThis parameter is:\n- Allowed only when `type` is **individual**.\n- Required when `category` is **card**.',
    })
    .exactOptional(),
  fullName: z
    .string()
    .meta({
      description:
        'The full name of the entity that owns the bank account or card.\n\nSupported characters: [a-z] [A-Z] [0-9] , . ; : - — / \\ + & ! ? @ ( ) " \' and space.\n\nRequired when `category` is **bank**.',
    })
    .exactOptional(),
  fundingInstrument: FundingInstrumentSchema.meta({
    description: 'Details of the card or token used to fund the pay-in transaction.',
  }).exactOptional(),
  lastName: z
    .string()
    .meta({
      description:
        'The last name of the individual.\n\nSupported characters: [a-z] [A-Z] - . / — and space.\n\nThis parameter is:\n- Allowed only when `type` is **individual**.\n- Required when `category` is **card**.',
    })
    .exactOptional(),
  reference: z
    .string()
    .max(150)
    .meta({
      description:
        "A unique reference to identify the party or counterparty involved in the transfer. For example, your client's unique wallet or payee ID.\n\nRequired when you include `cardIdentification.storedPaymentMethodId`.",
    })
    .exactOptional(),
  type: z
    .enum(['individual', 'organization', 'unknown'])
    .default('unknown')
    .meta({
      description:
        'The type of entity that owns the bank account or card.\n\nPossible values: **individual**, **organization**, or **unknown**.\n\nRequired when `category` is **card**. In this case, the value must be **individual**.',
    })
    .exactOptional(),
  url: z
    .string()
    .max(255)
    .meta({
      description: 'The URL of the organization or individual. Maximum length: 255 characters.',
    })
    .exactOptional(),
})

export type UltimatePartyIdentificationSchema = z.infer<typeof UltimatePartyIdentificationSchema>

export const TransferDataSchema = z.strictObject({
  accountHolder: ResourceReferenceSchema.meta({
    description: 'The account holder associated with the balance account involved in the transfer.',
  }).exactOptional(),
  amount: AmountSchema.meta({ description: 'The amount of the transfer.' }),
  balanceAccount: ResourceReferenceSchema.meta({
    description: 'Contains information about the balance account involved in the transfer.',
  }).exactOptional(),
  balancePlatform: z
    .string()
    .meta({ description: 'The unique identifier of the balance platform.' })
    .exactOptional(),
  balances: z
    .array(BalanceMutationSchema)
    .meta({ description: 'The list of the latest balance statuses in the transfer.' })
    .exactOptional(),
  category: z
    .enum([
      'bank',
      'card',
      'grants',
      'interest',
      'internal',
      'issuedCard',
      'platformPayment',
      'topUp',
    ])
    .meta({
      description:
        'The category of the transfer.\n\nPossible values:\n\n - **bank**: A transfer involving a [transfer instrument](https://docs.adyen.com/api-explorer/legalentity/latest/post/transferInstruments#responses-200-id) or a bank account.\n\n- **card**: A transfer involving a third-party card.\n\n- **grants**: A transfer related to a capital grant, such as a disbursement or a repayment.\n\n- **interest**: A transfer that settles accrued [interest](https://docs.adyen.com/business-accounts/earn-returns) on a business account.\n\n- **internal**: A transfer between [balance accounts](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/balanceAccounts#responses-200-id) within your platform.\n\n- **issuedCard**: A transfer initiated by an Adyen-issued card.\n\n- **platformPayment**: Funds movements related to payments that are acquired for your users.\n\n- **topUp**: An incoming transfer initiated by your user to top up their balance account.',
    }),
  categoryData: z
    .xor([
      z.intersection(BankCategoryDataSchema, z.object({ type: z.literal('bank') })),
      z.intersection(InternalCategoryDataSchema, z.object({ type: z.literal('internal') })),
      z.intersection(IssuedCardSchema, z.object({ type: z.literal('issuedCard') })),
      z.intersection(PlatformPaymentSchema, z.object({ type: z.literal('platformPayment') })),
    ])
    .meta({ description: 'The relevant data according to the transfer category.' })
    .exactOptional(),
  counterparty: TransferNotificationCounterPartySchema.meta({
    description: 'The other party in the transfer.',
  }).exactOptional(),
  createdAt: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date and time when the transfer was created, in ISO 8601 extended format. For example, **2020-12-18T10:15:30+01:00**.',
    })
    .exactOptional(),
  creationDate: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date and time when the event was triggered, in ISO 8601 extended format. For example, **2020-12-18T10:15:30+01:00**.',
      deprecated: true,
    })
    .exactOptional(),
  description: z
    .string()
    .meta({
      description:
        "Your description for the transfer. It is used by most banks as the transfer description. We recommend sending a maximum of 140 characters, otherwise the description may be truncated.\n\nSupported characters: **[a-z] [A-Z] [0-9] / - ?** **: ( ) . , ' + Space**\n\nSupported characters for **regular** and **fast** transfers to a US counterparty: **[a-z] [A-Z] [0-9] & $ % # @** **~ = + - _ ' \" ! ?**",
    })
    .exactOptional(),
  directDebitInformation: DirectDebitInformationSchema.meta({
    description: 'The details of the direct debit.',
  }).exactOptional(),
  direction: z
    .enum(['incoming', 'outgoing'])
    .meta({
      description: 'The direction of the transfer.\n\nPossible values: **incoming**, **outgoing**.',
    })
    .exactOptional(),
  eventId: z
    .string()
    .meta({
      description:
        'The unique identifier of the latest transfer event. Included only when the `category` is **issuedCard**.',
    })
    .exactOptional(),
  events: z
    .array(TransferEventSchema)
    .meta({ description: 'The list of events leading up to the current status of the transfer.' })
    .exactOptional(),
  executionDate: ExecutionDateSchema.meta({
    description:
      'Contains information about the date when the transfer will be processed. The execution date must be within 30 days of the current date.\n\nUntil the execution date:\n- The `status` of the transfer remains as **received**.\n- The `reason` of the transfer remains as **pending**.\n\n',
  }).exactOptional(),
  externalReason: ExternalReasonSchema.meta({
    description: 'The external reason of this transfer.',
  }).exactOptional(),
  id: z.string().meta({ description: 'The ID of the resource.' }).exactOptional(),
  networkReason: NetworkReasonSchema.meta({
    description:
      'Contains information that explains why the transfer was rejected or returned by the network.',
  }).exactOptional(),
  paymentInstrument: PaymentInstrumentSchema.meta({
    description: 'Contains information about the payment instrument used in the transfer.',
  }).exactOptional(),
  reason: z
    .enum([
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
    ])
    .meta({ description: 'Additional information about the status of the transfer.' })
    .exactOptional(),
  reference: z
    .string()
    .max(80)
    .meta({
      description:
        "Your reference for the transfer, used internally within your platform. If you don't provide this in the request, Adyen generates a unique reference.",
    })
    .exactOptional(),
  referenceForBeneficiary: z
    .string()
    .meta({
      description:
        ' A reference that is sent to the recipient. This reference is also sent in all webhooks related to the transfer, so you can use it to track statuses for both the source and recipient of funds.\n\n Supported characters: **a-z**, **A-Z**, **0-9**.The maximum length depends on the `category`.\n\n - **internal**: 80 characters\n\n- **bank**: 35 characters when transferring to an IBAN, 15 characters for others.',
    })
    .exactOptional(),
  review: TransferReviewSchema.meta({
    description: 'Contains status updates related to additional reviews.',
  }).exactOptional(),
  sequenceNumber: z
    .int32()
    .meta({
      description:
        'The sequence number of the transfer webhook. The numbers start from 1 and increase with each new webhook for a specific transfer.\n\nThe sequence number can help you restore the correct sequence of events even if they arrive out of order.',
    })
    .exactOptional(),
  status: z
    .enum([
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
    ])
    .meta({
      description:
        "The result of the transfer.\n\nFor example:\n\n- **received**: an outgoing transfer request is created.\n- **refused**: the transfer request is rejected by Adyen for one of the following reasons:\n  - Transfer limit exceeded.\n  - Transaction rule requirements violated.\n- **authorised**: the transfer request is authorized and the funds are reserved.\n- **booked**: the funds are deducted from your user's balance account.\n - **failed**: the transfer is rejected by the counterparty's bank.\n- **returned**: the transfer is returned by the counterparty's bank.",
    }),
  tracing: z
    .xor([
      z.intersection(UKFpsTracingDataSchema, z.object({ type: z.literal('ukFps') })),
      z.intersection(USAchTracingDataSchema, z.object({ type: z.literal('usAch') })),
    ])
    .meta({
      description:
        'Contains information for tracing the transfer after Adyen forwards it to the network.',
    })
    .exactOptional(),
  tracking: z
    .xor([
      z.intersection(ConfirmationTrackingDataSchema, z.object({ type: z.literal('confirmation') })),
      z.intersection(EstimationTrackingDataSchema, z.object({ type: z.literal('estimation') })),
      z.intersection(
        InternalReviewTrackingDataSchema,
        z.object({ type: z.literal('internalReview') }),
      ),
    ])
    .meta({ description: 'The latest tracking information of the transfer.' })
    .exactOptional(),
  transactionRulesResult: TransactionRulesResultSchema.meta({
    description: 'Contains the results of the evaluation of the transaction rules.',
  }).exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        'The type of transfer or transaction. For example, **refund**, **payment**, **internalTransfer**, **bankTransfer**.',
    })
    .exactOptional(),
  ultimateParty: UltimatePartyIdentificationSchema.meta({
    description: 'The ultimate sender of the funds of the transfer (ultimate debtor).',
  }).exactOptional(),
  updatedAt: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date and time when the event was triggered, in ISO 8601 extended format. For example, **2020-12-18T10:15:30+01:00**.',
    })
    .exactOptional(),
})

export type TransferDataSchema = z.infer<typeof TransferDataSchema>

export const FindTransfersResponseSchema = z.strictObject({
  _links: LinksSchema.meta({
    description: 'Contains links to the next and previous page whenever applicable.',
  }).exactOptional(),
  data: z
    .array(TransferDataSchema)
    .meta({ description: 'Contains the transfers that match the query parameters.' })
    .exactOptional(),
})

export type FindTransfersResponseSchema = z.infer<typeof FindTransfersResponseSchema>

export const InvalidFieldSchema = z.object({
  message: z.string().meta({ description: 'Description of the validation error.' }),
  name: z.string().meta({ description: 'The field that has an invalid value.' }),
  value: z.string().meta({ description: 'The invalid value.' }),
})

export type InvalidFieldSchema = z.infer<typeof InvalidFieldSchema>

export const JSONObjectSchema = z.object({})

export type JSONObjectSchema = z.infer<typeof JSONObjectSchema>

export const RestServiceErrorSchema = z.strictObject({
  detail: z
    .string()
    .meta({
      description: 'A human-readable explanation specific to this occurrence of the problem.',
    }),
  errorCode: z.string().meta({ description: 'A code that identifies the problem type.' }),
  instance: z
    .string()
    .meta({ description: 'A unique URI that identifies the specific occurrence of the problem.' })
    .exactOptional(),
  invalidFields: z
    .array(InvalidFieldSchema)
    .meta({ description: 'Detailed explanation of each validation error, when applicable.' })
    .exactOptional(),
  requestId: z
    .string()
    .meta({
      description: 'A unique reference for the request, essentially the same as `pspReference`.',
    })
    .exactOptional(),
  response: JSONObjectSchema.meta({ description: 'JSON response payload.' }).exactOptional(),
  status: z.int32().meta({ description: 'The HTTP status code.' }),
  title: z.string().meta({ description: 'A short, human-readable summary of the problem type.' }),
  type: z
    .string()
    .meta({
      description:
        'A URI that identifies the problem type, pointing to human-readable documentation on this problem type.',
    }),
})

export type RestServiceErrorSchema = z.infer<typeof RestServiceErrorSchema>

export const ReturnTransferRequestSchema = z.strictObject({
  amount: AmountSchema.meta({
    description: 'Contains information about the amount to be returned.',
  }),
  reference: z
    .string()
    .max(80)
    .meta({
      description:
        'Your internal reference for the return. If you don\'t provide this in the request, Adyen generates a unique reference. This reference is used in all communication with you about the instruction status.\n\nWe recommend using a unique value per instruction.\nIf you need to provide multiple references for a transaction, separate them with hyphens ("-").\n',
    })
    .exactOptional(),
})

export type ReturnTransferRequestSchema = z.infer<typeof ReturnTransferRequestSchema>

export const ReturnTransferResponseSchema = z.strictObject({
  id: z.string().meta({ description: 'The unique identifier of the return.' }).exactOptional(),
  reference: z
    .string()
    .meta({ description: 'Your internal reference for the return.' })
    .exactOptional(),
  status: z
    .enum(['Authorised', 'Declined'])
    .meta({
      description:
        'The resulting status of the return.\n\nPossible values: **Authorised**, **Declined**.',
    })
    .exactOptional(),
  transferId: z
    .string()
    .meta({ description: 'The unique identifier of the original transfer.' })
    .exactOptional(),
})

export type ReturnTransferResponseSchema = z.infer<typeof ReturnTransferResponseSchema>

export const RoutingDetailsSchema = z.strictObject({
  detail: z
    .string()
    .meta({
      description: 'A human-readable explanation specific to this occurrence of the problem.',
    })
    .exactOptional(),
  errorCode: z
    .string()
    .meta({ description: 'A code that identifies the problem type.' })
    .exactOptional(),
  priority: z
    .enum(['crossBorder', 'fast', 'instant', 'internal', 'regular', 'wire'])
    .meta({
      description:
        'The priority for the bank transfer. This sets the speed at which the transfer is sent and the fees that you have to pay. Required for transfers with `category` **bank**.\n\nPossible values:\n\n* **regular**: For normal, low-value transactions.\n\n* **fast**: A faster way to transfer funds, but the fees are higher. Recommended for high-priority, low-value transactions.\n\n* **wire**: The fastest way to transfer funds, but this has the highest fees. Recommended for high-priority, high-value transactions.\n\n* **instant**: For instant funds transfers within the United States and in [SEPA locations](https://www.ecb.europa.eu/paym/integration/retail/sepa/html/index.en.html).\n\n* **crossBorder**: For high-value transfers to a recipient in a different country.\n\n* **internal**: For transfers to an Adyen-issued business bank account (by bank account number/IBAN).',
    })
    .exactOptional(),
  title: z
    .string()
    .meta({ description: 'A short, human-readable summary of the problem type.' })
    .exactOptional(),
})

export type RoutingDetailsSchema = z.infer<typeof RoutingDetailsSchema>

export const ServiceErrorSchema = z.strictObject({
  errorCode: z
    .string()
    .meta({ description: 'The error code mapped to the error message.' })
    .exactOptional(),
  errorType: z.string().meta({ description: 'The category of the error.' }).exactOptional(),
  message: z.string().meta({ description: 'A short explanation of the issue.' }).exactOptional(),
  pspReference: z
    .string()
    .meta({ description: 'The PSP reference of the payment.' })
    .exactOptional(),
  status: z.int32().meta({ description: 'The HTTP response status.' }).exactOptional(),
})

export type ServiceErrorSchema = z.infer<typeof ServiceErrorSchema>

export const TransferViewSchema = z.strictObject({
  categoryData: z
    .xor([
      z.intersection(BankCategoryDataSchema, z.object({ type: z.literal('bank') })),
      z.intersection(InternalCategoryDataSchema, z.object({ type: z.literal('internal') })),
      z.intersection(IssuedCardSchema, z.object({ type: z.literal('issuedCard') })),
      z.intersection(PlatformPaymentSchema, z.object({ type: z.literal('platformPayment') })),
    ])
    .meta({ description: 'The relevant data according to the transfer category.' })
    .exactOptional(),
  id: z.string().meta({ description: 'The ID of the resource.' }).exactOptional(),
  reference: z
    .string()
    .meta({
      description:
        "The [`reference`](https://docs.adyen.com/api-explorer/#/transfers/latest/post/transfers__reqParam_reference) from the `/transfers` request. If you haven't provided any, Adyen generates a unique reference.",
    }),
})

export type TransferViewSchema = z.infer<typeof TransferViewSchema>

export const TransactionSchema = z.strictObject({
  accountHolder: ResourceReferenceSchema.meta({
    description:
      'Contains information about the account holder associated with the `balanceAccount`.',
  }),
  amount: AmountSchema.meta({
    description: 'Contains information about the amount of the transaction.',
  }),
  balanceAccount: ResourceReferenceSchema.meta({
    description: 'Contains information about the balance account involved in the transaction.',
  }),
  balancePlatform: z
    .string()
    .meta({ description: 'The unique identifier of the balance platform.' }),
  bookingDate: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The date the transaction was booked into the balance account.' }),
  creationDate: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date and time when the event was triggered, in ISO 8601 extended format. For example, **2025-03-19T10:15:30+01:00**.',
    })
    .exactOptional(),
  description: z
    .string()
    .meta({ description: 'The `description` from the `/transfers` request.' })
    .exactOptional(),
  id: z.string().meta({ description: 'The unique identifier of the transaction.' }),
  paymentInstrument: PaymentInstrumentSchema.meta({
    description:
      'Contains information about the payment instrument that was used for the transaction.',
  }).exactOptional(),
  referenceForBeneficiary: z
    .string()
    .meta({
      description:
        'The reference sent to or received from the counterparty.\n\n* For outgoing funds, this is the [`referenceForBeneficiary`](https://docs.adyen.com/api-explorer/#/transfers/latest/post/transfers__resParam_referenceForBeneficiary) from the  [`/transfers`](https://docs.adyen.com/api-explorer/#/transfers/latest/post/transfers__reqParam_referenceForBeneficiary) request.\n\n * For incoming funds, this is the reference from the sender.',
    })
    .exactOptional(),
  status: z
    .enum(['booked', 'pending'])
    .meta({
      description:
        'The status of the transaction.\n\n Possible values:\n\n* **pending**: The transaction is still pending.\n\n* **booked**: The transaction has been booked to the balance account.\n\n',
    }),
  transfer: TransferViewSchema.meta({
    description: 'Contains information about the transfer related to the transaction.',
  }).exactOptional(),
  valueDate: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The date the transfer amount becomes available in the balance account.',
    }),
})

export type TransactionSchema = z.infer<typeof TransactionSchema>

export const TransactionSearchResponseSchema = z.strictObject({
  _links: LinksSchema.meta({
    description: 'Contains links to the next and previous page whenever applicable.',
  }).exactOptional(),
  data: z
    .array(TransactionSchema)
    .meta({ description: 'Contains the transactions that match the query parameters.' })
    .exactOptional(),
})

export type TransactionSearchResponseSchema = z.infer<typeof TransactionSearchResponseSchema>

export const TransferSchema = z.strictObject({
  accountHolder: ResourceReferenceSchema.meta({
    description: 'The account holder associated with the balance account involved in the transfer.',
  }).exactOptional(),
  amount: AmountSchema.meta({ description: 'The amount of the transfer.' }),
  balanceAccount: ResourceReferenceSchema.meta({
    description: 'Contains information about the balance account involved in the transfer.',
  }).exactOptional(),
  category: z
    .enum([
      'bank',
      'card',
      'grants',
      'interest',
      'internal',
      'issuedCard',
      'platformPayment',
      'topUp',
    ])
    .meta({
      description:
        'The category of the transfer.\n\nPossible values:\n\n - **bank**: A transfer involving a [transfer instrument](https://docs.adyen.com/api-explorer/legalentity/latest/post/transferInstruments#responses-200-id) or a bank account.\n\n- **card**: A transfer involving a third-party card.\n\n- **grants**: A transfer related to a capital grant, such as a disbursement or a repayment.\n\n- **interest**: A transfer that settles accrued [interest](https://docs.adyen.com/business-accounts/earn-returns) on a business account.\n\n- **internal**: A transfer between [balance accounts](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/balanceAccounts#responses-200-id) within your platform.\n\n- **issuedCard**: A transfer initiated by an Adyen-issued card.\n\n- **platformPayment**: Funds movements related to payments that are acquired for your users.\n\n- **topUp**: An incoming transfer initiated by your user to top up their balance account.',
    }),
  categoryData: z
    .xor([
      z.intersection(BankCategoryDataSchema, z.object({ type: z.literal('bank') })),
      z.intersection(InternalCategoryDataSchema, z.object({ type: z.literal('internal') })),
      z.intersection(IssuedCardSchema, z.object({ type: z.literal('issuedCard') })),
      z.intersection(PlatformPaymentSchema, z.object({ type: z.literal('platformPayment') })),
    ])
    .meta({ description: 'The relevant data according to the transfer category.' })
    .exactOptional(),
  counterparty: CounterpartyV3Schema.meta({ description: 'The other party in the transfer.' }),
  createdAt: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date and time when the transfer was created, in ISO 8601 extended format. For example, **2020-12-18T10:15:30+01:00**.',
    })
    .exactOptional(),
  creationDate: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date and time when the event was triggered, in ISO 8601 extended format. For example, **2020-12-18T10:15:30+01:00**.',
      deprecated: true,
    })
    .exactOptional(),
  description: z
    .string()
    .meta({
      description:
        "Your description for the transfer. It is used by most banks as the transfer description. We recommend sending a maximum of 140 characters, otherwise the description may be truncated.\n\nSupported characters: **[a-z] [A-Z] [0-9] / - ?** **: ( ) . , ' + Space**\n\nSupported characters for **regular** and **fast** transfers to a US counterparty: **[a-z] [A-Z] [0-9] & $ % # @** **~ = + - _ ' \" ! ?**",
    })
    .exactOptional(),
  directDebitInformation: DirectDebitInformationSchema.meta({
    description: 'The details of the direct debit.',
  }).exactOptional(),
  direction: z
    .enum(['incoming', 'outgoing'])
    .meta({
      description: 'The direction of the transfer.\n\nPossible values: **incoming**, **outgoing**.',
    })
    .exactOptional(),
  executionDate: ExecutionDateSchema.meta({
    description:
      'Contains information about the date when the transfer will be processed. The execution date must be within 30 days of the current date.\n\nUntil the execution date:\n- The `status` of the transfer remains as **received**.\n- The `reason` of the transfer remains as **pending**.\n\n',
  }).exactOptional(),
  id: z.string().meta({ description: 'The ID of the resource.' }).exactOptional(),
  paymentInstrument: PaymentInstrumentSchema.meta({
    description: 'Contains information about the payment instrument used in the transfer.',
  }).exactOptional(),
  reason: z
    .enum([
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
    ])
    .meta({ description: 'Additional information about the status of the transfer.' })
    .exactOptional(),
  reference: z
    .string()
    .max(80)
    .meta({
      description:
        "Your reference for the transfer, used internally within your platform. If you don't provide this in the request, Adyen generates a unique reference.",
    })
    .exactOptional(),
  referenceForBeneficiary: z
    .string()
    .meta({
      description:
        ' A reference that is sent to the recipient. This reference is also sent in all webhooks related to the transfer, so you can use it to track statuses for both the source and recipient of funds.\n\n Supported characters: **a-z**, **A-Z**, **0-9**.The maximum length depends on the `category`.\n\n - **internal**: 80 characters\n\n- **bank**: 35 characters when transferring to an IBAN, 15 characters for others.',
    })
    .exactOptional(),
  review: TransferReviewSchema.meta({
    description: 'Contains status updates related to additional reviews.',
  }).exactOptional(),
  status: z
    .enum([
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
    ])
    .meta({
      description:
        "The result of the transfer.\n\nFor example:\n\n- **received**: an outgoing transfer request is created.\n- **refused**: the transfer request is rejected by Adyen for one of the following reasons:\n  - Transfer limit exceeded.\n  - Transaction rule requirements violated.\n- **authorised**: the transfer request is authorized and the funds are reserved.\n- **booked**: the funds are deducted from your user's balance account.\n - **failed**: the transfer is rejected by the counterparty's bank.\n- **returned**: the transfer is returned by the counterparty's bank.",
    }),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        'The type of transfer or transaction. For example, **refund**, **payment**, **internalTransfer**, **bankTransfer**.',
    })
    .exactOptional(),
  ultimateParty: UltimatePartyIdentificationSchema.meta({
    description: 'The ultimate sender of the funds of the transfer (ultimate debtor).',
  }).exactOptional(),
})

export type TransferSchema = z.infer<typeof TransferSchema>

export const TransferRequestReviewSchema = z.strictObject({
  numberOfApprovalsRequired: z
    .int32()
    .meta({
      description:
        'Specifies the number of [approvals](https://docs.adyen.com/api-explorer/transfers/latest/post/transfers/approve) required to process the transfer.',
    })
    .exactOptional(),
  scaOnApproval: z
    .boolean()
    .meta({
      description:
        'Specifies whether you will initiate Strong Customer Authentication (SCA) in thePOST [/transfers/approve](https://docs.adyen.com/api-explorer/transfers/latest/post/transfers/approve) request.\n\nOnly applies to transfers made with an Adyen [business account](https://docs.adyen.com/platforms/business-accounts).',
    })
    .exactOptional(),
})

export type TransferRequestReviewSchema = z.infer<typeof TransferRequestReviewSchema>

export const TransferInfoSchema = z.strictObject({
  amount: AmountSchema.meta({ description: 'The amount of the transfer.' }),
  balanceAccountId: z
    .string()
    .meta({
      description:
        'The unique identifier of the source [balance account](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/balanceAccounts#responses-200-id).\n\nIf you want to make a transfer using a **virtual** **bankAccount** assigned to the balance account, you must specify the [payment instrument ID](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/paymentInstruments#responses-200-id) of the **virtual** **bankAccount**. If you only specify a balance account ID, Adyen uses the default **physical** **bankAccount** payment instrument assigned to the balance account.',
    })
    .exactOptional(),
  category: z
    .enum(['bank', 'card', 'internal', 'issuedCard', 'platformPayment', 'topUp'])
    .meta({
      description:
        'The category of the transfer.\n\nPossible values:\n\n - **bank**: A transfer involving a [transfer instrument](https://docs.adyen.com/api-explorer/legalentity/latest/post/transferInstruments#responses-200-id) or a bank account.\n\n- **card**: A transfer involving a third-party card.\n\n- **internal**: A transfer between [balance accounts](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/balanceAccounts#responses-200-id) within your platform.\n\n- **issuedCard**: A transfer initiated by an Adyen-issued card.\n\n- **platformPayment**: Funds movements related to payments that are acquired for your users.\n\n- **topUp**: An incoming transfer initiated by your user to top up their balance account.',
    }),
  counterparty: CounterpartyInfoV3Schema.meta({
    description:
      'The other party involved in the funds transfer. A bank account, a balance account, a card, or a transfer instrument is required.',
  }),
  description: z
    .string()
    .max(140)
    .meta({
      description:
        "Your description for the transfer. It is used by most banks as the transfer description. We recommend sending a maximum of 140 characters, otherwise the description may be truncated.\n\nSupported characters: **[a-z] [A-Z] [0-9] / - ?** **: ( ) . , ' + Space**\n\nSupported characters for **regular** and **fast** transfers to a US counterparty: **[a-z] [A-Z] [0-9] & $ % # @** **~ = + - _ ' \" ! ?**",
    })
    .exactOptional(),
  executionDate: ExecutionDateSchema.meta({
    description:
      'The date when the transfer will be processed. This date must be within 30 days of the current date.\n\nUntil the `executionDate`:\n- The `status` of the transfer remains as **received**.\n- The `reason` of the transfer remains as **pending**.\n\n',
  }).exactOptional(),
  paymentInstrumentId: z
    .string()
    .meta({
      description:
        'The unique identifier of the source [payment instrument](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/paymentInstruments#responses-200-id).\n\nIf you want to make a transfer using a **virtual** **bankAccount**, you must specify the payment instrument ID of the **virtual** **bankAccount**. If you only specify a balance account ID, Adyen uses the default **physical** **bankAccount** payment instrument assigned to the balance account.',
    })
    .exactOptional(),
  priorities: z
    .array(z.enum(['crossBorder', 'fast', 'instant', 'internal', 'regular', 'wire']))
    .meta({
      description:
        " The list of priorities for the bank transfer. This sets the speed at which the transfer is sent and the fees that you have to pay. You can provide multiple priorities. Adyen will try to pay out using the priority you list first. If that's not possible, it moves on to the next option in the order of your provided priorities. \n\nPossible values:\n\n* **regular**: For normal, low-value transactions.\n\n* **fast**: A faster way to transfer funds, but the fees are higher. Recommended for high-priority, low-value transactions.\n\n* **wire**: The fastest way to transfer funds, but this has the highest fees. Recommended for high-priority, high-value transactions.\n\n* **instant**: For instant funds transfers within the United States and in [SEPA locations](https://www.ecb.europa.eu/paym/integration/retail/sepa/html/index.en.html).\n\n* **crossBorder**: For high-value transfers to a recipient in a different country.\n\n* **internal**: For transfers to an Adyen-issued business bank account (by bank account number/IBAN).\n\nRequired for transfers with `category` **bank**. For more details, see [fallback priorities](https://docs.adyen.com/payouts/payout-service/payout-to-users/#fallback-priorities).",
    })
    .exactOptional(),
  priority: z
    .enum(['crossBorder', 'fast', 'instant', 'internal', 'regular', 'wire'])
    .meta({
      description:
        'The priority for the bank transfer. This sets the speed at which the transfer is sent and the fees that you have to pay. Required for transfers with `category` **bank**.\n\nPossible values:\n\n* **regular**: For normal, low-value transactions.\n\n* **fast**: A faster way to transfer funds, but the fees are higher. Recommended for high-priority, low-value transactions.\n\n* **wire**: The fastest way to transfer funds, but this has the highest fees. Recommended for high-priority, high-value transactions.\n\n* **instant**: For instant funds transfers within the United States and in [SEPA locations](https://www.ecb.europa.eu/paym/integration/retail/sepa/html/index.en.html).\n\n* **crossBorder**: For high-value transfers to a recipient in a different country.\n\n* **internal**: For transfers to an Adyen-issued business bank account (by bank account number/IBAN).',
    })
    .exactOptional(),
  reference: z
    .string()
    .max(80)
    .meta({
      description:
        "Your reference for the transfer, used internally within your platform. If you don't provide this in the request, Adyen generates a unique reference.",
    })
    .exactOptional(),
  referenceForBeneficiary: z
    .string()
    .meta({
      description:
        ' A reference that is sent to the recipient. This reference is also sent in all webhooks related to the transfer, so you can use it to track statuses for both parties involved in the funds movement.\n\n Supported characters: **a-z**, **A-Z**, **0-9**. The maximum length depends on the `category`.\n\n- **internal**: 80 characters\n\n- **bank**: 35 characters when transferring to an IBAN, 15 characters for others.',
    })
    .exactOptional(),
  review: TransferRequestReviewSchema.meta({
    description: 'Contains information required for triggering transfer reviews. ',
  }).exactOptional(),
  type: z
    .enum(['bankTransfer', 'internalTransfer', 'internalDirectDebit'])
    .meta({
      description:
        'The type of transfer.\n\nPossible values:\n\n - **bankTransfer**: for push transfers to a transfer instrument or a bank account. The `category` must be **bank**.\n- **internalTransfer**: for push transfers between balance accounts. The `category` must be **internal**.\n- **internalDirectDebit**: for pull transfers (direct debits) between balance accounts. The `category` must be **internal**. \n\n',
    })
    .exactOptional(),
  ultimateParty: UltimatePartyIdentificationSchema.meta({
    description: 'The ultimate sender of the funds of the transfer (ultimate debtor).',
  }).exactOptional(),
})

export type TransferInfoSchema = z.infer<typeof TransferInfoSchema>

export const TransferServiceRestServiceErrorSchema = z.strictObject({
  detail: z
    .string()
    .meta({
      description: 'A human-readable explanation specific to this occurrence of the problem.',
    }),
  errorCode: z.string().meta({ description: 'A code that identifies the problem type.' }),
  instance: z
    .string()
    .meta({ description: 'A unique URI that identifies the specific occurrence of the problem.' })
    .exactOptional(),
  invalidFields: z
    .array(InvalidFieldSchema)
    .meta({ description: 'Detailed explanation of each validation error, when applicable.' })
    .exactOptional(),
  requestId: z
    .string()
    .meta({
      description: 'A unique reference for the request, essentially the same as `pspReference`.',
    })
    .exactOptional(),
  response: JSONObjectSchema.meta({ description: 'JSON response payload.' }).exactOptional(),
  routingDetails: z
    .array(RoutingDetailsSchema)
    .meta({
      description:
        'Detailed explanation of each attempt to route the transfer with the priorities from the request.',
    })
    .exactOptional(),
  status: z.int32().meta({ description: 'The HTTP status code.' }),
  title: z.string().meta({ description: 'A short, human-readable summary of the problem type.' }),
  type: z
    .string()
    .meta({
      description:
        'A URI that identifies the problem type, pointing to human-readable documentation on this problem type.',
    }),
})

export type TransferServiceRestServiceErrorSchema = z.infer<
  typeof TransferServiceRestServiceErrorSchema
>

export const CashOutInfoCounterpartySchema = z.object({
  transferInstrumentId: z
    .string()
    .meta({
      description:
        'The unique identifier of the counterparty transfer instrument.\n\nIf you do not provide this field, the cashout funds remain in the instructing balance account after the cashout transfer is settled.',
    })
    .exactOptional(),
})

export type CashOutInfoCounterpartySchema = z.infer<typeof CashOutInfoCounterpartySchema>

export const CashOutTransferSchema = z.object({
  amount: AmountSchema.meta({
    description:
      'The amount of the cashout instruction transaction, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
  }),
  id: z.string().meta({ description: 'The reference of the cashout transfer.' }),
  type: z
    .enum(['cashoutRepayment', 'cashoutFee'])
    .meta({
      description:
        "The type of the cashout transfer.\n\nPossible values: \n- **cashoutRepayment**: Corresponds to the transfer created to deduct the cashout amount after settlement.\n- **cashoutFee**: Corresponds to the transfer created to debit the cashout fee form the user's balance account.",
    }),
})

export type CashOutTransferSchema = z.infer<typeof CashOutTransferSchema>

export const CashOutSchema = z.object({
  amount: AmountSchema.meta({
    description:
      'Contains the amount of the cashout, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
  }),
  counterparty: CashOutInfoCounterpartySchema.meta({
    description: 'Contains information about the counterparty of the cashout transfer.',
  }).exactOptional(),
  description: z
    .string()
    .meta({
      description:
        "Allowed and returned only when you provide the `counterparty.transferInstrumentId` field.\n\nYour description of the cashout transfer. This description is used by most banks as the transfer description. We recommend sending a maximum of 140 characters, otherwise the description may be truncated.\n\nIf you do not provide a description, Adyen generates a description automatically. This generated description is not returned in the response.\n\nSupported characters: **[a-z] [A-Z] [0-9] / - ? : ( ) . , ' + Space**.",
    })
    .exactOptional(),
  fee: FeeSchema.meta({
    description:
      'Contains the currency and value of the cashout fee, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
  }).exactOptional(),
  id: z.string().meta({ description: 'The unique identifier of the cashout reference.' }),
  instructingBalanceAccountId: z
    .string()
    .meta({
      description:
        'The unique identifier of the balance account that initiates the cashout request.',
    }),
  referenceForBeneficiary: z
    .string()
    .meta({
      description:
        'Allowed and returned only when you provide the `counterparty.transferInstrumentId` field.\n\nThe reference that is sent to the recipient of a cashout transfer. This reference is also sent in all webhooks related to the cashout transfer, so you can use it to track the status of the transfer.\n\nIf you do not provide a reference for the beneficiary, Adyen generates one automatically. This generated reference for the beneficiary is not returned in the response.\n\nSupported characters: **a-z**, **A-Z**, **0-9**.',
    })
    .exactOptional(),
  transferInstrumentId: z
    .string()
    .meta({
      description:
        '**Use `counterparty.transferInstrumentId` instead.**\n\nThe unique identifier of the counterparty transfer instrument.',
      deprecated: true,
    })
    .exactOptional(),
  transfers: z
    .array(CashOutTransferSchema)
    .meta({ description: 'The list of transfers related to cashout.' }),
})

export type CashOutSchema = z.infer<typeof CashOutSchema>

export const CashOutInfoSchema = z.object({
  amount: AmountSchema.meta({
    description:
      'Contains the amount of the cashout, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
  }),
  counterparty: CashOutInfoCounterpartySchema.meta({
    description: 'Contains information about the counterparty of the cashout transfer.',
  }).exactOptional(),
  description: z
    .string()
    .meta({
      description:
        "Allowed and returned only when you provide the `counterparty.transferInstrumentId` field.\n\nYour description of the cashout transfer. This description is used by most banks as the transfer description. We recommend sending a maximum of 140 characters, otherwise the description may be truncated.\n\nIf you do not provide a description, Adyen generates a description automatically. This generated description is not returned in the response.\n\nSupported characters: **[a-z] [A-Z] [0-9] / - ? : ( ) . , ' + Space**.",
    })
    .exactOptional(),
  fee: FeeSchema.meta({
    description:
      'Contains the currency and value of the cashout fee, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
  }).exactOptional(),
  id: z.string().meta({ description: 'The ID of the resource.', readOnly: true }).exactOptional(),
  instructingBalanceAccountId: z
    .string()
    .meta({
      description:
        'The unique identifier of the balance account that initiates the cashout request.',
    }),
  referenceForBeneficiary: z
    .string()
    .meta({
      description:
        'Allowed and returned only when you provide the `counterparty.transferInstrumentId` field.\n\nThe reference that is sent to the recipient of a cashout transfer. This reference is also sent in all webhooks related to the cashout transfer, so you can use it to track the status of the transfer.\n\nIf you do not provide a reference for the beneficiary, Adyen generates one automatically. This generated reference for the beneficiary is not returned in the response.\n\nSupported characters: **a-z**, **A-Z**, **0-9**.',
    })
    .exactOptional(),
  transferInstrumentId: z
    .string()
    .meta({
      description:
        '**Use `counterparty.transferInstrumentId` instead.**\n\nThe unique identifier of the counterparty transfer instrument.',
      deprecated: true,
    })
    .exactOptional(),
})

export type CashOutInfoSchema = z.infer<typeof CashOutInfoSchema>

export const DefaultErrorResponseEntitySchema = z
  .object({
    detail: z
      .string()
      .meta({
        description: 'A human-readable explanation specific to this occurrence of the problem.',
      })
      .exactOptional(),
    errorCode: z.string().meta({ description: 'Unique business error code.' }).exactOptional(),
    instance: z
      .string()
      .meta({
        description: 'A URI that identifies the specific occurrence of the problem if applicable.',
      })
      .exactOptional(),
    invalidFields: z
      .array(InvalidFieldSchema)
      .meta({ description: 'Array of fields with validation errors when applicable.' })
      .exactOptional(),
    requestId: z
      .string()
      .meta({ description: 'The unique reference for the request.' })
      .exactOptional(),
    status: z.int32().meta({ description: 'The HTTP status code.' }).exactOptional(),
    title: z
      .string()
      .meta({ description: 'A short, human-readable summary of the problem type.' })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'A URI that identifies the validation error type. It points to human-readable documentation for the problem type.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Standardized error response following RFC-7807 format',
    externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc7807' },
  })

export type DefaultErrorResponseEntitySchema = z.infer<typeof DefaultErrorResponseEntitySchema>
