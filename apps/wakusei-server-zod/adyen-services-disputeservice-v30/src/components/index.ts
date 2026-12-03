import * as z from 'zod'

export const AcceptDisputeRequestSchema = z.object({
  disputePspReference: z
    .string()
    .meta({ description: 'The PSP reference assigned to the dispute.' }),
  merchantAccountCode: z
    .string()
    .meta({
      description:
        'The merchant account identifier, for which you want to process the dispute transaction.',
    }),
})

export type AcceptDisputeRequestSchema = z.infer<typeof AcceptDisputeRequestSchema>

export const DisputeServiceResultSchema = z.object({
  errorMessage: z.string().meta({ description: 'The general error message.' }).exactOptional(),
  success: z.boolean().meta({ description: 'Indicates whether the request succeeded.' }),
})

export type DisputeServiceResultSchema = z.infer<typeof DisputeServiceResultSchema>

export const AcceptDisputeResponseSchema = z.object({
  disputeServiceResult: DisputeServiceResultSchema.meta({
    description: 'The result of the dispute service.',
  }),
})

export type AcceptDisputeResponseSchema = z.infer<typeof AcceptDisputeResponseSchema>

export const DefendDisputeRequestSchema = z.object({
  defenseReasonCode: z
    .string()
    .meta({ description: 'The defense reason code that was selected to defend this dispute.' }),
  disputePspReference: z
    .string()
    .meta({ description: 'The PSP reference assigned to the dispute.' }),
  merchantAccountCode: z
    .string()
    .meta({
      description:
        'The merchant account identifier, for which you want to process the dispute transaction.',
    }),
})

export type DefendDisputeRequestSchema = z.infer<typeof DefendDisputeRequestSchema>

export const DefendDisputeResponseSchema = z.object({
  disputeServiceResult: DisputeServiceResultSchema.meta({
    description: 'The result of the dispute service.',
  }),
})

export type DefendDisputeResponseSchema = z.infer<typeof DefendDisputeResponseSchema>

export const DefenseDocumentSchema = z.object({
  content: z.string().meta({ description: 'The content of the defense document.' }),
  contentType: z.string().meta({ description: 'The content type of the defense document.' }),
  defenseDocumentTypeCode: z
    .string()
    .meta({ description: 'The document type code of the defense document.' }),
})

export type DefenseDocumentSchema = z.infer<typeof DefenseDocumentSchema>

export const DefenseDocumentTypeSchema = z.object({
  available: z
    .boolean()
    .meta({
      description:
        "When **true**, you've successfully uploaded this type of defense document. When **false**, you haven't uploaded this defense document type.",
    }),
  defenseDocumentTypeCode: z
    .string()
    .meta({ description: 'The document type code of the defense document.' }),
  requirementLevel: z
    .string()
    .meta({
      description:
        'Indicates to what extent the defense document is required in the defense process.\n\nPossible values: \n\n* **Required**: You must supply the document.\n\n * **OneOrMore**: You must supply at least one of the documents with this label.\n\n* **Optional**: You can choose to supply the document.\n\n* **AlternativeRequired**: You must supply a generic defense document. To enable this functionality, contact our Support Team. When enabled, you can supply a generic defense document for all schemes.',
    }),
})

export type DefenseDocumentTypeSchema = z.infer<typeof DefenseDocumentTypeSchema>

export const DefenseReasonSchema = z.object({
  defenseDocumentTypes: z
    .array(DefenseDocumentTypeSchema)
    .meta({
      description:
        'Array of defense document types for a specific defense reason. Indicates the document types that you can submit to the schemes to defend this dispute, and whether they are required.',
    })
    .exactOptional(),
  defenseReasonCode: z
    .string()
    .meta({ description: 'The defense reason code that was selected to defend this dispute.' }),
  satisfied: z
    .boolean()
    .meta({ description: 'Indicates if sufficient defense material has been supplied.' }),
})

export type DefenseReasonSchema = z.infer<typeof DefenseReasonSchema>

export const DefenseReasonsRequestSchema = z.object({
  disputePspReference: z
    .string()
    .meta({ description: 'The PSP reference assigned to the dispute.' }),
  merchantAccountCode: z
    .string()
    .meta({
      description:
        'The merchant account identifier, for which you want to process the dispute transaction.',
    }),
})

export type DefenseReasonsRequestSchema = z.infer<typeof DefenseReasonsRequestSchema>

export const DefenseReasonsResponseSchema = z.object({
  defenseReasons: z
    .array(DefenseReasonSchema)
    .meta({ description: 'The defense reasons that can be used to defend the dispute.' })
    .exactOptional(),
  disputeServiceResult: DisputeServiceResultSchema.meta({
    description: 'The result of the dispute service.',
  }),
})

export type DefenseReasonsResponseSchema = z.infer<typeof DefenseReasonsResponseSchema>

export const DeleteDefenseDocumentRequestSchema = z.object({
  defenseDocumentType: z
    .string()
    .meta({ description: 'The document type code of the defense document.' }),
  disputePspReference: z
    .string()
    .meta({ description: 'The PSP reference assigned to the dispute.' }),
  merchantAccountCode: z
    .string()
    .meta({
      description:
        'The merchant account identifier, for which you want to process the dispute transaction.',
    }),
})

export type DeleteDefenseDocumentRequestSchema = z.infer<typeof DeleteDefenseDocumentRequestSchema>

export const DeleteDefenseDocumentResponseSchema = z.object({
  disputeServiceResult: DisputeServiceResultSchema.meta({
    description: 'The result of the dispute service.',
  }),
})

export type DeleteDefenseDocumentResponseSchema = z.infer<
  typeof DeleteDefenseDocumentResponseSchema
>

export const ServiceErrorSchema = z.object({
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

export const SupplyDefenseDocumentRequestSchema = z.object({
  defenseDocuments: z
    .array(DefenseDocumentSchema)
    .meta({ description: 'An array containing a list of the defense documents.' }),
  disputePspReference: z
    .string()
    .meta({ description: 'The PSP reference assigned to the dispute.' }),
  merchantAccountCode: z
    .string()
    .meta({
      description:
        'The merchant account identifier, for which you want to process the dispute transaction.',
    }),
})

export type SupplyDefenseDocumentRequestSchema = z.infer<typeof SupplyDefenseDocumentRequestSchema>

export const SupplyDefenseDocumentResponseSchema = z.object({
  disputeServiceResult: DisputeServiceResultSchema.meta({
    description: 'The result of the dispute service.',
  }),
})

export type SupplyDefenseDocumentResponseSchema = z.infer<
  typeof SupplyDefenseDocumentResponseSchema
>
