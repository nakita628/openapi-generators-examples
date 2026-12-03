import * as z from 'zod'

export const ISODateTimeSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      'All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
  })

export type ISODateTimeSchema = z.infer<typeof ISODateTimeSchema>

export const LinksSchema = z
  .strictObject({
    First: z.url().exactOptional(),
    Last: z.url().exactOptional(),
    Next: z.url().exactOptional(),
    Prev: z.url().exactOptional(),
    Self: z.url(),
  })
  .meta({ description: 'Links relevant to the payload' })

export type LinksSchema = z.infer<typeof LinksSchema>

export const MetaSchema = z
  .strictObject({
    FirstAvailableDateTime: ISODateTimeSchema.exactOptional(),
    LastAvailableDateTime: ISODateTimeSchema.exactOptional(),
    TotalPages: z.int32().exactOptional(),
  })
  .meta({ description: 'Meta Data relevant to the payload' })

export type MetaSchema = z.infer<typeof MetaSchema>

export const OBError1Schema = z
  .strictObject({
    ErrorCode: z
      .string()
      .meta({ description: 'Low level textual error code, e.g., UK.OBIE.Field.Missing' }),
    Message: z
      .string()
      .min(1)
      .max(500)
      .meta({
        description:
          "A description of the error that occurred. e.g., 'A mandatory field isn't supplied' or 'RequestedExecutionDateTime must be in future'\nOBIE doesn't standardise this field",
      }),
    Path: z
      .string()
      .min(1)
      .max(500)
      .meta({
        description:
          'Recommended but optional reference to the JSON Path of the field with error, e.g., Data.Initiation.InstructedAmount.Currency',
      })
      .exactOptional(),
    Url: z
      .string()
      .meta({
        description:
          'URL to help remediate the problem, or provide more information, or to API Reference, or help etc',
      })
      .exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 1)

export type OBError1Schema = z.infer<typeof OBError1Schema>

export const OBErrorResponse1Schema = z
  .strictObject({
    Code: z
      .string()
      .min(1)
      .max(40)
      .meta({ description: 'High level textual error code, to help categorize the errors.' }),
    Errors: z.array(OBError1Schema).min(1),
    Id: z
      .string()
      .min(1)
      .max(40)
      .meta({
        description:
          'A unique reference for the error instance, for audit purposes, in case of unknown/unclassified errors.',
      })
      .exactOptional(),
    Message: z
      .string()
      .min(1)
      .max(500)
      .meta({
        description:
          "Brief Error message, e.g., 'There is something wrong with the request parameters provided'",
      }),
  })
  .meta({
    description:
      'An array of detail error codes, and messages, and URLs to documentation to help remediation.',
  })

export type OBErrorResponse1Schema = z.infer<typeof OBErrorResponse1Schema>

export const OBFundsConfirmation1Schema = z.strictObject({
  Data: z.object({
    ConsentId: z
      .string()
      .min(1)
      .max(128)
      .meta({
        description:
          'Unique identification as assigned by the ASPSP to uniquely identify the funds confirmation consent resource.',
      }),
    InstructedAmount: z
      .object({
        Amount: z
          .string()
          .regex(/^\d{1,13}$|^\d{1,13}\.\d{1,5}$/)
          .meta({
            description:
              'A number of monetary units specified in an active currency where the unit of currency is explicit and compliant with ISO 4217.',
          }),
        Currency: z
          .string()
          .regex(/^[A-Z]{3,3}$/)
          .meta({
            description:
              'A code allocated to a currency by a Maintenance Agency under an international identification scheme, as described in the latest edition of the international standard ISO 4217 "Codes for the representation of currencies and funds".',
          }),
      })
      .meta({
        description:
          'Amount of money to be confirmed as available funds in the debtor account. Contains an Amount and a Currency.',
      }),
    Reference: z
      .string()
      .min(1)
      .max(35)
      .meta({
        description:
          'Unique reference, as assigned by the CBPII, to unambiguously refer to the request related to the payment transaction.',
      }),
  }),
})

export type OBFundsConfirmation1Schema = z.infer<typeof OBFundsConfirmation1Schema>

export const OBFundsConfirmationConsent1Schema = z.strictObject({
  Data: z.object({
    DebtorAccount: z
      .object({
        Identification: z
          .string()
          .min(1)
          .max(256)
          .meta({
            description:
              'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
          }),
        Name: z
          .string()
          .min(1)
          .max(350)
          .meta({
            description:
              'Name of the account, as assigned by the account servicing institution.\nUsage: The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.',
          })
          .exactOptional(),
        SchemeName: z
          .string()
          .meta({
            description:
              'Name of the identification scheme, in a coded form as published in an external list.',
          }),
        SecondaryIdentification: z
          .string()
          .min(1)
          .max(34)
          .meta({
            description:
              'This is secondary identification of the account, as assigned by the account servicing institution. \nThis can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination).',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Unambiguous identification of the account of the debtor to which a confirmation of funds consent will be applied.',
      }),
    ExpirationDateTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Specified date and time the funds confirmation authorisation will expire.\n If this is not populated, the authorisation will be open ended.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      })
      .exactOptional(),
  }),
})

export type OBFundsConfirmationConsent1Schema = z.infer<typeof OBFundsConfirmationConsent1Schema>

export const OBFundsConfirmationConsentResponse1Schema = z.strictObject({
  Data: z.object({
    ConsentId: z
      .string()
      .min(1)
      .max(128)
      .meta({
        description:
          'Unique identification as assigned to identify the funds confirmation consent resource.',
      }),
    CreationDateTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Date and time at which the resource was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      }),
    DebtorAccount: z
      .object({
        Identification: z
          .string()
          .min(1)
          .max(256)
          .meta({
            description:
              'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
          }),
        Name: z
          .string()
          .min(1)
          .max(350)
          .meta({
            description:
              'Name of the account, as assigned by the account servicing institution.\nUsage: The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.',
          })
          .exactOptional(),
        SchemeName: z
          .string()
          .meta({
            description:
              'Name of the identification scheme, in a coded form as published in an external list.',
          }),
        SecondaryIdentification: z
          .string()
          .min(1)
          .max(34)
          .meta({
            description:
              'This is secondary identification of the account, as assigned by the account servicing institution. \nThis can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination).',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Unambiguous identification of the account of the debtor to which a confirmation of funds consent will be applied.',
      }),
    ExpirationDateTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Specified date and time the funds confirmation authorisation will expire.\nIf this is not populated, the authorisation will be open ended.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      })
      .exactOptional(),
    Status: z
      .enum(['Authorised', 'AwaitingAuthorisation', 'Rejected', 'Revoked'])
      .meta({ description: 'Specifies the status of consent resource in code form.' }),
    StatusUpdateDateTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      }),
  }),
  Links: LinksSchema.exactOptional(),
  Meta: MetaSchema.exactOptional(),
})

export type OBFundsConfirmationConsentResponse1Schema = z.infer<
  typeof OBFundsConfirmationConsentResponse1Schema
>

export const OBFundsConfirmationResponse1Schema = z.strictObject({
  Data: z.object({
    ConsentId: z
      .string()
      .min(1)
      .max(128)
      .meta({
        description:
          'Unique identification as assigned by the ASPSP to uniquely identify the funds confirmation consent resource.',
      }),
    CreationDateTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Date and time at which the resource was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      }),
    FundsAvailable: z
      .boolean()
      .meta({ description: 'Flag to indicate the result of a confirmation of funds check.' }),
    FundsConfirmationId: z
      .string()
      .min(1)
      .max(40)
      .meta({
        description:
          'Unique identification as assigned by the ASPSP to uniquely identify the funds confirmation resource.',
      }),
    InstructedAmount: z
      .object({
        Amount: z
          .string()
          .regex(/^\d{1,13}$|^\d{1,13}\.\d{1,5}$/)
          .meta({
            description:
              'A number of monetary units specified in an active currency where the unit of currency is explicit and compliant with ISO 4217.',
          }),
        Currency: z
          .string()
          .regex(/^[A-Z]{3,3}$/)
          .meta({
            description:
              'A code allocated to a currency by a Maintenance Agency under an international identification scheme, as described in the latest edition of the international standard ISO 4217 "Codes for the representation of currencies and funds".',
          }),
      })
      .meta({
        description:
          'Amount of money to be confirmed as available funds in the debtor account. Contains an Amount and a Currency.',
      }),
    Reference: z
      .string()
      .min(1)
      .max(35)
      .meta({
        description:
          'Unique reference, as assigned by the CBPII, to unambiguously refer to the request related to the payment transaction.',
      }),
  }),
  Links: LinksSchema.exactOptional(),
  Meta: MetaSchema.exactOptional(),
})

export type OBFundsConfirmationResponse1Schema = z.infer<typeof OBFundsConfirmationResponse1Schema>
